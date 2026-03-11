// js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Check initial dark mode setting
    if (localStorage.getItem('scanforge_theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }
    
    // Initial Render
    renderHomeScreen();
    addGlobalEventListeners();
});


// --- Global Event Listeners ---
function addGlobalEventListeners() {
    const mainArea = document.getElementById('main-content');
    const bottomNav = document.getElementById('bottom-nav');
    
    // Bottom navigation
    bottomNav.addEventListener('click', e => {
        const navItem = e.target.closest('.nav-item');
        if (navItem) {
            const navTarget = navItem.dataset.nav;
            if(navTarget) navigateTo(navTarget);
        }
    });

    // Dark Mode Toggle (Delegated)
    mainArea.addEventListener('change', e => {
        if (e.target.id === 'dark-mode-toggle') {
            if (e.target.checked) {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('scanforge_theme', 'dark');
            } else {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('scanforge_theme', 'light');
            }
        }
    });

    // Close Modal on Overlay Click
    document.getElementById('modal-overlay').addEventListener('click', e => {
        if (e.target.id === 'modal-overlay') {
            closeModal();
        }
    });
}


// --- Client-Side Router ---
function navigateTo(page, params = {}) {
    // Clear any open modals
    closeModal();

    switch (page) {
        case 'home': renderHomeScreen(); break;
        case 'generate': renderGenerateScreen(params); break;
        case 'scan': renderScanScreen(); break;
        case 'history': renderHistoryScreen(); break;
        case 'library': renderLibraryScreen(); break;
        case 'settings': renderSettingsScreen(); break;
        default: renderHomeScreen();
    }
}
