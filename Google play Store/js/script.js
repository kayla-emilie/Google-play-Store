// App data storage
let apps = [
    {
        id: 1,
        name: "Amazon Clone",
        developer: "Your Developer",
        icon: "🛒",
        rating: 4.5,
        reviews: 1234,
        price: "Paid",
        category: "Shopping",
        description: "Complete Amazon e-commerce clone with all features including product listings, shopping cart, and checkout process.",
        images: ["app1.jpg", "app1-2.jpg"],
        size: "15MB",
        downloads: "10,000+",
        isPaid: true,
        whatsappNumber: "529634605"
    },
    {
        id: 2,
        name: "Social Media Pro",
        developer: "Tech Corp",
        icon: "💬",
        rating: 4.2,
        reviews: 8921,
        price: "Free",
        category: "Social",
        description: "Connect with friends and share your life moments with this advanced social media platform.",
        images: ["app2.jpg"],
        size: "25MB",
        downloads: "100,000+",
        isPaid: false
    },
    {
        id: 3,
        name: "Photo Editor Plus",
        developer: "Creative Studio",
        icon: "📷",
        rating: 4.7,
        reviews: 15432,
        price: "Free",
        category: "Photography",
        description: "Professional photo editing tools with filters, effects, and advanced editing capabilities.",
        images: ["app3.jpg"],
        size: "45MB",
        downloads: "500,000+",
        isPaid: false
    },
    {
        id: 4,
        name: "Gaming Hub",
        developer: "Game Masters",
        icon: "🎮",
        rating: 4.3,
        reviews: 6789,
        price: "Free",
        category: "Gaming",
        description: "Access thousands of games in one place with this comprehensive gaming platform.",
        images: ["app4.jpg"],
        size: "35MB",
        downloads: "250,000+",
        isPaid: false
    },
    {
        id: 5,
        name: "Music Stream",
        developer: "Audio Labs",
        icon: "🎵",
        rating: 4.6,
        reviews: 9876,
        price: "Free",
        category: "Music",
        description: "Stream unlimited music from millions of songs and create your perfect playlists.",
        images: ["app5.jpg"],
        size: "20MB",
        downloads: "1,000,000+",
        isPaid: false
    },
    {
        id: 6,
        name: "Fitness Tracker",
        developer: "Health Plus",
        icon: "💪",
        rating: 4.4,
        reviews: 3456,
        price: "Free",
        category: "Health",
        description: "Track your workouts, monitor your health, and achieve your fitness goals.",
        images: ["app6.jpg"],
        size: "18MB",
        downloads: "75,000+",
        isPaid: false
    }
];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadApps();
    loadEditorsChoice();
    setupSearch();
    setupCategories();
    checkAdminAccess();
});

// Load apps into the grid
function loadApps() {
    const appsGrid = document.getElementById('appsGrid');
    appsGrid.innerHTML = '';
    
    apps.forEach(app => {
        const appCard = createAppCard(app);
        appsGrid.appendChild(appCard);
    });
}

// Create app card element
function createAppCard(app) {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.onclick = () => openAppDetail(app.id);
    
    card.innerHTML = `
        <div class="app-icon">${app.icon}</div>
        <div class="app-name">${app.name}</div>
        <div class="app-developer">${app.developer}</div>
        <div class="app-rating">
            <span class="rating-stars">★</span>
            <span>${app.rating}</span>
            <span>(${app.reviews.toLocaleString()})</span>
        </div>
        <div class="app-price">${app.price}</div>
    `;
    
    return card;
}

// Load editor's choice apps
function loadEditorsChoice() {
    const editorsGrid = document.getElementById('editorsGrid');
    editorsGrid.innerHTML = '';
    
    // Take first 3 apps as editor's choice
    apps.slice(0, 3).forEach(app => {
        const editorCard = createEditorCard(app);
        editorsGrid.appendChild(editorCard);
    });
}

// Create editor's choice card
function createEditorCard(app) {
    const card = document.createElement('div');
    card.className = 'editor-app-card';
    card.onclick = () => openAppDetail(app.id);
    
    card.innerHTML = `
        <div class="editor-app-icon">${app.icon}</div>
        <div class="editor-app-info">
            <div class="editor-app-name">${app.name}</div>
            <div class="editor-app-developer">${app.developer}</div>
            <div class="editor-app-description">${app.description}</div>
            <div class="editor-app-rating">
                <span class="rating-stars">★</span>
                <span>${app.rating}</span>
                <span>(${app.reviews.toLocaleString()})</span>
            </div>
        </div>
    `;
    
    return card;
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        filterApps(query);
    });
}

