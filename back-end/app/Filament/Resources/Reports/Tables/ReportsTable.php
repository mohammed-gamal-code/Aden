<?php

namespace App\Filament\Resources\Reports\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Table;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\BadgeColumn;
class ReportsTable
{
    public static function configure(Table $table): Table
    {
        return $table
             ->columns([
                TextColumn::make('title')->label('عنوان البلاغ')->sortable()->searchable(),
                TextColumn::make('request_title')->label('عنوان الطلب')->sortable()->searchable(),
                TextColumn::make('description')->label('الوصف')->limit(50),
                TextColumn::make('request_date')->label('تاريخ الطلب')->date(),
                TextColumn::make('consultant_name')->label('اسم الاستشاري'),
                TextColumn::make('consultant_phone')->label('رقم الاستشاري'),
                TextColumn::make('request_number')->label('رقم الطلب'),
               BadgeColumn::make('status')
                ->label('الحالة')
                ->colors([
                    'success' => fn($state) => $state,
                    'danger'  => fn($state) => !$state,
                ])
                ->formatStateUsing(fn($state) => $state ? 'مقروء' : 'غير مقروء'),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
