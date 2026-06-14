<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ab_Shoppingcart_item extends Model
{
    //
    public $timestamps = false;
    protected $table = 'ab_shoppingcart_item';

    protected $fillable = [
        'ab_shoppingcart_id',
        'ab_article_id',
        'ab_createdate',
    ];

    public function cart()
    {
        return $this->belongsTo(Ab_Shoppingcart::class, 'ab_shoppingcart_id');
    }

    public function article()
    {
        return $this->belongsTo(Ab_Article::class, 'ab_article_id');
    }
}
