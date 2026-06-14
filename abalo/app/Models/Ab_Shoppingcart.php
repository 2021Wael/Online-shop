<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ab_Shoppingcart extends Model
{
    //
    public $timestamps = false;
    protected $table = 'ab_shoppingcart';
    protected $fillable = [
        'ab_creator_id',
        'ab_createdate',
    ];

    public function items()
    {
        return $this->hasMany(Ab_Shoppingcart_item::class, 'ab_shoppingcart_id');
    }
}
