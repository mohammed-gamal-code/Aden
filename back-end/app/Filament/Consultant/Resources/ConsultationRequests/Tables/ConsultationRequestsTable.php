<?php

namespace App\Filament\Consultant\Resources\ConsultationRequests\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Tables\Columns\BadgeColumn;
use Filament\Tables\Filters\SelectFilter;
class ConsultationRequestsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->searchable(),
                TextColumn::make('consultation_date')
                    ->date()
                    ->sortable(),
               TextColumn::make('phone')
                    ->label('رقم صاحب الطلب')
                    ->searchable(),
                BadgeColumn::make('status')
                    ->colors([
                        'danger' => fn($state) => $state === 'new',
                        'primary' => fn($state) => $state === 'in_progress',
                        'success' => fn($state) => $state === 'completed',
                    ])
                    ->formatStateUsing(fn($state) => match ($state) {
                        'new' => 'جديد',
                        'in_progress' => 'قيد التنفيذ',
                        'completed' => 'مكتمل',
                        default => $state,
                    })
                    ->sortable()
                    ->searchable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->label('تاريخ الإضافة')
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->label('تاريخ التحديث')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->label('تصفية حسب الحالة')
                    ->options([
                        'new' => 'جديد',
                        'in_progress' => 'قيد التنفيذ',
                        'completed' => 'مكتمل',
                    ]),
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
