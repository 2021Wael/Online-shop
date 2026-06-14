<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Ab_Article;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;

class ArticleController extends Controller
{
    public function searchedArticle(?string $articlename=null)
    {
        $query = Ab_Article::query()->select('id','ab_name','ab_price','ab_description','ab_createdate');

        if (!empty($articlename)) {
            $query->where('ab_name', 'ILIKE', '%'. $articlename.'%');
        }

        $articles = $query->get();

        $articles->transform(function ($article) {
            $article->image_url = route('article.image', ['id' => $article->id]);
            return $article;
        });


        return view('searchedArticle', [
            'articles' => $articles,
            'search' => $articlename,
        ]);
    }

    public function image(int $id)
    {
        $base = database_path('seeders/articleimages');

        $jpg = $base . DIRECTORY_SEPARATOR . $id . '.jpg';
        $png = $base . DIRECTORY_SEPARATOR . $id . '.png';

        if (File::exists($jpg)) {
            return response()->file($jpg);
        }

        if (File::exists($png)) {
            return response()->file($png);
        }
    }


    public function newArticle(){
        return view('newArticle');
    }

    public function storeArticle(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:80|min:1',
            'price' => 'required|numeric|min:0.01',
            'description' => 'required|string|max:1000|min:1',
        ]);

        if ($validator->fails()) {
            return response('Fehler: ' . $validator->errors()->first());
        }

        $article = new Ab_Article();
        $article->ab_name = $request->input('name');
        $article->ab_price = $request->input('price');
        $article->ab_description = $request->input('description');
        $article->ab_creator_id = 1;
        $article->ab_createdate = now();

        if ($article->save())
        {
            return response('Artikel erfolgreich gespeichert!');
        }

        return response('Fehler beim Speichern des Artikels!');
    }




}
