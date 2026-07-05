<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('consultants', function (Blueprint $table) {
            // حذف الأعمدة القديمة
            if (Schema::hasColumn('consultants', 'image')) {
                $table->dropColumn('image');
            }

            if (Schema::hasColumn('consultants', 'cv')) {
                $table->dropColumn('cv');
            }

            // إضافة الحقول الجديدة
            if (!Schema::hasColumn('consultants', 'email')) {
                $table->string('email')->unique()->after('name');
            }

            if (!Schema::hasColumn('consultants', 'password')) {
                $table->string('password')->after('email');
            }
        });
    }

    public function down(): void
    {
        Schema::table('consultants', function (Blueprint $table) {
            // استرجاع الأعمدة المحذوفة (اختياري)
            $table->string('image')->nullable();
            $table->string('cv')->nullable();

            // حذف الأعمدة المضافة
            $table->dropColumn(['email', 'password']);
        });
    }
};
