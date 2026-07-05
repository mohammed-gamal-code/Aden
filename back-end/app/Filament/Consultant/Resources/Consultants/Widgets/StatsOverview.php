<?php

namespace App\Filament\Consultant\Resources\Consultants\Widgets;

use App\Models\Department;
use App\Models\Consultant;
use App\Models\ConsultationRequest;
use App\Models\User;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
// استخدام الـ Card الصحيح (قد يكون اسمه RawStat في بعض إصدارات v4 المبكرة، لكن هذا هو الأسلوب الصحيح للـ Stats Overview)
use Filament\Widgets\StatsOverviewWidget\Stat; // غالباً اسمه Stat أو RawStat في v4

class StatsOverview extends BaseWidget
{
    protected function getStats(): array
    {
        // ملاحظة: في Filament 4، قد تحتاج إلى استخدام getStats() بدلاً من getCards()
        // أو قم بالتجربة مع Stat::make بدلاً من Card::make

        return [
            // الأقسام
            Stat::make('عدد الأقسام النشطة', Department::where('status', 1)->count())
                ->description('الأقسام المفعلة')
                ->color('success'),

            Stat::make('عدد الأقسام غير النشطة', Department::where('status', 0)->count())
                ->description('الأقسام غير المفعلة')
                ->color('danger'),

            // المستخدمين والاستشاريين
            Stat::make('عدد المستخدمين الكلي', User::count())
                ->description('المستخدمون المسجلون')
                ->color('primary'),

            Stat::make('عدد الاستشاريين الكلي', Consultant::count())
                ->description('جميع الاستشاريين')
                ->color('info'),

            Stat::make('عدد الاستشاريين النشطين', Consultant::where('status', 1)->count())
                ->description('الاستشاريون المفعلون')
                ->color('success'),

            Stat::make('عدد الاستشاريين غير النشطين', Consultant::where('status', 0)->count())
                ->description('الاستشاريون غير المفعلين')
                ->color('warning'),

            // طلبات الاستشارة
            Stat::make('الطلبات الكلية', ConsultationRequest::count())
                ->description('إجمالي طلبات الاستشارة')
                ->color('primary'),

            Stat::make('طلبات جديدة', ConsultationRequest::where('status', 'new')->count())
                ->description('طلبات تحتاج مراجعة')
                ->color('danger'),
Stat::make('طلبات جديدة', ConsultationRequest::where('status', 'new')->count())
                ->description('طلبات تحتاج مراجعة')
                ->color('danger'),

            Stat::make('طلبات مكتملة', ConsultationRequest::where('status', 'completed')->count())
                ->description('طلبات تم الانتهاء منها')
                ->color('success'),
        ];
    }
}
