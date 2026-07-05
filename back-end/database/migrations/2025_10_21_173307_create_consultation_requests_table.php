<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('consultation_requests', function (Blueprint $table) {
            $table->id();
            $table->string('title'); // عنوان الطلب
            $table->text('description'); // وصف الطلب
            $table->date('consultation_date'); // تاريخ الاستشارة
            $table->foreignId('consultant_id')->constrained('consultants')->onDelete('cascade'); // المستشار
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // المستخدم
            $table->enum('status', ['new', 'in_progress', 'completed'])->default('new'); // الحالة
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('consultation_requests');
    }
};
