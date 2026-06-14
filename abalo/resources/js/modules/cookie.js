// ============================================
// Cookie Consent Manager Module
// ============================================

export const Cookie = {
    cookieName: 'Warenkorb',
    cookieDuration: 365,

    getCookie(name) {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            if (cookie.indexOf(name) === 0) {
                return cookie.substring(name.length);
            }
        }
        return null;
    },

    setCookie(name, value, days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        let expires = "expires=" + date.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + "; path=/; SameSite=Lax";
    },

    showCookieBanner() {
        if (this.getCookie(this.cookieName) !== null) {
            return;
        }

        const banner = document.createElement('div');
        banner.id = 'cookie-consent-banner';
        banner.innerHTML = `
            <div class="cookie-banner-content">
                <div class="cookie-banner-text">
                    <h3>Cookie-Einwilligung</h3>
                    <p>Wir verwenden Cookies, um dein Benutzererlebnis zu verbessern und unsere Website zu optimieren.
                    Durch die Nutzung dieser Website stimmst du der Verwendung von Cookies zu.</p>
                </div>
                <div class="cookie-banner-buttons">
                    <button id="cookie-accept" class="cookie-btn cookie-btn-accept">Akzeptieren</button>
                    <button id="cookie-decline" class="cookie-btn cookie-btn-decline">Ablehnen</button>
                </div>
            </div>
        `;

        document.body.appendChild(banner);

        document.getElementById('cookie-accept').addEventListener('click', () => {
            this.acceptCookies();
        });

        document.getElementById('cookie-decline').addEventListener('click', () => {
            this.declineCookies();
        });
    },

    acceptCookies() {
        this.setCookie(this.cookieName, 'Cookie akzeptiert', this.cookieDuration);
        document.getElementById('cookie-consent-banner').remove();
    },

    declineCookies() {
        this.setCookie(this.cookieName, 'Cookie verweigert', this.cookieDuration);
        document.getElementById('cookie-consent-banner').remove();
    }
};

