<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\NewsApiController;
use App\Http\Controllers\Api\EducationController;
use App\Http\Controllers\Api\ConsultantController;
use App\Http\Controllers\Api\DepartmentController;
use App\Http\Controllers\Api\ConsultationRequestController;
use App\Http\Controllers\Api\NewConsultantController;
use App\Http\Controllers\Api\ReportController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application.
| These routes are loaded by the RouteServiceProvider and all of them
| will be assigned to the "api" middleware group. Make something great!
|
*/

// اختبار الاتصال
// api.php


Route::get('/departments', [DepartmentController::class, 'index']);
Route::get('/departments/{slug}', [DepartmentController::class, 'show']);

Route::get('/consultants', [ConsultantController::class, 'index']);
Route::get('/consultants/{id}', [ConsultantController::class, 'show']);

Route::post('/consultation-requests', [ConsultationRequestController::class, 'store']);

Route::post('/consultants', [NewConsultantController::class, 'store']);

Route::apiResource('reports', ReportController::class);
