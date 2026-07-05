<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Support\Str;

class Department extends Model
{

    protected $fillable = ['name', 'slug', 'status'];

    // تلقائيًا إنشاء slug عند حفظ الاسم
    protected static function booted()
    {
        static::creating(function ($department) {
            $department->slug = Str::slug($department->name);
        });

        static::updating(function ($department) {
            // إذا تغير الاسم، يحدث السلاج
            if ($department->isDirty('name')) {
                $department->slug = Str::slug($department->name);
            }
        });
    }

    public function users()
{
    return $this->belongsToMany(User::class);
}
public function consultants()
{
    return $this->hasMany(Consultant::class);
}

}
