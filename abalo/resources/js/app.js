import './bootstrap';

import { createApp } from 'vue';
import { Cookie } from './modules/cookie';
import { Navigation } from './modules/navigation';
import Articlepage from './components/Articlepage.vue';
import AddArticle from './components/AddArticle.vue';
import AppNavigation from './components/AppNavigation.vue';

document.addEventListener('DOMContentLoaded', () => {
    Cookie.showCookieBanner();
    Navigation.initialize();

    const searchEl = document.getElementById('article-search');
    if (searchEl) {
        createApp(Articlepage).mount(searchEl);
    }

    const addArticleEl = document.getElementById('add-article-app');
    if (addArticleEl) {
        createApp(AddArticle).mount(addArticleEl);
    }

    const navEl = document.getElementById('nav-app');
    if (navEl) {
        createApp(AppNavigation).mount(navEl);
    }
});
