<?php

namespace App\Filament\Resources\Reports\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\Toggle;

class ReportForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
 ->schema([
                Toggle::make('status')
                    ->label('تمت القراءة؟')
                    ->onIcon('heroicon-s-check')   // أيقونة صح
                    ->offIcon('heroicon-s-x-mark') // أيقونة X
                    ->inline(false),
            ]);
    }
}
