<?php

namespace App\Filament\Consultant\Resources\Consultants;

use App\Filament\Consultant\Resources\Consultants\Pages\CreateConsultant;
use App\Filament\Consultant\Resources\Consultants\Pages\EditConsultant;
use App\Filament\Consultant\Resources\Consultants\Pages\ListConsultants;
use App\Filament\Consultant\Resources\Consultants\Schemas\ConsultantForm;
use App\Filament\Consultant\Resources\Consultants\Tables\ConsultantsTable;
use App\Models\Consultant;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

use Illuminate\Database\Eloquent\Builder;

class ConsultantResource extends Resource
{
    protected static ?string $model = Consultant::class;
    protected static ?string $navigationLabel = 'اداره حسابي';
    protected static ?string $pluralLabel = 'اداره حسابي';
    protected static ?string $modelLabel = 'حسابي';
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    public static function form(Schema $schema): Schema
    {
        return ConsultantForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return ConsultantsTable::configure($table);
    }

   public static function getEloquentQuery(): Builder
{
    return parent::getEloquentQuery()
        ->where('id', auth()->guard('consultant')->id());
}

    public static function getPages(): array
    {
        return [
            'index' => ListConsultants::route('/'),
            'create' => CreateConsultant::route('/create'),
            'edit' => EditConsultant::route('/{record}/edit'),
        ];
    }
}
