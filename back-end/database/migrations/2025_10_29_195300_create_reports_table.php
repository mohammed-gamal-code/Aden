<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reports', function (Blueprint $table) {
            $table->id();
            $table->string('title');              // عنوان البلاق
            $table->string('request_title');      // عنوان الطلب
            $table->text('description');          // وصف البلاق
            $table->date('request_date');         // تاريخ الطلب
            $table->string('consultant_name');    // اسم الاستشاري
            $table->string('consultant_phone');   // رقم الاستشاري
            $table->string('request_number')->unique(); // رقم الطلب
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};
