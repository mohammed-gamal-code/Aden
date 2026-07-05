<?php

namespace App\Filament\Consultant\Resources\ConsultationRequests;

use App\Filament\Consultant\Resources\ConsultationRequests\Pages\CreateConsultationRequest;
use App\Filament\Consultant\Resources\ConsultationRequests\Pages\EditConsultationRequest;
use App\Filament\Consultant\Resources\ConsultationRequests\Pages\ListConsultationRequests;
use App\Filament\Consultant\Resources\ConsultationRequests\Schemas\ConsultationRequestForm;
use App\Filament\Consultant\Resources\ConsultationRequests\Tables\ConsultationRequestsTable;
use App\Models\ConsultationRequest;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

class ConsultationRequestResource extends Resource
{
    protected static ?string $model = ConsultationRequest::class;
    protected static ?string $navigationLabel = 'طلبات الاستشارة';
    protected static ?string $pluralLabel = 'طلبات الاستشارة';
    protected static ?string $modelLabel = 'طلب الاستشارة';
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    public static function form(Schema $schema): Schema
    {
        return ConsultationRequestForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return ConsultationRequestsTable::configure($table);
    }

   public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->where('consultant_id', auth()->guard('consultant')->id());
    }

    public static function getPages(): array
    {
        return [
            'index' => ListConsultationRequests::route('/'),
            'create' => CreateConsultationRequest::route('/create'),
            'edit' => EditConsultationRequest::route('/{record}/edit'),
        ];
    }
}
