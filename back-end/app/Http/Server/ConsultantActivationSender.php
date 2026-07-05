<?php

namespace App\Http\Server;

use App\Mail\ConsultantActivatedMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class ConsultantActivationSender
{
    public static function send(array $data)
    {
        if (!empty($data['consultant_email'])) {

            Mail::to($data['consultant_email'])
                ->send(new ConsultantActivatedMail($data));

            Log::info('✅ تم إرسال تفعيل المستشار بنجاح:', $data);
        }
    }
}
