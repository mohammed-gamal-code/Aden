<?php

namespace App\Providers\Filament;

use Filament\Pages\Dashboard;
use Filament\Widgets\AccountWidget;
use Filament\PanelProvider;
use Filament\Panel;
use Filament\Support\Colors\Color;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\View\Middleware\ShareErrorsFromSession;
use App\Filament\Consultant\Resources\ConsultationRequests\Widgets\CompletedRequestsStats;

use App\Filament\Consultant\Pages\ConsultantsDashboard;

class ConsultantPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->id('consultant')
            ->path('consultant')
            ->brandName('لوحة الاستشاري')
            ->authGuard('consultant') // يستخدم guard الخاص بالمستشارين
            ->login() // صفحة تسجيل الدخول
            ->colors([
                'primary' => Color::Indigo,
            ])
            ->pages([
                ConsultantsDashboard::class,
            ])
            ->discoverResources(
                in: app_path('Filament/Consultant/Resources'),
                for: 'App\\Filament\\Consultant\\Resources'
            )
            ->discoverPages(
                in: app_path('Filament/Consultant/Pages'),
                for: 'App\\Filament\\Consultant\\Pages'
            )
            ->widgets([
                CompletedRequestsStats::class, // يظهر إحصائيات الطلبات المكتملة
            ])
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                VerifyCsrfToken::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
           ->authMiddleware([
    \Filament\Http\Middleware\Authenticate::class,
    \App\Http\Middleware\EnsureConsultantIsActive::class,
]);
    }
}
