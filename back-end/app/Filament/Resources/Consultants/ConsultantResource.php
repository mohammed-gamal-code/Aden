<?php

namespace App\Filament\Resources\Consultants;

use App\Filament\Resources\Consultants\Pages\CreateConsultant;
use App\Filament\Resources\Consultants\Pages\EditConsultant;
use App\Filament\Resources\Consultants\Pages\ListConsultants;
use App\Filament\Resources\Consultants\Schemas\ConsultantForm;
use App\Filament\Resources\Consultants\Tables\ConsultantsTable;
use App\Models\Consultant;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
class ConsultantResource extends Resource
{
    protected static ?string $model = Consultant::class;
        protected static ?string $navigationLabel = 'الاستشاريين';
    protected static ?string $pluralLabel = 'الاستشاريين';
    protected static ?string $modelLabel = 'الاستشاري';

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    public static function form(Schema $schema): Schema
    {
        return ConsultantForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return ConsultantsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }
  public static function canViewAny(): bool
    {
        return auth()->user()?->can('view Consultants') ?? false;
    }

    public static function canCreate(): bool
    {
        return auth()->user()?->can('create Consultants') ?? false;
    }

    public static function canEdit(Model $record): bool
    {
        return auth()->user()?->can('update Consultants') ?? false;
    }

    public static function canDelete(Model $record): bool
    {
        return auth()->user()?->can('delete Consultants') ?? false;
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
