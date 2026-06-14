<?php

namespace App\Http\Controllers;

use App\Models\Ab_Article;
use App\Models\Ab_Shoppingcart;
use App\Models\Ab_Shoppingcart_item;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArticleAPIController extends Controller
{
    public function getArticle_api(Request $request)
    {
        $search = $request->query('search');

        $query = Ab_Article::query()->select('id','ab_name','ab_price','ab_description','ab_createdate');

        if (!empty($search)) {
            $query->where('ab_name', 'ILIKE', '%' . $search . '%');
        }

        $articles = $query->get();

        $articles->transform(function ($article) {
            $article->image_url = route('article.image', ['id' => $article->id]);
            return $article;
        });


        return response()->json($articles);
    }

    public function createArticle_api(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|min:1|max:80',
            'price' => 'required|integer|min:1',
            'description' => 'required|string|min:1|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validierung fehlgeschlagen.',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            $article = new Ab_Article();
            $article->ab_name = $request->input('name');
            $article->ab_price = $request->input('price');
            $article->ab_description = $request->input('description');
            $article->ab_creator_id = 1;
            $article->ab_createdate = now();
            $article->save();

            return response()->json([
                'message' => 'Artikel erfolgreich gespeichert.',
                'article_id' => $article->id,
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Artikel konnte nicht gespeichert werden.',
            ], 500);
        }
    }

    public function deleteArticle_api(int $id)
    {
        $article = Ab_Article::find($id);

        if (!$article) {
            return response()->json(['error' => 'Article not found'], 404);
        }

        $article->delete();
        return response()->json(['message' => 'Article deleted successfully']);
    }

    //Warenkorb Operationen

    public function addtocart_api(Request $request)
    {
        $validated = $request->validate([
            'articleid' => 'required|integer|exists:ab_article,id',
        ]);

        $creatorId = 1;

        $cart = Ab_Shoppingcart::firstOrCreate(
            ['ab_creator_id' => $creatorId],
            ['ab_createdate' => now()]
        );

        $item = new Ab_Shoppingcart_item();
        $item->ab_shoppingcart_id = $cart->id;
        $item->ab_article_id = $validated['articleid'];
        $item->ab_createdate = now();
        $item->save();

        return response()->json([
            'message' => 'Artikel zum Warenkorb hinzugefügt',
            'shoppingcart_item_id' => $item->id,
        ], 201);

    }

    public function getcart_api()
    {
        $creatorId = 1;

        $cart = Ab_Shoppingcart::with(['items.article'])
            ->where('ab_creator_id', $creatorId)
            ->first();

        if (!$cart) {
            return response()->json([
                'shoppingcart_id' => null,
                'items' => [],
            ]);
        }

        $items = $cart->items->map(function ($item) {
            return [
                'item_id' => $item->id,
                'article_id' => $item->ab_article_id,
                'name' => $item->article?->ab_name,
                'price' => $item->article?->ab_price,
            ];
        });

        return response()->json([
            'shoppingcart_id' => $cart->id,
            'items' => $items,
        ]);
    }

    public function deleteCartArticle_api(int $shoppingcartid, int $articleId)
    {
        $creatorId = 1;

        $cart = Ab_Shoppingcart::where('id', $shoppingcartid)
            ->where('ab_creator_id', $creatorId)
            ->first();

        if (!$cart) {
            return response()->json(['error' => 'Shoppingcart not found'], 404);
        }

        $item = Ab_Shoppingcart_item::where('ab_shoppingcart_id', $cart->id)
            ->where('ab_article_id', $articleId)
            ->orderBy('id')
            ->first();

        if (!$item) {
            return response()->json(['error' => 'Article not found in cart'], 404);
        }

        $item->delete();

        return response()->json(['message' => 'Artikel entfernt']);
    }

}
