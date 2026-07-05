<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ConsultationRequest;
use Illuminate\Http\Request;

class ConsultationRequestController extends Controller
{
   public function store(Request $request)
{
    try {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'description' => 'required|string',
            'consultation_date' => 'required|date',
            'consultant_id' => 'required|exists:consultants,id',
        ]);

        $validated['status'] = 'new';

        $consultation = ConsultationRequest::create($validated);

        return response()->json([
            'status' => true,
            'message' => 'تم إرسال الطلب بنجاح',
            'data' => $consultation,
        ], 201);

    } catch (\Illuminate\Validation\ValidationException $e) {
        return response()->json([
            'status' => false,
            'message' => 'خطأ في البيانات المرسلة',
            'errors' => $e->errors()
        ], 422);
    } catch (\Throwable $e) {
        return response()->json([
            'status' => false,
            'message' => 'حدث خطأ: ' . $e->getMessage()
        ], 500);
    }
}

}
