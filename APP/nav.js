// ============================================
// APP NAVBAR - shared across pages
// Renders navbar into <div id="appNavbar"></div>
// Auto-detects current page to highlight active link
// ============================================

(function() {
    'use strict';

    const STORAGE_KEY = 'navbarCollapsed';

    // Nav links config: each entry maps to a page
    const NAV_LINKS = [
        { href: 'index.html',     label: 'Início',      icon: '🏠', match: /^index\.html$|^\/$/ },
        { href: 'arbol.html',     label: 'Árbol',       icon: '🌳', match: /^arbol\.html$/ },
        { href: 'cartelera.html', label: 'Cartelera',   icon: '📋', match: /^cartelera\.html$/ },
        { href: 'extension.html', label: 'Extensión',   icon: '📚', match: /^extension\.html$/ },
        { href: 'vacunas.html',   label: 'Vacunas',     icon: '🛡️', match: /^vacunas\.html$/ },
        { href: 'sobre.html',     label: 'Sobre',       icon: 'ℹ️', match: /^sobre\.html$/ }
    ];

    // Detect current page
    function getCurrentPage() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        return path;
    }

    // Render navbar HTML
    function render() {
        const container = document.getElementById('appNavbar');
        if (!container) return;

        const currentPage = getCurrentPage();

        const linksHtml = NAV_LINKS.map(link => {
            const isActive = link.match.test(currentPage);
            const activeClass = isActive ? ' active' : '';
            const ariaCurrent = isActive ? ' aria-current="page"' : '';
            return `<li><a href="${link.href}" class="app-navbar-link${activeClass}"${ariaCurrent}>${link.icon} ${link.label}</a></li>`;
        }).join('\n            ');

        // Start collapsed on mobile if previously collapsed
        const stored = (function() {
            try { return localStorage.getItem(STORAGE_KEY); } catch(e) { return null; }
        })();
        const initiallyOpen = stored === 'true' && window.matchMedia('(max-width: 768px)').matches;
        const openClass = initiallyOpen ? ' open' : '';

        const currentPageFile = getCurrentPage();
        const pageLink = NAV_LINKS.find(link => link.match.test(currentPageFile));
        const pageIcon = pageLink ? pageLink.icon : '';
        const pageTitle = document.body.dataset.pageTitle || '';
        container.innerHTML = `
    <nav class="app-navbar" aria-label="Navegação principal">
        <button class="app-navbar-toggle" id="appNavbarToggle" aria-expanded="false" aria-controls="appNavbarList" title="Menu">☰</button>
        <span class="app-navbar-title" aria-hidden="true">${pageIcon ? pageIcon + ' ' : ''}${pageTitle}</span>
        <ul class="app-navbar-list${openClass}" id="appNavbarList" role="menubar">
            ${linksHtml}
        </ul>
    </nav>`;

        // === Online visitor badge ===
        const WORKER_BASE = 'https://cartelera-proxy.felipestesta.workers.dev';
        const badge = document.createElement('span');
        badge.className = 'navbar-online-badge';
        badge.textContent = '🟢 …';
        badge.title = 'Visitors online / today';
        badge.setAttribute('aria-label', 'Online visitors');
        
        // Insert badge at the end of the navbar (right side)
        // Only show when admin token is present (filtered by x-admin-token header)
        const navEl = container.querySelector('.app-navbar');
        if (navEl) navEl.appendChild(badge);

        // Hide badge initially until we confirm admin token (filtered response)
        if (!adminToken) {
            badge.style.display = 'none';
        }

        // Generate or reuse session ID
        let sessionId;
        try {
            sessionId = localStorage.getItem('visitorSessionId');
            if (!sessionId) {
                sessionId = crypto.randomUUID();
                localStorage.setItem('visitorSessionId', sessionId);
            }
        } catch (e) {
            sessionId = 'fallback-' + Math.random().toString(36).slice(2);
        }

        // Admin token: one-time activation via ?admin=<token> (stored in localStorage,
        // never shipped in the repo). Sends x-admin-token so the Worker excludes this
        // browser from both the daily counter and the live online count (covers
        // dynamic IPs / IPv6 / mobile CGNAT that the IP allowlist cannot).
        let adminToken = null;
        try {
            const params = new URLSearchParams(location.search);
            const fromUrl = params.get('admin');
            if (fromUrl) {
                localStorage.setItem('adminToken', fromUrl);
                params.delete('admin');
                const clean = location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash;
                history.replaceState(null, '', clean);
            }
            adminToken = localStorage.getItem('adminToken');
        } catch (e) { adminToken = null; }

        // Heartbeat + badge update function (single request: the response carries the counts)
        async function updateOnlineStatus() {
            try {
                const headers = { 'Content-Type': 'application/json' };
                if (adminToken) headers['x-admin-token'] = adminToken;
                const res = await fetch(WORKER_BASE + '/heartbeat', {
                    method: 'POST',
                    headers: headers,
                    body: JSON.stringify({ sessionId })
                });
                if (!res.ok) {
                    if (badge.style.display !== 'none') badge.style.display = 'block';
                    badge.textContent = '🟢 …';
                    return;
                }
                const data = await res.json();
                if (adminToken) {
                    badge.style.display = 'block';
                    badge.textContent = '🟢 ' + (data.online || 0) + '/' + (data.visits || 0);
                } else {
                    badge.style.display = 'none';
                }
            } catch (e) {
                if (badge.style.display !== 'none') {
                    badge.style.display = 'block';
                    badge.textContent = '🟢 …';
                }
            }
        }

        // Poll every 60 seconds (Cloudflare free-tier budget), paused while the tab is hidden
        let heartbeatTimer = null;
        function startPolling() {
            if (heartbeatTimer === null) heartbeatTimer = setInterval(updateOnlineStatus, 60000);
        }
        function stopPolling() {
            if (heartbeatTimer !== null) {
                clearInterval(heartbeatTimer);
                heartbeatTimer = null;
            }
        }
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopPolling();
            } else {
                updateOnlineStatus(); // immediate beat on return
                startPolling();
            }
        });
        if (!document.hidden) {
            // Initial fetch + heartbeat (after 2s delay to avoid startup race)
            setTimeout(updateOnlineStatus, 2000);
            startPolling();
        }

        // Wire up toggle
        const toggle = document.getElementById('appNavbarToggle');
        const list = document.getElementById('appNavbarList');

        if (toggle && list) {
            // Sync initial state
            if (initiallyOpen) {
                toggle.setAttribute('aria-expanded', 'true');
            }

            toggle.addEventListener('click', () => {
                const isOpen = list.classList.toggle('open');
                toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                try { localStorage.setItem(STORAGE_KEY, isOpen ? 'true' : 'false'); } catch(e) {}
            });

            // Close menu on link click (mobile UX)
            list.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    if (window.matchMedia('(max-width: 768px)').matches) {
                        list.classList.remove('open');
                        toggle.setAttribute('aria-expanded', 'false');
                        try { localStorage.setItem(STORAGE_KEY, 'false'); } catch(e) {}
                    }
                });
            });

            // Close menu on Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && list.classList.contains('open')) {
                    list.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                    try { localStorage.setItem(STORAGE_KEY, 'false'); } catch(e) {}
                }
            });

            // Close menu on click outside (mobile UX)
            document.addEventListener('click', (e) => {
                if (list.classList.contains('open') && !list.contains(e.target) && e.target !== toggle) {
                    list.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                    try { localStorage.setItem(STORAGE_KEY, 'false'); } catch(e) {}
                }
            });
        }
    }

    // Init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
})();