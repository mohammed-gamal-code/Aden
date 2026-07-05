<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'request_title',
        'description',
        'request_date',
        'consultant_name',
        'consultant_phone',
        'request_number',
        'status',
    ];
}
