<?php

namespace App\Http\Server;

use Illuminate\Support\Facades\Mail;
use App\Mail\NewConsultationRequestMail;

class NewConsultationRequestSender
{
    /**
     * إرسال إشعار إكمال طلب الاستشارة للمستشار.
     *
     * @param array $data
     *      - consultant_email: البريد الإلكتروني للمستشار
     *      - request_title: عنوان الطلب
     *      - request_description: وصف الطلب
     */
    public static function send(array $data)
    {
        if (!empty($data['consultant_email'])) {
            Mail::to($data['consultant_email'])
                ->send(new NewConsultationRequestMail($data));
        }
    }
}
