<?php

namespace App\Filament\Resources;

use App\Models\Department;
use Filament\Resources\Resource;
use Filament\Tables\Table;
use Filament\Tables\Columns\TextColumn;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use App\Filament\Resources\DepartmentResource\Pages\ListDepartments;
use App\Filament\Resources\DepartmentResource\Pages\CreateDepartment;
use App\Filament\Resources\DepartmentResource\Pages\EditDepartment;
use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Illuminate\Support\Str;
use Filament\Tables\Columns\BadgeColumn;

class DepartmentResource extends Resource
{
    protected static ?string $model = Department::class;

    // Group (dropdown) inside sidebar

    // Label displayed in sidebar
     protected static ?string $navigationLabel = 'الاقسام';
    protected static ?string $pluralLabel = 'الاقسام';
    protected static ?string $modelLabel = 'القسم';
    // Icon from Heroicons
    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-o-briefcase';


public static function form(Schema $schema): Schema
{
    return $schema
        ->schema([
                      TextInput::make('name')
                ->label('اسم القسم')
                ->required()
                ->unique(ignoreRecord: true),

        Toggle::make('status')
            ->label('الحالة')
            ->inline(false)
            ->default(true),// true = نشط, false = غير نشط
        ]);
}


    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')->sortable()->searchable(),

 TextColumn::make('slug')
                ->label('الرابط (Slug)')
                ->sortable()
                ->searchable(),

              BadgeColumn::make('status')
                ->label('الحالة')
                ->colors([
                    'success' => fn ($state) => $state,
                    'danger' => fn ($state) => !$state,
                ])
                ->formatStateUsing(fn ($state) => $state ? 'نشط' : 'غير نشط')
                ->sortable(),
                TextColumn::make('created_at')->dateTime(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListDepartments::route('/'),
            'create' => CreateDepartment::route('/create'),
            'edit' => EditDepartment::route('/{record}/edit'),
        ];
    }

    // Permissions
    public static function canViewAny(): bool
    {
        return auth()->user()?->can('view dept') ?? false;
    }

    public static function canCreate(): bool
    {
        return auth()->user()?->can('create dept') ?? false;
    }

    public static function canEdit(Model $record): bool
    {
        return auth()->user()?->can('update dept') ?? false;
    }

    public static function canDelete(Model $record): bool
    {
        return auth()->user()?->can('delete dept') ?? false;
    }

}
