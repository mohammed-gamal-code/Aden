<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Illuminate\Support\Facades\Hash;
use App\Http\Server\ConsultantActivationSender;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class Consultant extends Authenticatable implements HasMedia
{
    use Notifiable, InteractsWithMedia;

    protected $fillable = [
        'name',
        'email',
        'password',
        'profession',
        'experience',
        'department_id',
        'bio',
        'price',
        'status',
        'completed_requests',
        'phone',
        'plan_type',
        'activated_at',
        'expires_at'
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected static function booted()
    {
        // 🔹 عند التحديث - إرسال إشعار عند التفعيل
        static::updated(function ($consultant) {
            if ($consultant->isDirty('status')
                && $consultant->status == 1
                && $consultant->getOriginal('status') != 1)
            {
                $admin = Auth::user();

                ConsultantActivationSender::send([
                    'consultant_email'  => $consultant->email,
                    'consultant_name'   => $consultant->name,
                    'activated_by_name' => $admin?->name ?? 'مشرف النظام',
                ]);
            }
        });

        // 🔹 عند تحميل أي استشارة من قاعدة البيانات نتحقق من الاشتراك تلقائيًا
        static::retrieved(function ($consultant) {
            $consultant->autoExpireIfNeeded();
        });
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    // 🔹 تفعيل الحساب بخطة زمنية
    public function activateWithPlan(string $planType): void
    {
        $months = match ($planType) {
            '3_months' => 3,
            '6_months' => 6,
            '1_year'   => 12,
            default    => 0,
        };

        $this->plan_type   = $planType;
        $this->activated_at = now();
        $this->expires_at   = now()->addMonths($months);
        $this->status       = 1; // فعّال
        $this->save();
    }

    // 🔹 فحص حالة الاشتراك
    public function checkSubscriptionStatus(): void
    {
        if ($this->expires_at && now()->greaterThan(Carbon::parse($this->expires_at))) {
            $this->update([
                'status' => 0,
            ]);
        }
    }

    // 🔹 فحص تلقائي عند تحميل السجل من قاعدة البيانات
    public function autoExpireIfNeeded(): void
    {
        if ($this->status == 1 && $this->expires_at && now()->greaterThan(Carbon::parse($this->expires_at))) {
            $this->status = 0;
            $this->save();
        }
    }

    // 🔹 عدد الأيام المتبقية
    public function getDaysRemainingAttribute(): ?int
    {
        if (!$this->expires_at) return null;

        $diff = now()->diffInDays(Carbon::parse($this->expires_at), false);

        return $diff > 0 ? $diff : 0;
    }

    // 🔹 وسائط الصور وملفات الـ CV
    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('image')
            ->useDisk('public')
            ->singleFile();

        $this->addMediaCollection('cv')
            ->useDisk('public')
            ->singleFile();
    }

    // 🔹 روابط عامة للصور والسيرة الذاتية
    public function getPublicImageUrlAttribute()
    {
        return $this->getFirstMedia('image')
            ? $this->getFirstMedia('image')->getUrl()
            : null;
    }

    public function getPublicCvUrlAttribute()
    {
        return $this->getFirstMedia('cv')
            ? $this->getFirstMedia('cv')->getUrl()
            : null;
    }
}
