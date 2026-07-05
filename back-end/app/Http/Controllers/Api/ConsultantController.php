<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Consultant;

class ConsultantController extends Controller
{
    /**
     * عرض جميع الاستشاريين المفعّلين فقط
     */
    public function index()
{
    $consultants = Consultant::with('department')
        ->where('status', true)
        ->orderByDesc('completed_requests') // 🔹 الترتيب حسب عدد الاستشارات المكتملة (من الأعلى إلى الأقل)
        ->select('id', 'bio', 'name', 'email', 'profession', 'experience', 'department_id', 'price', 'status', 'completed_requests')
        ->get()
        ->map(function ($consultant) {
            return [
                'id' => $consultant->id,
                'name' => $consultant->name,
                'phone' => $consultant->phone,
                'email' => $consultant->email,
                'profession' => $consultant->profession,
                'experience' => $consultant->experience,
                'department' => $consultant->department?->name,
                'bio' => $consultant->bio,
                'price' => $consultant->price,
                'status' => (bool) $consultant->status,
                'completed_requests' => $consultant->completed_requests,
                'image' => $consultant->public_image_url,
            ];
        });

    return response()->json([
        'status' => true,
        'data' => $consultants,
    ]);
}

    /**
     * عرض بيانات استشاري واحد بالتفصيل
     */
    public function show($id)
    {
        $consultant = Consultant::with('department')
            ->where('status', true)
            ->find($id);

        if (! $consultant) {
            return response()->json([
                'status' => false,
                'message' => 'الاستشاري غير موجود أو غير مفعّل',
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => [
                'id' => $consultant->id,
                'name' => $consultant->name,
                'phone' => $consultant->phone,
                'email' => $consultant->email,
                'profession' => $consultant->profession,
                'experience' => $consultant->experience,
                'department' => $consultant->department?->name,
                'bio' => $consultant->bio,
                'price' => $consultant->price,
                'status' => (bool) $consultant->status,
                'completed_requests' => $consultant->completed_requests,
                'image' => $consultant->getFirstMediaUrl('image')
                    ? url($consultant->getFirstMediaUrl('image'))
                    : null,
                'cv' => $consultant->getFirstMediaUrl('cv')
                    ? url($consultant->getFirstMediaUrl('cv'))
                    : null,
            ],
        ]);
    }
}
