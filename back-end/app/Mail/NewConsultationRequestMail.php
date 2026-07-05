<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class NewConsultationRequestMail extends Mailable
{
    use Queueable, SerializesModels;

    public array $data;

    /**
     * إنشاء رسالة جديدة.
     *
     * @param array $data
     */
    public function __construct(array $data)
    {
        $this->data = $data;
    }

    /**
     * بناء الرسالة.
     */
    public function build()
    {
        return $this->subject('📩 طلب استشارة جديد')
                    ->view('emails.consultations.new')
                    ->with('data', $this->data);
    }
}