// Filter apps based on search query
function filterApps(query) {
    const filteredApps = apps.filter(app => 
        app.name.toLowerCase().includes(query) ||
        app.developer.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query)
    );
    
    const appsGrid = document.getElementById('appsGrid');
    appsGrid.innerHTML = '';
    
    filteredApps.forEach(app => {
        const appCard = createAppCard(app);
        appsGrid.appendChild(appCard);
    });
}

// Setup category navigation
function setupCategories() {
    const categoryItems = document.querySelectorAll('.category-item');
    const navLinks = document.querySelectorAll('.nav-link');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            categoryItems.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.querySelector('span').textContent;
            filterByCategory(category);
        });
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Filter apps by category
function filterByCategory(category) {
    if (category === 'Games') {
        const games = apps.filter(app => app.category === 'Gaming');
        displayFilteredApps(games);
    } else if (category === 'Apps') {
        const nonGames = apps.filter(app => app.category !== 'Gaming');
        displayFilteredApps(nonGames);
    } else {
        loadApps(); // Show all apps
    }
}

// Display filtered apps
function displayFilteredApps(filteredApps) {
    const appsGrid = document.getElementById('appsGrid');
    appsGrid.innerHTML = '';
    
    filteredApps.forEach(app => {
        const appCard = createAppCard(app);
        appsGrid.appendChild(appCard);
    });
}

// Open app detail page
function openAppDetail(appId) {
    const app = apps.find(a => a.id === appId);
    if (app) {
        // Store app data in localStorage for the detail page
        localStorage.setItem('selectedApp', JSON.stringify(app));
        window.location.href = 'app.html';
    }
}

// Check for admin access (hidden feature)
function checkAdminAccess() {
    let pressCount = 0;
    let pressTimer;
    
    document.addEventListener('keydown', function(e) {
        // Secret key combination: Ctrl + Shift + A
        if (e.ctrlKey && e.shiftKey && e.key === 'A') {
            pressCount++;
            
            if (pressCount === 3) {
                window.location.href = 'admin.html';
                pressCount = 0;
            }
            
            clearTimeout(pressTimer);
            pressTimer = setTimeout(() => {
                pressCount = 0;
            }, 2000);
        }
    });
}

// WhatsApp redirect for paid apps
function redirectToWhatsApp(app) {
    if (app.isPaid && app.whatsappNumber) {
        const message = encodeURIComponent(`I want to buy the ${app.name}`);
        const whatsappUrl = `https://wa.me/${app.whatsappNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Save apps to localStorage (for admin functionality)
function saveAppsToStorage() {
    localStorage.setItem('appsData', JSON.stringify(apps));
}

// Load apps from localStorage (for admin functionality)
function loadAppsFromStorage() {
    const storedApps = localStorage.getItem('appsData');
    if (storedApps) {
        apps = JSON.parse(storedApps);
        return true;
    }
    return false;
}

// Add new app (for admin functionality)
function addNewApp(appData) {
    const newApp = {
        id: apps.length + 1,
        ...appData,
        reviews: 0,
        downloads: "0+"
    };
    
    apps.push(newApp);
    saveAppsToStorage();
    loadApps();
    loadEditorsChoice();
    
    return newApp;
}

// Update existing app (for admin functionality)
function updateApp(appId, updatedData) {
    const appIndex = apps.findIndex(app => app.id === appId);
    if (appIndex !== -1) {
        apps[appIndex] = { ...apps[appIndex], ...updatedData };
        saveAppsToStorage();
        loadApps();
        loadEditorsChoice();
        return true;
    }
    return false;
}

// Delete app (for admin functionality)
function deleteApp(appId) {
    const appIndex = apps.findIndex(app => app.id === appId);
    if (appIndex !== -1) {
        apps.splice(appIndex, 1);
        saveAppsToStorage();
        loadApps();
        loadEditorsChoice();
        return true;
    }
    return false;
}

// Utility function to format numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Initialize apps from storage if available
loadAppsFromStorage();
