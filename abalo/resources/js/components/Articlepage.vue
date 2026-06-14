<template>
    <div class="page">

        <!-- ╔══════════════════════════════════════════════════════╗
             ║  HERO                                                ║
             ╚══════════════════════════════════════════════════════╝ -->
        <header class="hero card">
            <div class="hero-text">
                <p class="eyebrow">Abalo Shop</p>
                <h1>Artikel</h1>
                <p class="subtitle">Durchsuche den Katalog oder füge Artikel direkt in den Warenkorb.</p>
            </div>

            <div class="hero-cart">
                <div class="hero-orb">
                    <!-- Cart icon as inline SVG -->
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff"
                         stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="9"  cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    <span class="hero-orb-badge">{{ totalItems }}</span>
                </div>
                <div>
                    <p class="hero-cart-label">Warenkorb</p>
                    <strong class="hero-cart-price">{{ formattedTotalPrice }} €</strong>
                </div>
            </div>
        </header>

        <!-- ╔══════════════════════════════════════════════════════╗
             ║  TOOLBAR                                             ║
             ╚══════════════════════════════════════════════════════╝ -->
        <section class="toolbar card">
            <div class="search-wrap">
                <label class="search-label" for="q">Suche</label>
                <div class="search-field">
                    <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                         aria-hidden="true">
                        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                    <input
                        id="q"
                        v-model="query"
                        type="text"
                        class="search-input"
                        placeholder="Mindestens 3 Zeichen eingeben"
                        autocomplete="off"
                    />
                </div>
            </div>

            <div class="toolbar-meta">
                <span class="meta-count">{{ shownArticles.length }} Artikel</span>
                <span class="meta-chip" :class="{ 'meta-chip--on': isSearching }">
          {{ isSearching ? 'Suche aktiv' : 'Alle Artikel' }}
        </span>
            </div>
        </section>

        <!-- Hinweis bei zu kurzer Eingabe -->
        <p v-if="query.length > 0 && query.length < 3" class="hint-bar">
            Bitte mindestens 3 Zeichen eingeben.
        </p>

        <!-- Globale Status-Meldungen -->
        <p v-if="loading" class="state-msg state-msg--info">Laden …</p>
        <p v-if="error"   class="state-msg state-msg--error">{{ error }}</p>

        <!-- ╔══════════════════════════════════════════════════════╗
             ║  MAIN LAYOUT                                         ║
             ╚══════════════════════════════════════════════════════╝ -->
        <div class="layout">

            <!-- ── Artikelliste ── -->
            <section class="card panel results-panel">
                <div class="panel-head">
                    <h2>{{ isSearching ? 'Suchergebnisse' : 'Alle Artikel' }}</h2>
                    <span class="count-pill">{{ shownArticles.length }}</span>
                </div>

                <!-- Grid -->
                <div v-if="shownArticles.length" class="article-grid">
                    <article
                        v-for="article in shownArticles"
                        :key="article.id"
                        class="article-card"
                    >
                        <!-- Bild -->
                        <div class="article-img">
                            <img
                                v-if="article.image_url"
                                :src="article.image_url"
                                :alt="article.ab_name"
                            />
                            <div v-else class="img-placeholder" aria-hidden="true">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                                     stroke="currentColor" stroke-width="1.5"
                                     stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                    <polyline points="21 15 16 10 5 21"/>
                                </svg>
                            </div>
                        </div>

                        <!-- Inhalt -->
                        <div class="article-body">
                            <h3 class="article-name">{{ article.ab_name }}</h3>
                            <p class="article-price">{{ formatPrice(article.ab_price) }} €</p>
                            <p class="article-desc">{{ article.ab_description }}</p>
                            <p class="article-date">{{ article.ab_createdate }}</p>
                            <button class="btn btn--add" @click="addToCart(article)">
                                In den Warenkorb
                            </button>
                        </div>
                    </article>
                </div>

                <!-- Kein Ergebnis -->
                <div v-else-if="!loading" class="empty-state">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="1.5"
                         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                    <p>Keine Artikel gefunden.</p>
                </div>
            </section>

            <!-- ── Warenkorb Sidebar ── -->
            <aside class="cart-aside">
                <div class="card panel cart-panel">

                    <div class="panel-head">
                        <h2>Warenkorb</h2>
                        <span class="count-pill">{{ cartItems.length }}</span>
                    </div>

                    <!-- Leer -->
                    <div v-if="!cartItems.length" class="cart-empty">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="1.5"
                             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="9"  cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                        <p>Noch leer – füge Artikel hinzu.</p>
                    </div>

                    <!-- Artikel-Liste (animiert) -->
                    <TransitionGroup name="cart-fade" tag="ul" class="cart-list">
                        <li
                            v-for="item in cartItems"
                            :key="item.article_id"
                            class="cart-item"
                        >
                            <div class="cart-item-info">
                                <strong class="cart-item-name">{{ item.name }}</strong>
                                <span class="cart-item-price">{{ formatPrice(item.price) }} €</span>
                            </div>
                            <button class="btn btn--remove" @click="removeFromCart(item.article_id)">
                                Entfernen
                            </button>
                        </li>
                    </TransitionGroup>

                    <!-- Gesamt -->
                    <div class="cart-total">
                        <span>Gesamtpreis</span>
                        <strong>{{ formattedTotalPrice }} €</strong>
                    </div>

                    <button class="btn btn--checkout" type="button">Zur Kasse</button>
                </div>
            </aside>

        </div>
    </div>
