<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('consultants', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('profession');
            $table->enum('experience', ['1-2', '2-4', '4-6', '7+']);
            $table->foreignId('department_id')->constrained()->cascadeOnDelete();
            $table->string('image')->nullable();
            $table->string('cv')->nullable();
            $table->text('bio')->nullable();
            $table->enum('price', ['20000', '20-30', '30-40', '50+']);
            $table->boolean('status')->default(true);
            $table->unsignedInteger('completed_requests')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('consultants');
    }
};
