<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('lead_export_checkpoints', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('type', 20);
            $table->unsignedBigInteger('last_lead_id');
            $table->dateTime('downloaded_at');
            $table->primary(['user_id', 'type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lead_export_checkpoints');
    }
};