</template>


<!-- ══════════════════════════════════════════════════════════════════════
     Script
══════════════════════════════════════════════════════════════════════ -->
<script setup>
import { computed, onMounted, ref, watch } from 'vue';

// ── State ────────────────────────────────────────────────────────────────
const query          = ref('');
const allArticles    = ref([]);
const searchArticles = ref([]);
const cartItems      = ref([]);
const currentCartId  = ref(null);
const loading        = ref(false);
const error          = ref('');

// ── Computed ─────────────────────────────────────────────────────────────
/** Suche ist aktiv wenn query ≥ 3 Zeichen */
const isSearching = computed(() => query.value.trim().length >= 3);

/**
 * Angezeigte Artikel:
 *  – Suchmodus   → max. 5 Treffer aus der API-Suche
 *  – Normalmodus → alle Artikel aus der DB
 */
const shownArticles = computed(() =>
    isSearching.value
        ? searchArticles.value.slice(0, 5)
        : allArticles.value
);

/** Anzahl Einträge im Warenkorb (für Badge im Hero) */
const totalItems = computed(() => cartItems.value.length);

/** Gesamtpreis aller Warenkorb-Artikel (Cent) */
const totalPrice = computed(() =>
    cartItems.value.reduce((sum, item) => {
        const p = Number(item.price ?? item.ab_price ?? 0);
        return sum + (isNaN(p) ? 0 : p);
    }, 0)
);

const formattedTotalPrice = computed(() => formatPrice(totalPrice.value));

