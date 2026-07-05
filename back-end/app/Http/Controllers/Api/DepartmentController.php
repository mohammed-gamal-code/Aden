<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Department;

class DepartmentController extends Controller
{
    /**
     * عرض الأقسام المفعّلة فقط
     */
    public function index()
    {
        $departments = Department::where('status', 1)
            ->select('id', 'name', 'slug', 'status')
            ->get();

        return response()->json([
            'status' => true,
            'data' => $departments,
        ]);
    }

    /**
     * عرض قسم واحد مع الاستشاريين المفعّلين فقط
     */
    public function show($slug)
{
    $department = Department::where('slug', $slug)
        ->where('status', 1)
        ->with(['consultants' => function ($query) {
            $query->where('status', 1)
                ->orderByDesc('completed_requests')
                ->select(
                    'id',
                    'name',
                    'email',
                    'profession',
                    'experience',
                    'department_id',
                    'bio',
                    'price',
                    'completed_requests'
                );
        }])
        ->first(); // ✅ هذه مهمة جداً

    if (! $department) {
        return response()->json([
            'status' => false,
            'message' => 'القسم غير موجود أو غير مفعّل',
        ], 404);
    }

    // تجهيز بيانات الاستشاريين
    $consultants = $department->consultants->map(function ($consultant) {
        return [
            'id' => $consultant->id,
            'name' => $consultant->name,
            'email' => $consultant->email,
            'phone' => $consultant->phone,
            'profession' => $consultant->profession,
            'experience' => $consultant->experience,
            'bio' => $consultant->bio,
            'price' => $consultant->price,
            'completed_requests' => $consultant->completed_requests,
            'image' => $consultant->getFirstMediaUrl('image')
                ? url($consultant->getFirstMediaUrl('image'))
                : null,
        ];
    });

    return response()->json([
        'status' => true,
        'data' => [
            'id' => $department->id,
            'name' => $department->name,
            'slug' => $department->slug,
            'consultants' => $consultants,
        ],
    ]);
}

}
