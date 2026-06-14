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
        Schema::create('ab_shoppingcart_item', function (Blueprint $table) {
            $table->id()->comment('Primärschlüssel');
            $table->foreignId('ab_shoppingcart_id')->nullable(false)->constrained('ab_shoppingcart','id')->cascadeOnDelete()->comment('Referenz auf den Warenkorb');
            $table->foreignId('ab_article_id')->nullable(false)->constrained('ab_article','id')->comment('Referenz auf den Artikel');
            $table->timestamp('ab_createdate')->useCurrent()->comment('Zeitpunkt der Erstellung');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ab_shoppingcart_item');
    }
};
