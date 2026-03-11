// js/ui.js

const mainContent = document.getElementById('main-content');

// Helper to activate a screen
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    const activeScreen = document.getElementById(screenId + '-screen');
    if (activeScreen) {
        activeScreen.classList.add('active');
        mainContent.scrollTop = 0;
    }
    // Update Nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.nav === screenId);
    });
}

// Renders the Home Dashboard
function renderHomeScreen() {
    const screen = document.getElementById('home-screen');
    screen.innerHTML = `
        <div class="flex items-center justify-between mb-8">
            <div>
                <h1 class="app-title" style="background: var(--primary-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">ScanForge</h1>
                <p class="caption-text">Hello, Alex! Ready to scan?</p>
            </div>
            <div style="width: 48px; height: 48px; border-radius: 50%; background: #E2E8F0; display: flex; align-items: center; justify-content: center;">
                <i data-lucide="user" style="color: var(--text-secondary)"></i>
            </div>
        </div>

        <button class="btn btn-primary" style="height: 120px; border-radius: var(--radius-lg); margin-bottom: var(--spacing-4);" onclick="navigateTo('scan')">
            <i data-lucide="scan-line" style="width: 32px; height: 32px;"></i>
            <span style="font-size: 20px;">Quick Scan</span>
        </button>

        <h2 class="section-title">Features</h2>
        <div class="card feature-card" onclick="navigateTo('generate', { type: 'qr' })">
            <div class="feature-icon"><i data-lucide="qr-code"></i></div>
            <div>
                <h3 class="weight-semibold">QR Code Generator</h3>
                <p class="caption-text">Create custom QR codes</p>
            </div>
        </div>
        <div class="card feature-card" onclick="navigateTo('generate', { type: 'barcode' })">
            <div class="feature-icon" style="background: linear-gradient(135deg, #10B981 0%, #3B82F6 100%);"><i data-lucide="barcode"></i></div>
            <div>
                <h3 class="weight-semibold">Barcode Generator</h3>
                <p class="caption-text">Generate product barcodes</p>
            </div>
        </div>
        <div class="card feature-card" onclick="navigateTo('history')">
            <div class="feature-icon" style="background: linear-gradient(135deg, #F59E0B 0%, #EF4444 100%);"><i data-lucide="history"></i></div>
            <div>
                <h3 class="weight-semibold">Scan History</h3>
                <p class="caption-text">View your past scans</p>
            </div>
        </div>
        <div class="card feature-card" onclick="navigateTo('library')">
            <div class="feature-icon" style="background: linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%);"><i data-lucide="bookmark"></i></div>
            <div>
                <h3 class="weight-semibold">Saved Codes</h3>
                <p class="caption-text">Access your library</p>
            </div>
        </div>
    `;
    lucide.createIcons();
    showScreen('home');
}

// Renders the Generator Screen (Unified for QR and Barcode)
function renderGenerateScreen(params = {}) {
    const screen = document.getElementById('generate-screen');
    const isBarcode = params.type === 'barcode';
    
    screen.innerHTML = `
        <h1 class="screen-title">${isBarcode ? 'Barcode' : 'QR Code'} Generator</h1>

        <div class="card" style="text-align: center; padding: var(--spacing-4);">
            <div id="preview-area" style="width: 200px; height: 200px; background: #F1F5F9; margin: 0 auto var(--spacing-3); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; border: 2px dashed var(--border-color);">
                <i data-lucide="${isBarcode ? 'barcode' : 'qr-code'}" style="width: 80px; height: 80px; color: var(--text-tertiary);"></i>
            </div>
            <p class="caption-text">Live Preview</p>
        </div>

        <div class="input-group">
            <label class="input-label">Enter ${isBarcode ? 'Product Number' : 'Content (URL/Text)'}</label>
            <input type="text" class="input-field" placeholder="${isBarcode ? 'e.g. 123456789012' : 'https://example.com'}" oninput="updatePreview(this.value, '${params.type}')">
        </div>

        <div class="input-group">
            <label class="input-label">Select Format</label>
            <select class="input-field">
                ${isBarcode ? `
                    <option>EAN-13</option>
                    <option>UPC</option>
                    <option>Code128</option>
                    <option>Code39</option>
                ` : `
                    <option>URL</option>
                    <option>Text</option>
                    <option>WiFi</option>
                    <option>Email</option>
                    <option>Phone</option>
                `}
            </select>
        </div>

        ${!isBarcode ? `
        <div class="flex gap-4 mb-6">
            <div style="flex: 1;">
                <label class="input-label">Color</label>
                <input type="color" class="input-field" style="height: 48px; padding: 4px;" value="#6366F1">
            </div>
            <div style="flex: 1;">
                <label class="input-label">Background</label>
                <input type="color" class="input-field" style="height: 48px; padding: 4px;" value="#FFFFFF">
            </div>
        </div>
        ` : ''}

        <div class="flex gap-2">
            <button class="btn btn-primary" onclick="alert('Generated!')"><i data-lucide="zap"></i> Generate</button>
        </div>

        <div class="flex gap-2 mt-2">
            <button class="btn btn-secondary" style="flex: 1;"><i data-lucide="download"></i></button>
            <button class="btn btn-secondary" style="flex: 1;"><i data-lucide="share-2"></i></button>
            <button class="btn btn-secondary" style="flex: 1;"><i data-lucide="save"></i></button>
        </div>
    `;
    lucide.createIcons();
    showScreen('generate');
}

