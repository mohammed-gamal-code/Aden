<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Report;
use Illuminate\Validation\ValidationException;

class ReportController extends Controller
{
    // عرض جميع البلاغات
    public function index()
    {
        return response()->json(Report::all());
    }

    // حفظ بلاغ جديد
    public function store(Request $request)
    {
        try {
            $data = $request->validate([
                'title' => 'required|string|max:255',
                'request_title' => 'required|string|max:255',
                'description' => 'required|string',
                'request_date' => 'required|date',
                'consultant_name' => 'required|string|max:255',
                'consultant_phone' => 'required|string|max:50',
                'request_number' => 'required|string|max:255',
            ]);

            $report = Report::create($data);

            return response()->json([
                'success' => true,
                'data' => $report
            ], 201);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
