<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ArticleAPIController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/articles', [ArticleAPIController::class, 'getArticle_api']);
Route::POST('/articles', [ArticleAPIController::class, 'createArticle_api']);
Route::DELETE('/articles/{id}', [ArticleAPIController::class, 'deleteArticle_api']);


//Warenkorb
Route::POST('/shoppingcart', [ArticleAPIController::class, 'addtocart_api']);
Route::get('/shoppingcart', [ArticleAPIController::class, 'getcart_api']);
Route::DELETE('/shoppingcart/{shoppingcartid}/articles/{articleId}', [ArticleAPIController::class, 'deleteCartArticle_api']);
