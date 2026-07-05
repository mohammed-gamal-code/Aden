<?php

namespace App\Filament\Consultant\Resources\Consultants\Pages;

use App\Filament\Consultant\Resources\Consultants\ConsultantResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditConsultant extends EditRecord
{
    protected static string $resource = ConsultantResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