// Utility for preview update (mock)
function updatePreview(val, type) {
    const preview = document.getElementById('preview-area');
    if (val.length > 0) {
        preview.style.background = '#FFFFFF';
        preview.style.borderStyle = 'solid';
        preview.innerHTML = `<div style="width: 160px; height: 160px; background: ${type === 'barcode' ? 'repeating-linear-gradient(90deg, #000, #000 2px, #fff 2px, #fff 4px)' : 'url(https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(val) + ')'} center center no-repeat; background-size: contain;"></div>`;
    } else {
        preview.style.background = '#F1F5F9';
        preview.style.borderStyle = 'dashed';
        preview.innerHTML = `<i data-lucide="${type === 'barcode' ? 'barcode' : 'qr-code'}" style="width: 80px; height: 80px; color: var(--text-tertiary);"></i>`;
        lucide.createIcons();
    }
}

// Renders the Scanner Screen
function renderScanScreen() {
    const screen = document.getElementById('scan-screen');
    screen.innerHTML = `
        <div class="scanner-container">
            <!-- Mock Camera Preview -->
            <div style="width: 100%; height: 100%; background: url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80') center center; background-size: cover; opacity: 0.6;"></div>

            <div class="scan-frame">
                <div class="scan-line"></div>
                <!-- Corner Indicators -->
                <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 4px solid var(--primary-color); border-left: 4px solid var(--primary-color); border-radius: 4px 0 0 0;"></div>
                <div style="position: absolute; top: -2px; right: -2px; width: 20px; height: 20px; border-top: 4px solid var(--primary-color); border-right: 4px solid var(--primary-color); border-radius: 0 4px 0 0;"></div>
                <div style="position: absolute; bottom: -2px; left: -2px; width: 20px; height: 20px; border-bottom: 4px solid var(--primary-color); border-left: 4px solid var(--primary-color); border-radius: 0 0 0 4px;"></div>
                <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 4px solid var(--primary-color); border-right: 4px solid var(--primary-color); border-radius: 0 0 4px 0;"></div>
            </div>

            <div class="scanner-controls">
                <button class="control-btn" onclick="alert('Flash Toggled')"><i data-lucide="zap"></i></button>
                <button class="control-btn" style="width: 72px; height: 72px; background: var(--primary-gradient);" onclick="showScanResult('https://scanforge.app/demo-result')">
                    <i data-lucide="scan" style="width: 32px; height: 32px;"></i>
                </button>
                <button class="control-btn" onclick="alert('Gallery Opened')"><i data-lucide="image"></i></button>
            </div>

            <button onclick="navigateTo('home')" style="position: absolute; top: var(--spacing-3); left: var(--spacing-3); background: none; border: none; color: white;">
                <i data-lucide="arrow-left"></i>
            </button>
        </div>
    `;
    lucide.createIcons();
    showScreen('scan');
}

// Shows Scan Result Modal
function showScanResult(content) {
    const modal = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');

    modalContent.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <h2 class="section-title" style="margin: 0;">Scan Result</h2>
            <button onclick="closeModal()" style="background: none; border: none; color: var(--text-tertiary);"><i data-lucide="x"></i></button>
        </div>

        <div class="card" style="background: var(--background-color); border: none; margin-bottom: var(--spacing-4);">
            <div class="flex items-center gap-4">
                <div class="feature-icon" style="width: 40px; height: 40px; font-size: 18px;"><i data-lucide="link"></i></div>
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">
                    <p class="body-text" style="margin: 0; color: var(--text-primary); font-weight: 500;">${content}</p>
                    <p class="caption-text">URL / Website</p>
                </div>
            </div>
        </div>

        <div class="flex gap-2">
            <button class="btn btn-primary" onclick="window.open('${content}', '_blank')"><i data-lucide="external-link"></i> Open Link</button>
        </div>

        <div class="flex gap-2 mt-2">
            <button class="btn btn-secondary" style="flex: 1;" onclick="alert('Copied!')"><i data-lucide="copy"></i> Copy</button>
            <button class="btn btn-secondary" style="flex: 1;"><i data-lucide="share-2"></i> Share</button>
            <button class="btn btn-secondary" style="flex: 1;" onclick="alert('Saved to History')"><i data-lucide="history"></i> Save</button>
        </div>
    `;

    modal.style.display = 'flex';
    lucide.createIcons();
}

function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
}

// Renders History Screen
function renderHistoryScreen() {
    const screen = document.getElementById('history-screen');
    const historyItems = [
        { type: 'qr', content: 'https://google.com', date: 'Oct 24, 2023 • 10:30 AM' },
        { type: 'barcode', content: '690123456789', date: 'Oct 23, 2023 • 02:15 PM' },
        { type: 'qr', content: 'WiFi: ScanForge_Guest', date: 'Oct 20, 2023 • 09:00 AM' }
    ];

    screen.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <h1 class="screen-title" style="margin: 0;">History</h1>
            <button class="btn btn-secondary" style="width: auto; padding: 8px 12px;" onclick="alert('History Cleared')"><i data-lucide="trash-2" style="width: 18px;"></i></button>
        </div>

        <div class="input-group">
            <input type="text" class="input-field" placeholder="Search history...">
        </div>

        ${historyItems.map(item => `
            <div class="card flex items-center gap-4" onclick="showScanResult('${item.content}')">
                <div class="feature-icon" style="width: 40px; height: 40px; background: ${item.type === 'qr' ? 'var(--primary-gradient)' : 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)'}">
                    <i data-lucide="${item.type === 'qr' ? 'qr-code' : 'barcode'}" style="width: 18px;"></i>
                </div>
                <div style="flex: 1; overflow: hidden;">
                    <h3 class="weight-semibold" style="font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.content}</h3>
                    <p class="caption-text">${item.date}</p>
                </div>
                <i data-lucide="chevron-right" style="color: var(--text-tertiary);"></i>
            </div>
        `).join('')}
    `;
    lucide.createIcons();
    showScreen('history');
}

