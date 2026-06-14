// ============================================
// Navigation Menu Module
// ============================================

export const Navigation = {
    menuStructure: [
        {
            label: 'Home',
            url: '/',
            submenu: null
        },
        {
            label: 'Kategorien',
            url: '/Kategorien',
            submenu: null
        },
        {
            label: 'Verkaufen',
            url: '/newarticle',
            submenu: null
        },
        {
            label: 'Unternehmen',
            url: '/Unternehmen',
            submenu: [
                {
                    label: 'Philosophie',
                    url: '/Unternehmen/Philosophie'
                },
                {
                    label: 'Karriere',
                    url: '/Unternehmen/Karriere'
                }
            ]
        }
    ],

    createMenu(menuItems) {
        const ul = document.createElement('ul');
        ul.className = 'nav-menu';

        menuItems.forEach(item => {
            const li = document.createElement('li');
            const a = document.createElement('a');

            a.href = item.url;
            a.textContent = item.label;

            li.appendChild(a);

            if (item.submenu) {
                const submenu = this.createMenu(item.submenu);
                submenu.className = 'nav-submenu';
                li.appendChild(submenu);
            }

            ul.appendChild(li);
        });

        return ul;
    },

    initialize() {
        const navContainer = document.getElementById('nav-container');
        if (navContainer) {
            const menu = this.createMenu(this.menuStructure);
            navContainer.appendChild(menu);
        }
    }
};

