<template>
    <nav class="app-nav" :class="{ 'app-nav--open': mobileOpen }" role="navigation" aria-label="Hauptnavigation">

        <!-- ── Brand + Mobile Toggle ── -->
        <div class="nav-bar">
            <a href="/" class="nav-brand" aria-label="Abalo Shop – Startseite">
                <!-- Shopping bag icon -->
                <svg class="brand-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                     aria-hidden="true">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <span class="brand-name">Abalo</span>
            </a>

            <button
                class="mobile-toggle"
                :aria-expanded="mobileOpen.toString()"
                aria-controls="nav-menu-list"
                aria-label="Menü öffnen / schließen"
                @click="mobileOpen = !mobileOpen"
            >
                <!-- Hamburger / X icon -->
                <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
                    <line x1="3" y1="6"  x2="21" y2="6"/>
                    <line x1="3" y1="12" x2="21" y2="12"/>
                    <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
                <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
                    <line x1="18" y1="6"  x2="6"  y2="18"/>
                    <line x1="6"  y1="6"  x2="18" y2="18"/>
                </svg>
            </button>
        </div>

        <!-- ── Menu List ── -->
        <ul id="nav-menu-list" class="nav-menu" role="list">
            <li
                v-for="item in menuStructure"
                :key="item.url"
                class="nav-item"
                :class="{ 'nav-item--has-sub': item.submenu }"
                @mouseenter="item.submenu && openSubmenu(item.url)"
                @mouseleave="item.submenu && closeSubmenu()"
            >
                <!-- Top-level link -->
                <a
                    :href="item.url"
                    class="nav-link"
                    :class="{ 'nav-link--active': isActive(item.url) }"
                    @click="item.submenu ? toggleSubmenu($event, item.url) : closeMobile()"
                >
                    {{ item.label }}
                    <!-- Chevron for items with submenu -->
                    <svg v-if="item.submenu" class="nav-chevron"
                         :class="{ 'nav-chevron--open': openMenu === item.url }"
                         width="14" height="14" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                         stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"/>
                    </svg>
                </a>

                <!-- Submenu -->
                <Transition name="submenu-fade">
                    <ul
                        v-if="item.submenu && openMenu === item.url"
                        class="nav-submenu"
                        role="list"
                    >
                        <li v-for="sub in item.submenu" :key="sub.url" class="submenu-item">
                            <a
                                :href="sub.url"
                                class="submenu-link"
                                :class="{ 'submenu-link--active': isActive(sub.url) }"
                                @click="closeMobile"
                            >
                                {{ sub.label }}
                            </a>
                        </li>
                    </ul>
                </Transition>
            </li>
        </ul>

        <!-- Mobile Backdrop -->
        <Transition name="backdrop-fade">
            <div
                v-if="mobileOpen"
                class="nav-backdrop"
                aria-hidden="true"
                @click="mobileOpen = false"
            />
        </Transition>
    </nav>
</template>

<script setup>
import { ref } from 'vue';

// ── Menu-Daten (aus Navigation-Modul übernommen) ──────────────────────────
const menuStructure = [
    { label: 'Home',        url: '/',          submenu: null },
    { label: 'Kategorien',  url: '/Kategorien', submenu: null },
    { label: 'Verkaufen',   url: '/newarticle', submenu: null },
    {
        label: 'Unternehmen',
        url: '/Unternehmen',
        submenu: [
            { label: 'Philosophie', url: '/Unternehmen/Philosophie' },
            { label: 'Karriere',    url: '/Unternehmen/Karriere'    },
        ],
    },
];

// ── State ─────────────────────────────────────────────────────────────────
const mobileOpen = ref(false);
const openMenu   = ref(null);

// ── Helpers ───────────────────────────────────────────────────────────────
/** Prüft ob ein Link der aktiven Route entspricht */
function isActive(url) {
    // In einer echten Vue-Router-App: return route.path === url || route.path.startsWith(url + '/')
    if (typeof window !== 'undefined') {
        return window.location.pathname === url
            || (url !== '/' && window.location.pathname.startsWith(url + '/'));
    }
    return false;
}

function openSubmenu(url)  { openMenu.value = url; }
function closeSubmenu()    { openMenu.value = null; }
function closeMobile()     { mobileOpen.value = false; openMenu.value = null; }

/** Auf Mobile: Submenu per Klick toggeln (kein hover) */
function toggleSubmenu(event, url) {
    event.preventDefault();
    openMenu.value = openMenu.value === url ? null : url;
}
</script>

<style scoped>
/* ── Tokens ─────────────────────────────────────────────────────────────── */
/*
  --nav-h        : 60px    Navbar-Höhe
  --nav-bg       : #ffffff
  --nav-border   : rgba(148,163,184,0.18)
  --primary      : #1e40af
  --primary-lt   : #eff6ff
  --text-1       : #0f172a
  --text-3       : #64748b
*/

/* ── Wrapper ─────────────────────────────────────────────────────────────── */
.app-nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(255, 255, 255, 0.97);
    border-bottom: 1px solid rgba(148, 163, 184, 0.18);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 1px 12px rgba(15, 23, 42, 0.06);
}

/* ── Inner bar ───────────────────────────────────────────────────────────── */
.nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 20px;
    height: 60px;
}

