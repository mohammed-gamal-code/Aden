<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Http;
use App\Http\Server\ConsultationRequestSender;
use App\Http\Server\NewConsultationRequestSender;

class ConsultationRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'consultation_date',
        'consultant_id',
        'status',
        'phone',
    ];

  /*  protected static function booted()
    {
        static::created(function ($request) {
        $consultant = $request->consultant;
        if ($consultant) {
            NewConsultationRequestSender::send([
                'consultant_email'    => $consultant->email,
                'request_title'       => $request->title,
                'request_description' => $request->description,
                'status'              => 'new', // نوع الرسالة جديد
            ]);
        }
    });
        static::updated(function ($request) {
            // فقط إذا تغيرت الحالة إلى "completed"
            if ($request->isDirty('status') && $request->status === 'completed') {
                // 1- زيادة completed_requests للمستشار
                $consultant = $request->consultant;
                if ($consultant) {
                    $consultant->increment('completed_requests');
                }

                  ConsultationRequestSender::send([
                    'consultant_email' => $consultant?->email,
                    'request_title' => $request->title,
                    'request_description' => $request->description,
                ]);
            }
        });
    }
*/
    public function consultant()
    {
        return $this->belongsTo(Consultant::class);
    }
}
