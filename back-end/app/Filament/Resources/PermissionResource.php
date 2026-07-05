<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PermissionResource\Pages;
use Filament\Resources\Resource;
use Spatie\Permission\Models\Permission;
use Filament\Resources\Form;
use Filament\Tables\Table;
use Filament\Tables\Columns\TextColumn;
use Illuminate\Database\Eloquent\Model;
 use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
class PermissionResource extends Resource
{
    protected static ?string $model = Permission::class;

    // Icon and labels
    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-m-lock-closed';
    protected static ?string $navigationLabel = 'الصلاحيات';
    protected static ?string $pluralLabel = 'الصلاحيات';
    protected static ?string $modelLabel = 'الصلاحية';

public static function form(Schema $schema): Schema
{
    return $schema->schema([
        TextInput::make('name')
            ->label('Permission Name')
            ->required()
            ->unique(ignoreRecord: true),

    ]);
}


    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('Name')
                    ->sortable()
                    ->searchable(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPermissions::route('/'),
            'create' => Pages\CreatePermission::route('/create'),
            'edit' => Pages\EditPermission::route('/{record}/edit'),
        ];
    }

    public static function canViewAny(): bool
    {
        return auth()->user()?->can('view permissions') ?? false;
    }

    public static function canCreate(): bool
    {
        return auth()->user()?->can('create permissions') ?? false;
    }

    public static function canEdit(Model $record): bool
    {
        return auth()->user()?->can('update permissions') ?? false;
    }

    public static function canDelete(Model $record): bool
    {
        return auth()->user()?->can('delete permissions') ?? false;
    }
}