/* ── Brand ───────────────────────────────────────────────────────────────── */
.nav-brand {
    display: flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    color: #0f172a;
    font-weight: 800;
    font-size: 17px;
    letter-spacing: -0.02em;
    flex-shrink: 0;
}

.brand-icon {
    color: #1d4ed8;
}

.brand-name {
    /* hide on very small screens if needed */
}

/* ── Desktop menu ────────────────────────────────────────────────────────── */
.nav-menu {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0;
    padding: 0;

    /* Desktop: horizontal in the bar */
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 20px;
    /* we override position in the bar layout below */
}

/* Override: on desktop the ul sits beside the brand */
@media (min-width: 769px) {
    .nav-bar {
        /* On desktop the nav-menu is part of the bar row */
    }

    .app-nav {
        /* Full-width sticky bar */
    }

    /* Recompose: brand left, menu right inside one flex row */
    .app-nav .nav-bar {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
    }

    .app-nav .nav-menu {
        /* Reset the standalone positioning */
        position: static;
        display: flex;
        flex-direction: row;
        justify-content: center;
        border: none;
        box-shadow: none;
        padding: 0;
        background: transparent;
        max-width: none;
        margin: 0;
        gap: 2px;
    }

    .mobile-toggle {
        display: none;
    }
}

/* ── Nav item ────────────────────────────────────────────────────────────── */
.nav-item {
    position: relative;
}

/* ── Nav link ────────────────────────────────────────────────────────────── */
.nav-link {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 7px 13px;
    border-radius: 10px;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    color: #334155;
    white-space: nowrap;
    transition: background 0.15s ease, color 0.15s ease;
}

.nav-link:hover {
    background: #f1f5f9;
    color: #0f172a;
}

.nav-link--active {
    background: #eff6ff;
    color: #1d4ed8;
}

/* Chevron */
.nav-chevron {
    transition: transform 0.2s ease;
    flex-shrink: 0;
    opacity: 0.5;
}

.nav-chevron--open {
    transform: rotate(180deg);
    opacity: 1;
}

/* ── Submenu ─────────────────────────────────────────────────────────────── */
.nav-submenu {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    min-width: 190px;
    list-style: none;
    padding: 6px;
    margin: 0;
    background: #fff;
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 14px;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(15, 23, 42, 0.06);
    z-index: 200;
}

.submenu-item + .submenu-item {
    margin-top: 2px;
}

.submenu-link {
    display: block;
    padding: 8px 12px;
    border-radius: 9px;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    color: #334155;
    transition: background 0.14s ease, color 0.14s ease;
}

.submenu-link:hover {
    background: #f1f5f9;
    color: #0f172a;
}

.submenu-link--active {
    background: #eff6ff;
    color: #1d4ed8;
}

/* ── Submenu transition ──────────────────────────────────────────────────── */
.submenu-fade-enter-active,
.submenu-fade-leave-active {
    transition: opacity 0.18s ease, transform 0.18s ease;
}

.submenu-fade-enter-from,
.submenu-fade-leave-to {
    opacity: 0;
    transform: translateY(-6px) scale(0.98);
}

/* ── Mobile toggle button ────────────────────────────────────────────────── */
.mobile-toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border: none;
    border-radius: 10px;
    background: #f1f5f9;
    color: #334155;
    cursor: pointer;
    transition: background 0.15s ease;
}

.mobile-toggle:hover { background: #e2e8f0; }

/* ── Mobile (≤ 768px) ────────────────────────────────────────────────────── */
@media (max-width: 768px) {
    .mobile-toggle {
        display: flex;
    }

    .nav-menu {
        /* Slide-down panel */
        position: fixed;
        top: 60px;
        left: 0;
        right: 0;
        bottom: 0;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 12px 16px 24px;
        background: #fff;
        border-top: 1px solid rgba(148, 163, 184, 0.18);
        overflow-y: auto;
        z-index: 99;

        /* Hidden by default */
        display: none;
    }

    .app-nav--open .nav-menu {
        display: flex;
    }

    .nav-item { border-bottom: 1px solid #f1f5f9; }
    .nav-item:last-child { border-bottom: none; }

    .nav-link {
        padding: 13px 6px;
        font-size: 15px;
        border-radius: 0;
    }

    .nav-link:hover { background: transparent; color: #1d4ed8; }

    /* Mobile submenu: inline, no absolute */
    .nav-submenu {
        position: static;
        box-shadow: none;
        border: none;
        border-radius: 0;
        background: #f8fafc;
        border-left: 3px solid #e0e7ff;
        margin: 0 0 8px 8px;
        padding: 4px 0;
    }

    .submenu-link {
        font-size: 14px;
        padding: 10px 14px;
        border-radius: 0;
    }

    /* Backdrop not needed on mobile since menu takes full screen */
    .nav-backdrop { display: none; }
}

/* ── Desktop backdrop (for submenu click-outside) ────────────────────────── */
.nav-backdrop {
    display: none; /* only relevant mobile; desktop uses mouseleave */
}

/* ── Backdrop transition ─────────────────────────────────────────────────── */
.backdrop-fade-enter-active,
.backdrop-fade-leave-active {
    transition: opacity 0.2s ease;
}
.backdrop-fade-enter-from,
.backdrop-fade-leave-to {
    opacity: 0;
}
</style>
