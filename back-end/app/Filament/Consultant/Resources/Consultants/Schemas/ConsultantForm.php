<?php

namespace App\Filament\Consultant\Resources\Consultants\Schemas;

use Filament\Schemas\Schema;
use App\Models\Department;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\SpatieMediaLibraryFileUpload;
use Filament\Forms\Components\Toggle;

class ConsultantForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                      TextInput::make('name')
                ->label('اسم الاستشاري')
                ->required(),

            TextInput::make('email')
                ->label('البريد الإلكتروني')
                ->email()
                ->unique(ignoreRecord: true)
                ->required(),

            TextInput::make('password')
    ->label('كلمة المرور')
    ->password()
    ->revealable()
    ->required(fn ($record) => $record === null)
    ->dehydrateStateUsing(fn ($state, $record) =>
        !empty($state) ? bcrypt($state) : ($record?->password ?? null)
    )
    ->dehydrated(fn ($state) => filled($state))
    ->afterStateHydrated(fn ($component) => $component->state('')),

            TextInput::make('profession')
                ->label('المهنة')
                ->required(),
            TextInput::make('phone')
                ->label('رقم الهاتف')
                ->unique(ignoreRecord: true)
                ->required(),

            Select::make('experience')
                ->label('خبرات العمل')
                ->options([
                    '1-2' => 'من 1 إلى 2 سنة',
                    '2-4' => 'من 2 إلى 4 سنوات',
                    '4-6' => 'من 4 إلى 6 سنوات',
                    '7+'  => '7 سنوات وأكثر',
                ])
                ->required(),

            Select::make('department_id')
                ->label('القسم')
                ->options(Department::pluck('name', 'id'))
                ->searchable()
                ->required(),

            SpatieMediaLibraryFileUpload::make('image')
                ->label('الصورة')
                ->collection('image')
                ->image()
                ->maxSize(2048),

            SpatieMediaLibraryFileUpload::make('cv')
                ->label('السيرة الذاتية (CV)')
                ->collection('cv')
                ->maxSize(4096),

            Textarea::make('bio')
                ->label('نبذة مختصرة')
                ->rows(3),

            Select::make('price')
                ->label('سعر الاستشارة')
                ->options([
                    '20000' => '20000 يمني',
                    '20000-30000' => '20000 - 30000 يمني',
                    '30000-40000' => '30000 - 40000 يمني',
                    '50000+'   => '50000 يمني وأكثر',
                ])
                ->required(),

            Toggle::make('status')
                ->label('الحالة')
                ->default(true),


            ]);
    }
}
