<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Consultant;

class DeactivateExpiredConsultants extends Command
{
    protected $signature = 'consultants:deactivate-expired';
    protected $description = 'تعطيل الاستشاريين الذين انتهت مدة خطتهم';

    public function handle()
    {
        $count = Consultant::where('status', 1)
            ->whereNotNull('expires_at')
            ->where('expires_at', '<', now())
            ->update(['status' => 0]);

        $this->info("تم تعطيل {$count} من الاستشاريين المنتهية اشتراكاتهم.");
    }
}
