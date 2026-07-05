<?php

namespace App\Filament\Resources\Consultants\Pages;

use App\Filament\Resources\Consultants\ConsultantResource;
use Filament\Resources\Pages\Concerns\InteractsWithRecord;
use Filament\Resources\Pages\Page;

class ConsultantsDashboard extends Page
{
    use InteractsWithRecord;

    protected static string $resource = ConsultantResource::class;

    protected string $view = 'filament.resources.consultants.pages.consultants-dashboard';

    public function mount(int|string $record): void
    {
        $this->record = $this->resolveRecord($record);
    }
}
