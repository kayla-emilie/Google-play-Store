// App detail page JavaScript
let currentApp = null;

// Initialize the app detail page
document.addEventListener('DOMContentLoaded', function() {
    loadAppDetail();
    setupSearch();
    loadSimilarApps();
});

// Load app details from localStorage
function loadAppDetail() {
    const appData = localStorage.getItem('selectedApp');
    
    if (appData) {
        currentApp = JSON.parse(appData);
        displayAppDetails(currentApp);
    } else {
        // If no app data, redirect to home
        window.location.href = 'index.html';
    }
}

// Display app details on the page
function displayAppDetails(app) {
    // Update app icon
    document.getElementById('appIconLarge').innerHTML = app.icon;
    
    // Update app title and developer
    document.getElementById('appTitle').textContent = app.name;
    document.getElementById('appDeveloper').textContent = app.developer;
    document.getElementById('appCategory').textContent = app.category;
    
    // Update rating
    document.getElementById('ratingNumber').textContent = app.rating;
    document.getElementById('ratingCount').textContent = `(${app.reviews.toLocaleString()})`;
    document.getElementById('ratingBig').textContent = app.rating;
    document.getElementById('ratingCountLarge').textContent = `${app.reviews.toLocaleString()} reviews`;
    
    // Update description
    document.getElementById('appDescription').textContent = app.description;
    
    // Update app information
    document.getElementById('appSize').textContent = app.size;
    document.getElementById('appDownloads').textContent = app.downloads;
    document.getElementById('appPrice').textContent = app.price;
    document.getElementById('appCategoryInfo').textContent = app.category;
    
    // Update install button
    const installBtn = document.getElementById('installBtnText');
    if (app.isPaid) {
        installBtn.textContent = 'Buy Now';
        document.getElementById('installBtn').classList.add('paid-app');
    } else {
        installBtn.textContent = 'Install';
        document.getElementById('installBtn').classList.remove('paid-app');
    }
    
    // Load screenshots
    loadScreenshots(app.images);
}

// Load app screenshots
function loadScreenshots(images) {
    const container = document.getElementById('screenshotsContainer');
    container.innerHTML = '';
    
    if (images && images.length > 0) {
        images.forEach((image, index) => {
            const screenshot = document.createElement('div');
            screenshot.className = 'screenshot';
            screenshot.innerHTML = `
                <div class="screenshot-placeholder">
                    <i class="material-icons">screenshot</i>
                    <span>Screenshot ${index + 1}</span>
                </div>
            `;
            container.appendChild(screenshot);
        });
    } else {
        // Add placeholder screenshots
        for (let i = 0; i < 3; i++) {
            const screenshot = document.createElement('div');
            screenshot.className = 'screenshot';
            screenshot.innerHTML = `
                <div class="screenshot-placeholder">
                    <i class="material-icons">screenshot</i>
                    <span>Screenshot ${i + 1}</span>
                </div>
            `;
            container.appendChild(screenshot);
        }
    }
}

// Handle install button click
function handleInstall() {
    if (currentApp.isPaid) {
        // Redirect to WhatsApp for paid apps
        redirectToWhatsApp(currentApp);
    } else {
        // Simulate free app installation
        simulateInstallation();
    }
}

// Simulate app installation
function simulateInstallation() {
    const installBtn = document.getElementById('installBtn');
    const installBtnText = document.getElementById('installBtnText');
    
    // Change button state
    installBtn.disabled = true;
    installBtnText.textContent = 'Installing...';
    
    // Simulate installation progress
    setTimeout(() => {
        installBtnText.textContent = 'Installed';
        installBtn.classList.add('installed');
        
        // Show success message
        showNotification(`${currentApp.name} has been installed successfully!`);
        
        // Reset button after delay
        setTimeout(() => {
            installBtn.disabled = false;
            installBtnText.textContent = 'Open';
            installBtn.onclick = openApp;
        }, 2000);
    }, 2000);
}

// Open installed app
function openApp() {
    showNotification(`Opening ${currentApp.name}...`);
}

