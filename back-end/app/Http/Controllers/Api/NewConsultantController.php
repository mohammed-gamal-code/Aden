<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Consultant;
use Illuminate\Support\Str;

class NewConsultantController extends Controller
{
    /**
     * إنشاء استشاري جديد مع رفع الصورة و CV وإرجاع رسائل الخطأ
     */
    public function store(Request $request)
    {
        try {
            // Validation للبيانات الأساسية
            $validated = $request->validate([
                'name'       => 'required|string|max:255',
                'phone'=>'required|string|max:20|unique:consultants,phone',
                'email'      => 'required|email|unique:consultants,email',
                'password'   => 'nullable|string|min:6',
                'profession' => 'required|string|max:255',
                'experience' => 'required|string|max:50',
                'department_id' => 'required|exists:departments,id',
                'bio'        => 'nullable|string',
                'price'      => 'required|string|max:50',
                'completed_requests' => 'nullable|integer|min:0',
                'image'      => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
                'cv'         => 'nullable|mimes:pdf,doc,docx|max:4096',
            ]);

            // إذا كان هناك باسورد، نحفظه مشفر
            if (!empty($validated['password'])) {
                $validated['password'] = bcrypt($validated['password']);
            }

            $consultant = Consultant::create($validated);

            // رفع الصورة إذا وجدت
            if ($request->hasFile('image')) {
                $consultant
                    ->addMedia($request->file('image'))
                    ->usingFileName(Str::uuid() . '.' . $request->file('image')->getClientOriginalExtension())
                    ->toMediaCollection('image');
            }

            // رفع CV إذا وجد
            if ($request->hasFile('cv')) {
                $consultant
                    ->addMedia($request->file('cv'))
                    ->usingFileName(Str::uuid() . '.' . $request->file('cv')->getClientOriginalExtension())
                    ->toMediaCollection('cv');
            }

            return response()->json([
                'success' => true,
                'message' => 'تم إنشاء الاستشاري بنجاح',
                'data' => $consultant
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'خطأ في البيانات المرسلة',
                'errors' => $e->errors()
            ], 422);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ: ' . $e->getMessage()
            ], 500);
        }
    }
}