// Renders Library Screen
function renderLibraryScreen() {
    const screen = document.getElementById('library-screen');
    const savedItems = [
        { title: 'My Portfolio', date: 'Oct 15, 2023' },
        { title: 'Product 123', date: 'Oct 12, 2023' },
        { title: 'Home WiFi', date: 'Oct 10, 2023' },
        { title: 'Contact Card', date: 'Oct 08, 2023' }
    ];

    screen.innerHTML = `
        <h1 class="screen-title">Saved Library</h1>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-2);">
            ${savedItems.map(item => `
                <div class="card" style="padding: var(--spacing-2);">
                    <div style="width: 100%; aspect-ratio: 1; background: #F1F5F9; border-radius: var(--radius-md); margin-bottom: 8px; display: flex; align-items: center; justify-content: center;">
                        <i data-lucide="qr-code" style="width: 48px; color: var(--text-tertiary);"></i>
                    </div>
                    <h3 class="weight-semibold" style="font-size: 14px;">${item.title}</h3>
                    <p class="caption-text">${item.date}</p>
                    <div class="flex gap-2 mt-2">
                        <i data-lucide="download" style="width: 16px; color: var(--primary-color);"></i>
                        <i data-lucide="share-2" style="width: 16px; color: var(--text-secondary);"></i>
                        <i data-lucide="trash" style="width: 16px; color: var(--warning); margin-left: auto;"></i>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    lucide.createIcons();
    showScreen('library');
}

// Renders Settings Screen
function renderSettingsScreen() {
    const screen = document.getElementById('settings-screen');
    const isDarkMode = document.body.getAttribute('data-theme') === 'dark';

    screen.innerHTML = `
        <h1 class="screen-title">Settings</h1>

        <div class="card">
            <h3 class="section-title" style="margin-top: 0;">App Preferences</h3>
            <div class="flex items-center justify-between py-4" style="border-bottom: 1px solid var(--border-color); padding: 12px 0;">
                <div>
                    <p class="weight-medium">Dark Mode</p>
                    <p class="caption-text">Switch to dark interface</p>
                </div>
                <label class="toggle">
                    <input type="checkbox" id="dark-mode-toggle" ${isDarkMode ? 'checked' : ''}>
                    <span class="slider"></span>
                </label>
            </div>
            <div class="flex items-center justify-between py-4" style="border-bottom: 1px solid var(--border-color); padding: 12px 0;">
                <div>
                    <p class="weight-medium">Scanner Sound</p>
                    <p class="caption-text">Play sound after scan</p>
                </div>
                <label class="toggle">
                    <input type="checkbox" checked>
                    <span class="slider"></span>
                </label>
            </div>
            <div class="flex items-center justify-between py-4" style="padding: 12px 0;">
                <div>
                    <p class="weight-medium">Auto-open Links</p>
                    <p class="caption-text">Open URL in browser automatically</p>
                </div>
                <label class="toggle">
                    <input type="checkbox">
                    <span class="slider"></span>
                </label>
            </div>
        </div>

        <div class="card">
            <h3 class="section-title" style="margin-top: 0;">Support</h3>
            <div class="flex items-center justify-between py-4" style="border-bottom: 1px solid var(--border-color); padding: 12px 0;">
                <p class="weight-medium">Clear All History</p>
                <i data-lucide="chevron-right" style="color: var(--text-tertiary);"></i>
            </div>
            <div class="flex items-center justify-between py-4" style="padding: 12px 0;">
                <p class="weight-medium">Privacy Policy</p>
                <i data-lucide="chevron-right" style="color: var(--text-tertiary);"></i>
            </div>
        </div>

        <div style="text-align: center; margin-top: var(--spacing-4);">
            <p class="caption-text">ScanForge v1.0.0</p>
            <p class="caption-text">Made with ❤️ for efficiency</p>
        </div>
    `;
    lucide.createIcons();
    showScreen('settings');
}
