<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Abalo Shop</title>
    @vite(['resources/css/app.css','resources/js/app.js'])
</head>
<body>
<header>
    <h2>ABALO</h2>
    <div id="nav-app"></div>
</header>

<main>
    @yield('content')
</main>
</body>
</html>
