<?php

namespace App\Filament\Consultant\Pages;

use Filament\Pages\Dashboard;

class ConsultantsDashboard extends Dashboard
{
    protected static ?string $navigationLabel = 'لوحة التحكم';
    protected static ?string $slug = 'dashboard';



   protected static function getNavigationGuard(): ?string
{
    return 'consultant';
}

}
