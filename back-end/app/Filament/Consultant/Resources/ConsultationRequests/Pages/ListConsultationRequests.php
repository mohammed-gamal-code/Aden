<?php

namespace App\Filament\Consultant\Resources\ConsultationRequests\Pages;

use App\Filament\Consultant\Resources\ConsultationRequests\ConsultationRequestResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListConsultationRequests extends ListRecords
{
    protected static string $resource = ConsultationRequestResource::class;

    protected function getHeaderActions(): array
    {
        return [];
    }
}
