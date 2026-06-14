// ============================================
// Article Search & Shopping Cart Module
// ============================================
import { sum, format } from 'mathjs';

export const ArticleSearch = {
    currentCartId: null,

    initialize() {
        const searchParams = new URLSearchParams(window.location.search);
        const search = searchParams.get('search') || '';

        const url = search
            ? `/api/articles?search=${encodeURIComponent(search)}`
            : '/api/articles';

        this.loadArticles(url);
        this.loadCart();
    },

    loadArticles(url) {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.setRequestHeader('Content-Type', 'application/json');

        xhr.onload = () => {
            if (xhr.readyState === 4 && xhr.status === 200) {
                const articles = JSON.parse(xhr.responseText);
                const tbody = document.querySelector('table tbody');
                if (tbody) {
                    tbody.innerHTML = '';

                    articles.forEach(article => {
                        const tr = document.createElement('tr');
                        tr.innerHTML = `
                            <td>${article.ab_name}</td>
                            <td>${article.ab_price}</td>
                            <td>${article.ab_description}</td>
                            <td>${article.ab_createdate}</td>
                            <td><img src="${article.image_url}" alt="${article.ab_name}" width="120"></td>
                            <td>
                                <button class="plusBtn" data-article-id="${article.id}" data-article-name="${article.ab_name}">+</button>
                            </td>`;
                        tbody.appendChild(tr);
                    });

                    this.bindCartButtons();
                }
            }
        };

        xhr.send();
    },

    async loadCart() {
        try {
            const response = await fetch('/api/shoppingcart', {
                headers: { 'Accept': 'application/json' }
            });

            if (!response.ok) {
                console.error('Cart loading failed:', response.status);
                return;
            }

            const data = await response.json();
            this.currentCartId = data.shoppingcart_id;
            this.renderCart(data.items || []);
        } catch (error) {
            console.error('Fehler beim Laden des Warenkorbs:', error);
        }
    },

    renderCart(items) {
        const cartList = document.getElementById('cartList');
        if (!cartList) return;

        cartList.innerHTML = '';

        items.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `
                ${item.name} (${item.price} €)
                <button class="removeBtn" data-article-id="${item.article_id}">-</button>
            `;
            cartList.appendChild(li);
        });

        const articleCount = document.getElementById('articleCount');
        if (articleCount) {
            articleCount.textContent = String(items.length);
        }

        // Berechne Gesamtpreis mit math.js
        const prices = items.map(item => parseFloat(item.price));
        const totalPrice = prices.length > 0 ? sum(prices) : 0;
        const totalPriceElement = document.getElementById('totalPrice');
        if (totalPriceElement) {
            totalPriceElement.textContent = format(totalPrice, { notation: 'fixed', precision: 2 });
        }

        this.bindRemoveButtons();
    },

    bindCartButtons() {
        document.querySelectorAll('.plusBtn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const articleId = btn.dataset.articleId;
                const articleName = btn.dataset.articleName;

                try {
                    const response = await fetch('/api/shoppingcart', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({ articleid: Number(articleId) })
                    });

                    const data = await response.json();

                    if (response.ok) {
                        alert(`${articleName} wurde in den Warenkorb gelegt.`);
                        this.loadCart();
                    } else {
                        alert(`Fehler: ${data.error || 'Unbekannter Fehler'}`);
                        console.error('API Error:', data);
                    }
                } catch (error) {
                    alert(`Fehler beim Hinzufügen: ${error.message}`);
                    console.error('Fehler beim Hinzufügen zum Warenkorb:', error);
                }
            });
        });
    },

    bindRemoveButtons() {
        document.querySelectorAll('.removeBtn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const articleId = btn.dataset.articleId;
                if (!this.currentCartId) return;

                try {
                    const response = await fetch(`/api/shoppingcart/${this.currentCartId}/articles/${articleId}`, {
                        method: 'DELETE',
                        headers: { 'Accept': 'application/json' }
                    });

                    if (response.ok) {
                        this.loadCart();
                    }
                } catch (error) {
                    console.error('Fehler beim Entfernen aus dem Warenkorb:', error);
                }
            });
        });
    }
};

