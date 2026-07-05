<?php

namespace App\Filament\Consultant\Resources\ConsultationRequests\Pages;

use App\Filament\Consultant\Resources\ConsultationRequests\ConsultationRequestResource;
use Filament\Resources\Pages\CreateRecord;

class CreateConsultationRequest extends CreateRecord
{
    protected static string $resource = ConsultationRequestResource::class;
}
