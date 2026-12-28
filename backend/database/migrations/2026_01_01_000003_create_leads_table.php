<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('type', 20);
            $table->string('name');
            $table->string('email');
            $table->string('phone', 80);
            $table->string('service');
            $table->string('destination');
            $table->string('residence');
            $table->unsignedTinyInteger('age')->nullable();
            $table->string('education')->nullable();
            $table->text('experience')->nullable();
            $table->text('requirements')->nullable();
            $table->boolean('consent');
            $table->timestamps();
            $table->index(['type', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
