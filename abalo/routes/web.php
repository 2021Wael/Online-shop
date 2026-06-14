<?php

use App\Http\Controllers\ArticleController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ArticleController::class, 'searchedArticle'])->name('home');





Route::get('/login', [App\Http\Controllers\AuthController::class, 'login'])->name('login');
Route::get('/logout', [App\Http\Controllers\AuthController::class, 'logout'])->name('logout');
Route::get('/isloggedin', [App\Http\Controllers\AuthController::class, 'isLoggedIn'])->name('haslogin');


Route::get('/articles/{articlename?}', [App\Http\Controllers\ArticleController::class, 'searchedArticle'])->name('articles');

Route::get('/article-image/{id}', [App\Http\Controllers\ArticleController::class, 'image'])
    ->whereNumber('id')
    ->name('article.image');


Route::get('/newarticle', [App\Http\Controllers\ArticleController::class, 'newArticle'])->name('newarticle');
Route::post('/articles', [App\Http\Controllers\ArticleController::class, 'storeArticle'])->name('articles.store');