// ── Helpers ──────────────────────────────────────────────────────────────
/** Preise kommen als Integer (Cent) → durch 100 dividieren */
function formatPrice(value) {
    return new Intl.NumberFormat('de-DE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(value ?? 0) / 100);
}

// ── API – Artikel ────────────────────────────────────────────────────────
async function fetchAllArticles() {
    loading.value = true;
    error.value   = '';
    try {
        const res         = await fetch('/api/articles', { headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data        = await res.json();
        allArticles.value = Array.isArray(data) ? data : (data.items ?? []);
    } catch {
        error.value       = 'Artikel konnten nicht geladen werden.';
        allArticles.value = [];
    } finally {
        loading.value = false;
    }
}

async function fetchSearchArticles(term) {
    loading.value = true;
    error.value   = '';
    try {
        const res            = await fetch(`/api/articles?search=${encodeURIComponent(term)}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data           = await res.json();
        searchArticles.value = Array.isArray(data) ? data : (data.items ?? []);
    } catch {
        error.value          = 'Suche konnte nicht geladen werden.';
        searchArticles.value = [];
    } finally {
        loading.value = false;
    }
}

// ── API – Warenkorb ──────────────────────────────────────────────────────
async function loadCart() {
    try {
        const res = await fetch('/api/shoppingcart', { headers: { Accept: 'application/json' } });
        if (!res.ok) { console.error('Warenkorb laden fehlgeschlagen:', res.status); return; }
        const data          = await res.json();
        currentCartId.value = data.shoppingcart_id ?? null;
        cartItems.value     = data.items ?? [];
    } catch (e) {
        console.error('Fehler beim Laden des Warenkorbs:', e);
    }
}

async function addToCart(article) {
    try {
        const res  = await fetch('/api/shoppingcart', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body:    JSON.stringify({ articleid: Number(article.id) }),
        });
        const data = await res.json();
        if (!res.ok) { alert(`Fehler: ${data.error || 'Unbekannter Fehler'}`); return; }
        await loadCart();
    } catch (e) {
        alert(`Fehler beim Hinzufügen: ${e.message}`);
    }
}

async function removeFromCart(articleId) {
    if (!currentCartId.value) return;
    try {
        const res = await fetch(
            `/api/shoppingcart/${currentCartId.value}/articles/${articleId}`,
            { method: 'DELETE', headers: { Accept: 'application/json' } }
        );
        if (res.ok) await loadCart();
    } catch (e) {
        console.error('Fehler beim Entfernen:', e);
    }
}

// ── Watcher – Suche ──────────────────────────────────────────────────────
watch(query, async (val) => {
    const term = val.trim();
    if (term.length < 3) { searchArticles.value = []; return; }
    await fetchSearchArticles(term);
});

// ── Lifecycle ────────────────────────────────────────────────────────────
onMounted(async () => {
    await fetchAllArticles();
    await loadCart();
});
</script>


<!-- ══════════════════════════════════════════════════════════════════════
     Styles
══════════════════════════════════════════════════════════════════════ -->
<style scoped>
/* ── Tokens ────────────────────────────────────────────────────────────── */
/*
  Palette:
    --bg:         #f8fafc   page background
    --surface:    #ffffff   card surface
    --border:     #e2e8f0   subtle dividers
    --primary:    #1e40af   blue (header orb, prices total, checkout)
    --primary-lt: #eff6ff   tinted blue
    --accent:     #0f766e   teal (article price)
    --danger:     #dc2626   red (remove button)
    --green:      #15803d   checkout button
    --text-1:     #0f172a   headings
    --text-2:     #334155   body
    --text-3:     #64748b   secondary / labels
    --text-4:     #94a3b8   tertiary / dates
*/

/* ── Reset / Base ──────────────────────────────────────────────────────── */
:global(*, *::before, *::after) { box-sizing: border-box; margin: 0; padding: 0; }

:global(body) {
    background: #f8fafc;
    color: #0f172a;
    font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
}

/* ── Page wrapper ──────────────────────────────────────────────────────── */
.page {
    max-width: 1280px;
    margin: 0 auto;
    padding: 24px 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

/* ── Card ──────────────────────────────────────────────────────────────── */
.card {
    background: #ffffff;
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 20px;
    box-shadow: 0 1px 8px rgba(15, 23, 42, 0.06), 0 4px 20px rgba(15, 23, 42, 0.04);
}

/* ── HERO ──────────────────────────────────────────────────────────────── */
.hero {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    padding: 24px 28px;
}

.hero-text { flex: 1; min-width: 0; }

.eyebrow {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #64748b;
    margin-bottom: 6px;
}

h1 {
    font-size: clamp(24px, 3.5vw, 36px);
    font-weight: 800;
    line-height: 1.1;
    color: #0f172a;
    margin-bottom: 8px;
}

.subtitle {
    font-size: 14px;
    color: #475569;
    line-height: 1.6;
    max-width: 52ch;
}

/* Hero cart summary */
.hero-cart {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    background: linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%);
    border: 1px solid rgba(30, 64, 175, 0.12);
    border-radius: 16px;
    flex-shrink: 0;
    min-width: 200px;
}

.hero-orb {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    flex-shrink: 0;
    box-shadow: 0 6px 18px rgba(29, 78, 216, 0.32);
}

.hero-orb-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    min-width: 20px;
    height: 20px;
    padding: 0 4px;
    border-radius: 999px;
    background: #ef4444;
    color: #fff;
    font-size: 10px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #f8fafc;
    line-height: 1;
}

.hero-cart-label {
    font-size: 11px;
    color: #64748b;
    margin-bottom: 3px;
    font-weight: 600;
}

.hero-cart-price {
    font-size: 18px;
    font-weight: 800;
    color: #1e3a8a;
}

/* ── TOOLBAR ───────────────────────────────────────────────────────────── */
.toolbar {
    display: flex;
    align-items: flex-end;
    gap: 20px;
    padding: 18px 22px;
}

.search-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-width: 0;
}

.search-label {
    font-size: 12px;
    font-weight: 700;
    color: #334155;
    letter-spacing: 0.02em;
}

.search-field {
    position: relative;
    display: flex;
    align-items: center;
}

.search-icon {
    position: absolute;
    left: 14px;
    color: #94a3b8;
    pointer-events: none;
    flex-shrink: 0;
}

.search-input {
    width: 100%;
    padding: 11px 16px 11px 40px;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    background: #f8fafc;
    font-size: 14px;
    font-family: inherit;
    color: #0f172a;
    outline: none;
    transition: border-color 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
}

.search-input::placeholder { color: #94a3b8; }

.search-input:focus {
    border-color: #1d4ed8;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.1);
}

.toolbar-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    white-space: nowrap;
    padding-bottom: 2px;
}

.meta-count {
    font-size: 13px;
    color: #64748b;
    font-weight: 500;
}

.meta-chip {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 999px;
    background: #f1f5f9;
    color: #64748b;
    border: 1px solid #e2e8f0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.meta-chip--on {
    background: #eff6ff;
    color: #1d4ed8;
    border-color: rgba(29, 78, 216, 0.2);
}

/* ── Hint & Status ─────────────────────────────────────────────────────── */
.hint-bar {
    padding: 9px 16px;
    background: #fffbeb;
    border: 1px solid #fcd34d;
    border-radius: 10px;
    font-size: 13px;
    color: #92400e;
}

.state-msg {
    padding: 9px 16px;
    border-radius: 10px;
    font-size: 13px;
}

.state-msg--info  { background: #eff6ff; color: #1d4ed8; border: 1px solid rgba(29,78,216,0.15); }
.state-msg--error { background: #fef2f2; color: #dc2626; border: 1px solid rgba(220,38,38,0.2); }

/* ── MAIN LAYOUT ───────────────────────────────────────────────────────── */
.layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 340px;
    gap: 16px;
    align-items: start;
}

/* ── Panel shared ──────────────────────────────────────────────────────── */
.panel { padding: 20px 22px; }

.panel-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 18px;
}

.panel-head h2 {
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
}

.count-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 28px;
    padding: 0 9px;
    border-radius: 999px;
    background: #eff6ff;
    color: #1d4ed8;
    font-size: 12px;
    font-weight: 800;
}

/* ── Article Grid ──────────────────────────────────────────────────────── */
.article-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 14px;
}

.article-card {
    display: flex;
    flex-direction: column;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #fff;
    overflow: hidden;
    transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.article-card:hover {
    transform: translateY(-3px);
    border-color: #bfdbfe;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.1);
}

/* Artikel-Bild */
.article-img {
    width: 100%;
    aspect-ratio: 16 / 9;
    background: #f1f5f9;
    overflow: hidden;
    flex-shrink: 0;
}

.article-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.img-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #94a3b8;
}

/* Artikel-Body */
.article-body {
    padding: 14px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
}

.article-name {
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.3;
}

.article-price {
    font-size: 18px;
    font-weight: 800;
    color: #0f766e;
}

.article-desc {
    font-size: 13px;
    color: #475569;
    line-height: 1.55;
    flex: 1;
}

.article-date {
    font-size: 11px;
    color: #94a3b8;
}

/* Empty state */
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 48px 0;
    color: #94a3b8;
    text-align: center;
}

.empty-state p { font-size: 14px; }

/* ── Buttons ───────────────────────────────────────────────────────────── */
.btn {
    border: none;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 700;
    font-family: inherit;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.btn:active { transform: scale(0.97) !important; }

/* In den Warenkorb */
.btn--add {
    padding: 10px 14px;
    background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%);
    color: #fff;
    font-size: 13px;
    margin-top: auto;
    width: 100%;
    text-align: center;
}

.btn--add:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(29, 78, 216, 0.35);
}

/* Entfernen */
.btn--remove {
    padding: 7px 11px;
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: #fff;
    font-size: 12px;
    flex-shrink: 0;
}

.btn--remove:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 14px rgba(220, 38, 38, 0.32);
}

/* Zur Kasse */
.btn--checkout {
    width: 100%;
    padding: 13px;
    background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
    color: #fff;
    font-size: 14px;
    margin-top: 14px;
    text-align: center;
}

.btn--checkout:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 20px rgba(22, 163, 74, 0.32);
}

/* ── CART SIDEBAR ──────────────────────────────────────────────────────── */
.cart-aside {
    position: sticky;
    top: 20px;
}

.cart-panel {
    display: flex;
    flex-direction: column;
}

.cart-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 24px 0 20px;
    color: #94a3b8;
    text-align: center;
}

.cart-empty p { font-size: 13px; margin: 0; }

/* Cart list */
.cart-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 4px;
}

.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background: #f8fafc;
}

.cart-item-info { min-width: 0; flex: 1; }

.cart-item-name {
    display: block;
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.35;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.cart-item-price {
    display: block;
    font-size: 12px;
    color: #64748b;
    margin-top: 2px;
}

/* Cart total */
.cart-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 14px;
    margin-top: 14px;
    border-top: 1px solid #e2e8f0;
    font-size: 16px;
    color: #0f172a;
}

.cart-total strong {
    font-weight: 800;
    color: #1e3a8a;
}

/* ── Cart Transition ───────────────────────────────────────────────────── */
.cart-fade-enter-active,
.cart-fade-leave-active {
    transition: opacity 0.22s ease, transform 0.22s ease;
}

.cart-fade-enter-from,
.cart-fade-leave-to {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
}

/* ═══════════════════════════════════════════════════════════════════════
   RESPONSIVE
═══════════════════════════════════════════════════════════════════════ */

/* ── Tablet  (≤ 1024px) ─────────────────────────────────────────────── */
@media (max-width: 1024px) {
    .hero {
        flex-direction: column;
        align-items: stretch;
    }

    .hero-cart {
        min-width: 0;
        width: 100%;
    }

    .toolbar {
        flex-direction: column;
        align-items: stretch;
    }

    .toolbar-meta {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        white-space: normal;
    }

    .layout {
        grid-template-columns: 1fr;
    }

    .cart-aside {
        position: static;
    }
}

/* ── Mobile  (≤ 680px) ──────────────────────────────────────────────── */
@media (max-width: 680px) {
    .page {
        padding: 14px 12px;
        gap: 12px;
    }

    .hero,
    .toolbar,
    .panel {
        padding: 14px 16px;
        border-radius: 16px;
    }

    .article-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 10px;
    }

    .article-name  { font-size: 13px; }
    .article-price { font-size: 15px; }
    .article-desc  { display: none; } /* Mehr Platz auf kleinen Screens */

    .cart-item {
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
    }

    .btn--remove {
        width: 100%;
        text-align: center;
    }

    /* Warenkorb als fixiertes Bottom-Sheet auf Mobile */
    .cart-aside {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 50;
        padding: 10px 12px 12px;
        background: rgba(248, 250, 252, 0.97);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border-top: 1px solid rgba(148, 163, 184, 0.25);
        box-shadow: 0 -8px 28px rgba(15, 23, 42, 0.1);
    }

    .cart-panel {
        border-radius: 18px 18px 0 0;
        max-height: 60vh;
        overflow-y: auto;
    }

    /* Platz für das fixierte Bottom-Sheet */
    :global(body) {
        padding-bottom: 200px;
    }
}

/* ── Kleines Mobile  (≤ 400px) ──────────────────────────────────────── */
@media (max-width: 400px) {
    h1 { font-size: 22px; }

    .article-grid {
        grid-template-columns: 1fr;
    }
}
</style>
