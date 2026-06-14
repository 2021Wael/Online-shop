<!doctype html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Neuen Artikel hinzufügen - Abalo Shop</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
<h1>Neuen Artikel hinzufügen</h1>
<div id="add-article-app"></div>
</body>
</html>
