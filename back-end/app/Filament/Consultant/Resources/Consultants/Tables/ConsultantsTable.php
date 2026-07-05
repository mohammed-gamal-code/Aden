<?php

namespace App\Filament\Consultant\Resources\Consultants\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Table;
use Filament\Tables;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\BadgeColumn;
use Filament\Tables\Columns\ImageColumn;

class ConsultantsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
 TextColumn::make('name')->label('الاسم')->sortable()->searchable(),
            TextColumn::make('email')->label('البريد الإلكتروني')->searchable(),
            TextColumn::make('phone')->label('رقم الهاتف'),
            TextColumn::make('profession')->label('المهنة'),
            TextColumn::make('department.name')->label('القسم'),
            TextColumn::make('experience')->label('الخبرة'),
            TextColumn::make('price')->label('السعر'),
            TextColumn::make('completed_requests')->label('الطلبات المكتملة'),
            BadgeColumn::make('status')
                ->label('الحالة')
                ->colors([
                    'success' => fn($state) => $state,
                    'danger'  => fn($state) => !$state,
                ])
                ->formatStateUsing(fn($state) => $state ? 'نشط' : 'غير نشط'),
            TextColumn::make('created_at')->dateTime()->label('تاريخ الإضافة'),            ])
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
