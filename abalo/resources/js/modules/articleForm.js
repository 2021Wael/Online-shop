// ============================================
// Article Form Module
// ============================================
import { evaluate, isPositive } from 'mathjs';

export const ArticleForm = {
    initialize() {
        const addArticleDiv = document.getElementById('addArticle');
        if (!addArticleDiv) return;

        const form = document.createElement('form');
        form.id = 'articleForm';
        form.method = 'POST';
        form.action = '/articles';

        // Artikelname
        const nameLabel = document.createElement('label');
        nameLabel.textContent = 'Artikelname:';
        form.appendChild(nameLabel);

        const articleName = document.createElement('input');
        articleName.id = 'articleName';
        articleName.name = 'name';
        articleName.placeholder = 'Artikelname eingeben';
        form.appendChild(articleName);

        // Preis
        const priceLabel = document.createElement('label');
        priceLabel.textContent = 'Preis in €:';
        form.appendChild(priceLabel);

        const articlePrice = document.createElement('input');
        articlePrice.id = 'articlePrice';
        articlePrice.name = 'price';
        articlePrice.placeholder = 'Preis in €';
        form.appendChild(articlePrice);

        // Beschreibung
        const descriptionLabel = document.createElement('label');
        descriptionLabel.textContent = 'Beschreibung:';
        form.appendChild(descriptionLabel);

        const articleDescription = document.createElement('textarea');
        articleDescription.id = 'articleDescription';
        articleDescription.name = 'description';
        articleDescription.placeholder = 'Beschreibung eingeben';
        articleDescription.rows = 4;
        form.appendChild(articleDescription);

        // Button-Gruppe
        const buttonGroup = document.createElement('div');
        buttonGroup.className = 'button-group';

        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.textContent = 'Speichern';
        buttonGroup.appendChild(submitBtn);

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.textContent = 'Abbrechen';
        cancelBtn.onclick = function() {
            window.history.back();
        };
        buttonGroup.appendChild(cancelBtn);

        form.appendChild(buttonGroup);
        addArticleDiv.appendChild(form);

        this.attachEventListeners(form, articleName, articlePrice, articleDescription);
    },

    attachEventListeners(form, articleName, articlePrice, articleDescription) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const errorContainer = document.getElementById('errorContainer');
            errorContainer.innerHTML = '';

            let hasErrors = false;
            const errors = [];

            // Name validieren
            const name = articleName.value.trim();
            if (name === '') {
                errors.push('Artikelname darf nicht leer sein');
                articleName.classList.add('input-error');
                hasErrors = true;
            } else {
                articleName.classList.remove('input-error');
            }

            // Preis validieren mit math.js
            let price;
            try {
                price = parseFloat(articlePrice.value);
                // Nutze math.js isPositive für Validierung
                if (isNaN(price) || !isPositive(price)) {
                    errors.push('Preis muss größer als 0 sein');
                    articlePrice.classList.add('input-error');
                    hasErrors = true;
                } else {
                    articlePrice.classList.remove('input-error');
                }
            } catch (e) {
                errors.push('Preis muss eine gültige Zahl sein');
                articlePrice.classList.add('input-error');
                hasErrors = true;
            }

            // Beschreibung validieren
            const description = articleDescription.value.trim();
            if (description === '') {
                errors.push('Beschreibung darf nicht leer sein');
                articleDescription.classList.add('input-error');
                hasErrors = true;
            } else {
                articleDescription.classList.remove('input-error');
            }

            if (hasErrors) {
                errorContainer.innerHTML = '<div class="error"><strong>Fehler:</strong><ul>' +
                    errors.map(error => '<li>' + error + '</li>').join('') +
                    '</ul></div>';
                return;
            }

            const xhr = new XMLHttpRequest();
            xhr.open('POST', '/articles');

            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) {
                    const responseMessage = document.getElementById('responseMessage');
                    if (xhr.status === 200) {
                        responseMessage.textContent = 'Artikel erfolgreich gespeichert!';
                        responseMessage.className = 'success';
                        form.reset();
                        articleName.classList.remove('input-error');
                        articlePrice.classList.remove('input-error');
                        articleDescription.classList.remove('input-error');
                    } else {
                        responseMessage.textContent = xhr.responseText;
                        responseMessage.className = 'error';
                    }
                }
            };

            const formData = new FormData(form);
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            if (csrfToken) {
                xhr.setRequestHeader('X-CSRF-TOKEN', csrfToken);
            }
            xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xhr.send(formData);
        });
    }
};

