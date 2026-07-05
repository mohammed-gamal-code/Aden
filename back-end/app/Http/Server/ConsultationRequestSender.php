<?php

namespace App\Http\Server;

use App\Mail\CompletedConsultationRequestMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class ConsultationRequestSender
{
    public static function send(array $data)
    {
        if (!empty($data['consultant_email'])) {
            Mail::to($data['consultant_email'])->send(new CompletedConsultationRequestMail($data));
                        Log::info('تم إرسال طلب الاستشارة المكتمل:', $data);

        }
    }
}
