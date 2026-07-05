<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureConsultantIsActive
{
    public function handle(Request $request, Closure $next)
    {
        $consultant = auth()->guard('consultant')->user();

        if (! $consultant || $consultant->status != 1) {
            // تسجيل الخروج
            auth()->guard('consultant')->logout();

            // رجّع المستخدم مع رسالة خطأ بدلاً من RouteNotFoundException
            return redirect()->back()->withErrors([
                'status' => 'حسابك غير مفعل أو غير مسموح لك بالدخول.'
            ]);
        }

        return $next($request);
    }
}
