<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ab_shoppingcart', function (Blueprint $table) {
            $table->id()->comment('Primärschlüssel');
            $table->foreignId('ab_creator_id')->constrained('ab_user','id')->comment('Referenz auf den/die Nutzer:in, dem der Warenkorb gehört');
            $table->timestamp('ab_createdate')->useCurrent()->comment('Zeitpunkt der Erstellung');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ab_shoppingcart');
    }
};
