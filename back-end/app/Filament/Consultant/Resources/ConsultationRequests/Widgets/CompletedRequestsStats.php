<?php

namespace App\Filament\Consultant\Resources\ConsultationRequests\Widgets;

use App\Models\ConsultationRequest;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class CompletedRequestsStats extends StatsOverviewWidget
{
    protected function getStats(): array
    {
        $consultantId = auth()->guard('consultant')->id();

        return [
            Stat::make('الطلبات الكلية', ConsultationRequest::where('consultant_id', $consultantId)->count())
                ->description('إجمالي طلبات الاستشارة الخاصة بك')
                ->color('primary'),

            Stat::make('طلبات جديدة', ConsultationRequest::where('consultant_id', $consultantId)->where('status', 'new')->count())
                ->description('طلبات تحتاج مراجعة')
                ->color('danger'),

            Stat::make('طلبات قيد التنفيذ', ConsultationRequest::where('consultant_id', $consultantId)->where('status', 'in_progress')->count())
                ->description('طلبات قيد التنفيذ')
                ->color('warning'),

            Stat::make('طلبات مكتملة', ConsultationRequest::where('consultant_id', $consultantId)->where('status', 'completed')->count())
                ->description('طلبات تم الانتهاء منها')
                ->color('success'),
        ];
    }
}