// WhatsApp redirect for paid apps
function redirectToWhatsApp(app) {
    if (app.isPaid && app.whatsappNumber) {
        const message = encodeURIComponent(`I want to buy the ${app.name}`);
        const whatsappUrl = `https://wa.me/${app.whatsappNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = e.target.value;
            if (query) {
                // Redirect to home with search query
                localStorage.setItem('searchQuery', query);
                window.location.href = 'index.html';
            }
        }
    });
}

// Load similar apps
function loadSimilarApps() {
    const similarAppsGrid = document.getElementById('similarAppsGrid');
    
    // Get similar apps from the main apps array (exclude current app)
    const apps = JSON.parse(localStorage.getItem('appsData')) || [];
    const similarApps = apps.filter(app => app.id !== currentApp.id && app.category === currentApp.category);
    
    // If no similar apps in same category, show random apps
    const appsToShow = similarApps.length > 0 ? similarApps.slice(0, 3) : apps.slice(0, 3);
    
    appsToShow.forEach(app => {
        const appCard = createSimilarAppCard(app);
        similarAppsGrid.appendChild(appCard);
    });
}

// Create similar app card
function createSimilarAppCard(app) {
    const card = document.createElement('div');
    card.className = 'similar-app-card';
    card.onclick = () => openSimilarApp(app.id);
    
    card.innerHTML = `
        <div class="similar-app-icon">${app.icon}</div>
        <div class="similar-app-info">
            <div class="similar-app-name">${app.name}</div>
            <div class="similar-app-developer">${app.developer}</div>
            <div class="similar-app-rating">
                <span class="rating-stars">★</span>
                <span>${app.rating}</span>
                <span>(${app.reviews.toLocaleString()})</span>
            </div>
            <div class="similar-app-price">${app.price}</div>
        </div>
    `;
    
    return card;
}

// Open similar app
function openSimilarApp(appId) {
    // Get app data from storage
    const apps = JSON.parse(localStorage.getItem('appsData')) || [];
    const app = apps.find(a => a.id === appId);
    
    if (app) {
        localStorage.setItem('selectedApp', JSON.stringify(app));
        location.reload(); // Reload page with new app data
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for app detail page specific styles
const appDetailStyles = `
    .app-detail-main {
        background-color: #f8f9fa;
        padding: 24px 0;
    }

    .app-detail-container {
        max-width: 900px;
        margin: 0 auto;
    }

    .app-header-section {
        background: white;
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .app-header-content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 24px;
    }

    .app-main-info {
        display: flex;
        gap: 24px;
        flex: 1;
    }

    .app-icon-large {
        width: 120px;
        height: 120px;
        border-radius: 24px;
        background-color: #f8f9fa;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 64px;
        color: #5f6368;
        flex-shrink: 0;
    }

    .app-details {
        flex: 1;
    }

    .app-title {
        font-size: 24px;
        font-weight: 500;
        margin-bottom: 8px;
        color: #202124;
    }

    .app-meta {
        display: flex;
        gap: 16px;
        margin-bottom: 12px;
    }

    .app-developer {
        color: #5f6368;
        font-size: 14px;
    }

    .app-category {
        background-color: #e8f0fe;
        color: #1967d2;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 500;
    }

    .app-rating-large {
        margin-top: 8px;
    }

    .rating-display {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .rating-number {
        font-size: 18px;
        font-weight: 500;
        color: #202124;
    }

    .rating-count {
        color: #5f6368;
        font-size: 14px;
    }

    .app-actions {
        display: flex;
        gap: 12px;
        align-items: center;
    }

    .install-btn {
        background-color: #01875f;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 12px 24px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: background-color 0.2s;
    }

    .install-btn:hover {
        background-color: #01664c;
    }

    .install-btn:disabled {
        background-color: #dadce0;
        cursor: not-allowed;
    }

    .install-btn.paid-app {
        background-color: #1967d2;
    }

    .install-btn.paid-app:hover {
        background-color: #1557b0;
    }

    .install-btn.installed {
        background-color: #5f6368;
    }

    .share-btn,
    .favorite-btn {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 1px solid #dadce0;
        background: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }

    .share-btn:hover,
    .favorite-btn:hover {
        background-color: #f8f9fa;
    }

    .app-screenshots {
        background: white;
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .screenshots-container {
        display: flex;
        gap: 16px;
        overflow-x: auto;
        padding: 8px 0;
    }

    .screenshot {
        min-width: 200px;
        height: 350px;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid #dadce0;
    }

    .screenshot-placeholder {
        width: 100%;
        height: 100%;
        background-color: #f8f9fa;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #5f6368;
    }

    .screenshot-placeholder .material-icons {
        font-size: 48px;
        margin-bottom: 8px;
    }

    .app-description-section,
    .app-info-section,
    .reviews-section,
    .similar-apps-section {
        background: white;
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .app-description-section h3,
    .app-info-section h3,
    .reviews-section h3,
    .similar-apps-section h3 {
        font-size: 20px;
        font-weight: 500;
        margin-bottom: 16px;
        color: #202124;
    }

    .app-description {
        color: #5f6368;
        line-height: 1.6;
        font-size: 14px;
    }

    .info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
    }

    .info-item {
        display: flex;
        justify-content: space-between;
        padding: 12px 0;
        border-bottom: 1px solid #f1f3f4;
    }

    .info-label {
        color: #5f6368;
        font-size: 14px;
    }

    .info-value {
        color: #202124;
        font-weight: 500;
        font-size: 14px;
    }

    .reviews-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
    }

    .write-review-btn {
        background-color: #1967d2;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 8px 16px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
    }

    .reviews-summary {
        display: flex;
        gap: 32px;
        margin-bottom: 32px;
    }

    .rating-overview {
        text-align: center;
        min-width: 120px;
    }

    .rating-big {
        font-size: 48px;
        font-weight: 500;
        color: #202124;
        line-height: 1;
    }

    .rating-stars-large {
        font-size: 20px;
        color: #fbbc04;
        margin: 8px 0;
    }

    .rating-count-large {
        color: #5f6368;
        font-size: 14px;
    }

    .rating-bars {
        flex: 1;
    }

    .rating-bar-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 8px;
    }

    .rating-label {
        width: 20px;
        text-align: center;
        font-size: 14px;
        color: #5f6368;
    }

    .bar-container {
        flex: 1;
        height: 8px;
        background-color: #f1f3f4;
        border-radius: 4px;
        overflow: hidden;
    }

    .bar-fill {
        height: 100%;
        background-color: #fbbc04;
        transition: width 0.3s ease;
    }

    .review-item {
        padding: 16px 0;
        border-bottom: 1px solid #f1f3f4;
    }

    .review-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
    }

    .reviewer-info {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .reviewer-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: #e8f0fe;
        color: #1967d2;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 500;
    }

    .reviewer-name {
        font-weight: 500;
        font-size: 14px;
        color: #202124;
    }

    .review-date {
        font-size: 12px;
        color: #5f6368;
    }

    .review-rating {
        font-size: 14px;
        color: #fbbc04;
    }

    .review-content {
        color: #5f6368;
        font-size: 14px;
        line-height: 1.5;
    }

    .similar-apps-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 16px;
    }

    .similar-app-card {
        display: flex;
        gap: 12px;
        padding: 12px;
        border: 1px solid #dadce0;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s;
    }

    .similar-app-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .similar-app-icon {
        width: 60px;
        height: 60px;
        border-radius: 12px;
        background-color: #f8f9fa;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        color: #5f6368;
        flex-shrink: 0;
    }

    .similar-app-info {
        flex: 1;
    }

    .similar-app-name {
        font-weight: 500;
        font-size: 14px;
        margin-bottom: 4px;
        color: #202124;
    }

    .similar-app-developer {
        font-size: 12px;
        color: #5f6368;
        margin-bottom: 4px;
    }

    .similar-app-rating {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: #5f6368;
        margin-bottom: 4px;
    }

    .similar-app-price {
        font-size: 12px;
        font-weight: 500;
        color: #1967d2;
    }

    .notification {
        position: fixed;
        bottom: 24px;
        right: 24px;
        background-color: #323232;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
    }

    .notification.show {
        transform: translateY(0);
        opacity: 1;
    }

    @media (max-width: 768px) {
        .app-header-content {
            flex-direction: column;
            gap: 16px;
        }

        .app-main-info {
            flex-direction: column;
            gap: 16px;
        }

        .app-icon-large {
            width: 80px;
            height: 80px;
            font-size: 40px;
        }

        .app-actions {
            width: 100%;
            justify-content: center;
        }

        .reviews-summary {
            flex-direction: column;
            gap: 16px;
        }

        .similar-apps-grid {
            grid-template-columns: 1fr;
        }
    }
`;

// Add the styles to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = appDetailStyles;
document.head.appendChild(styleSheet);
