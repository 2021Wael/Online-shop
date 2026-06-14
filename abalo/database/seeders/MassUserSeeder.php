<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Faker\Factory as FakerFactory;

class MassUserSeeder extends Seeder
{
    public function run(): void
    {
        $count = 10000;

        $faker = FakerFactory::create('de_DE');
        $fixedPasswordHash = Hash::make('Test1234!');

        $startId = ((int) DB::table('ab_user')->max('id')) + 1;

        $rows = [];
        for ($i = 0; $i < $count; $i++) {
            $id = $startId + $i;

            $rows[] = [
                'id' => $id,
                'ab_name' => $faker->userName(). '_' .$id,
                'ab_password' => $fixedPasswordHash,
                'ab_mail' => 'user'. $id . '@example.test',
            ];
        }
        DB::table('ab_user')->insert($rows);


    }
}
