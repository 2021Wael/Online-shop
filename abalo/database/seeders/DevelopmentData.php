<?php

namespace Database\Seeders;


use App\Models\Ab_User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DevelopmentData extends Seeder
{

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $articlecategory_path = database_path('seeders/data/articlecategory.csv');
        $articles_path = database_path('seeders/data/articles.csv');
        $user_path = database_path('seeders/data/user.csv');
        $article_has_articlecategory_path = database_path('seeders/data/article_has_articlecategory.csv');

        $articlecategory_file = fopen($articlecategory_path, "r");
        $articles_file = fopen($articles_path, "r");
        $user_file = fopen($user_path, "r");
        $article_has_articlecategory_file = fopen($article_has_articlecategory_path, "r");

        $header = fgetcsv($user_file,null,';');
        while(($row = fgetcsv($user_file,null,';')) !==false){
            $data = array_combine($header, $row);
            $id = $data['id'];
            $ab_name = $data['ab_name'];
            $ab_password =  $data['ab_password'];
            $ab_mail = $data['ab_mail'];

            DB::table('ab_user')->insert([
                'id' => $id,
                'ab_name' => $ab_name,
                'ab_password' =>bcrypt($ab_password),
                'ab_mail' => $ab_mail,
            ]);
        }


        $header = fgetcsv($articlecategory_file,null,';');
        while(($row = fgetcsv($articlecategory_file,null,';')) !== false){
            $data = array_combine($header, $row);
            $id = $data['id'];
            $ab_name = $data['ab_name'];
            $ab_parent = $data['ab_parent'] === 'NULL' ? NULL : $data['ab_parent'];

            DB::table('ab_articlecategory')->insert([
                'id' => $id,
                'ab_name' => $ab_name,
                'ab_parent' => $ab_parent,
            ]);
        }


        $header = fgetcsv($articles_file,null,';');
        while(($row = fgetcsv($articles_file,null,';')) !==false){
            $data = array_combine($header, $row);

            $id = $data['id'];
            $ab_name = $data['ab_name'];
            $ab_price = (int) str_replace('.', '', (string) $data['ab_price']);            $ab_description = $data['ab_description'];
            $ab_creator_id = $data['ab_creator_id'];
            $ab_creatdate = $data['ab_createdate'];

            DB::table('ab_article')->insert([
                'id' => $id,
                'ab_name' => $ab_name,
                'ab_price' => $ab_price,
                'ab_description' => $ab_description,
                'ab_creator_id' => $ab_creator_id,
                'ab_createdate' => $ab_creatdate,
            ]);
        }


        $header = fgetcsv($article_has_articlecategory_file, null, ';');
        while (($row = fgetcsv($article_has_articlecategory_file, null, ';')) !== false) {
            $data = array_combine($header, $row);

            DB::table('ab_article_has_articlecategory')->insert([
                'ab_articlecategory_id' => $data['ab_articlecategory_id'],
                'ab_article_id' => $data['ab_article_id'],
            ]);
        }
        fclose($articlecategory_file);
        fclose($articles_file);
        fclose($user_file);
        fclose($article_has_articlecategory_file);

        DB::statement("
    SELECT setval(
        pg_get_serial_sequence('ab_article', 'id'),
        COALESCE((SELECT MAX(id) FROM ab_article), 1),
        true
    )
");
    }

}
