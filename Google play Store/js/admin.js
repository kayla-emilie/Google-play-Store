// Admin Panel JavaScript
const ADMIN_PASSWORD = '123';
let apps = [];
let currentEditingApp = null;

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    setupLoginForm();
    loadAppsFromStorage();
    setupPriceToggle();
});

// Setup login form
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const password = document.getElementById('password').value;
        
        if (password === ADMIN_PASSWORD) {
            showAdminPanel();
        } else {
            showLoginError();
        }
    });
}

// Show login error
function showLoginError() {
    const errorElement = document.getElementById('loginError');
    errorElement.style.display = 'flex';
    document.getElementById('password').value = '';
    
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 3000);
}

// Show admin panel
function showAdminPanel() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    loadAppsTable();
}

// Logout from admin panel
function logout() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('password').value = '';
}

// Show admin section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName + '-section').classList.remove('hidden');
    
    // Add active class to selected nav item
    document.querySelector(`[href="#${sectionName}"]`).classList.add('active');
    
    // Load apps table if showing apps section
    if (sectionName === 'apps') {
        loadAppsTable();
    }
}

// Load apps from localStorage
function loadAppsFromStorage() {
    const storedApps = localStorage.getItem('appsData');
    if (storedApps) {
        apps = JSON.parse(storedApps);
    } else {
        // Load default apps if no stored data
        apps = getDefaultApps();
        saveAppsToStorage();
    }
}

// Get default apps
function getDefaultApps() {
    return [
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
}

// Save apps to localStorage
function saveAppsToStorage() {
    localStorage.setItem('appsData', JSON.stringify(apps));
}

// Load apps table
function loadAppsTable() {
    const tableBody = document.getElementById('appsTableBody');
    tableBody.innerHTML = '';
    
    apps.forEach(app => {
        const row = createAppTableRow(app);
        tableBody.appendChild(row);
    });
}

// Create app table row
function createAppTableRow(app) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <div class="app-icon-cell">${app.icon}</div>
        </td>
        <td>${app.name}</td>
        <td>${app.developer}</td>
        <td>${app.category}</td>
        <td>${app.price}</td>
        <td>${app.rating}</td>
        <td>
            <div class="app-actions-cell">
                <button class="action-btn edit" onclick="editApp(${app.id})">
                    <i class="material-icons">edit</i>
                </button>
                <button class="action-btn delete" onclick="deleteApp(${app.id})">
                    <i class="material-icons">delete</i>
                </button>
            </div>
        </td>
    `;
    return row;
}

// Setup price toggle functionality
function setupPriceToggle() {
    const priceSelects = ['appPrice', 'editAppPrice'];
    
    priceSelects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            select.addEventListener('change', function() {
                const whatsappGroup = selectId === 'appPrice' ? 'whatsappGroup' : 'editWhatsappGroup';
                const whatsappGroupElement = document.getElementById(whatsappGroup);
                
                if (this.value === 'Paid') {
                    whatsappGroupElement.classList.remove('hidden');
                } else {
                    whatsappGroupElement.classList.add('hidden');
                }
            });
        }
    });
    
    // Setup add app form
    const addAppForm = document.getElementById('addAppForm');
    if (addAppForm) {
        addAppForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewApp();
        });
    }
    
    // Setup edit app form
    const editAppForm = document.getElementById('editAppForm');
    if (editAppForm) {
        editAppForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveEditedApp();
        });
    }
}

// Add new app
function addNewApp() {
    const formData = new FormData(document.getElementById('addAppForm'));
    
    const newApp = {
        id: apps.length > 0 ? Math.max(...apps.map(app => app.id)) + 1 : 1,
        name: formData.get('appName'),
        developer: formData.get('appDeveloper'),
        icon: formData.get('appIcon'),
        rating: parseFloat(formData.get('appRating')),
        reviews: 0,
        price: formData.get('appPrice'),
        category: formData.get('appCategory'),
        description: formData.get('appDescription'),
        images: [],
        size: formData.get('appSize'),
        downloads: "0+",
        isPaid: formData.get('appPrice') === 'Paid',
        whatsappNumber: formData.get('appWhatsapp') || ''
    };
    
    apps.push(newApp);
    saveAppsToStorage();
    
    // Reset form
    document.getElementById('addAppForm').reset();
    
    // Show success message
    showSuccessMessage('App added successfully!');
    
    // Go back to apps section
    showSection('apps');
}

// Edit app
function editApp(appId) {
    const app = apps.find(a => a.id === appId);
    if (!app) return;
    
    currentEditingApp = app;
    
    // Fill edit form
    document.getElementById('editAppId').value = app.id;
    document.getElementById('editAppName').value = app.name;
    document.getElementById('editAppDeveloper').value = app.developer;
    document.getElementById('editAppCategory').value = app.category;
    document.getElementById('editAppIcon').value = app.icon;
    document.getElementById('editAppPrice').value = app.price;
    document.getElementById('editAppRating').value = app.rating;
    document.getElementById('editAppSize').value = app.size;
    document.getElementById('editAppDescription').value = app.description;
    document.getElementById('editAppWhatsapp').value = app.whatsappNumber || '';
    
    // Show/hide WhatsApp field based on price
    const whatsappGroup = document.getElementById('editWhatsappGroup');
    if (app.price === 'Paid') {
        whatsappGroup.classList.remove('hidden');
    } else {
        whatsappGroup.classList.add('hidden');
    }
    
    // Show modal
    document.getElementById('editModal').style.display = 'flex';
}

// Save edited app
function saveEditedApp() {
    if (!currentEditingApp) return;
    
    const formData = new FormData(document.getElementById('editAppForm'));
    
    // Update app data
    currentEditingApp.name = formData.get('appName');
    currentEditingApp.developer = formData.get('appDeveloper');
    currentEditingApp.category = formData.get('appCategory');
    currentEditingApp.icon = formData.get('appIcon');
    currentEditingApp.price = formData.get('appPrice');
    currentEditingApp.rating = parseFloat(formData.get('appRating'));
    currentEditingApp.size = formData.get('appSize');
    currentEditingApp.description = formData.get('appDescription');
    currentEditingApp.isPaid = formData.get('appPrice') === 'Paid';
    currentEditingApp.whatsappNumber = formData.get('appWhatsapp') || '';
    
    // Save to storage
    saveAppsToStorage();
    
    // Close modal
    closeEditModal();
    
    // Show success message
    showSuccessMessage('App updated successfully!');
    
    // Reload table
    loadAppsTable();
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditingApp = null;
}

// Delete app
function deleteApp(appId) {
    if (confirm('Are you sure you want to delete this app?')) {
        const appIndex = apps.findIndex(app => app.id === appId);
        if (appIndex !== -1) {
            apps.splice(appIndex, 1);
            saveAppsToStorage();
            loadAppsTable();
            showSuccessMessage('App deleted successfully!');
        }
    }
}

// Export data
function exportData() {
    const dataStr = JSON.stringify(apps, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'apps-data.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showSuccessMessage('Data exported successfully!');
}

// Import data
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedApps = JSON.parse(e.target.result);
            
            // Validate imported data
            if (Array.isArray(importedApps)) {
                apps = importedApps;
                saveAppsToStorage();
                loadAppsTable();
                showSuccessMessage('Data imported successfully!');
            } else {
                alert('Invalid data format. Please upload a valid JSON file.');
            }
        } catch (error) {
            alert('Error importing data. Please check the file format.');
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
}

// Reset to default apps
function resetData() {
    if (confirm('Are you sure you want to reset to default apps? This will replace all current apps.')) {
        apps = getDefaultApps();
        saveAppsToStorage();
        loadAppsTable();
        showSuccessMessage('Data reset to default successfully!');
    }
}

// Clear all apps
function clearAllData() {
    if (confirm('Are you sure you want to clear all apps? This action cannot be undone.')) {
        apps = [];
        saveAppsToStorage();
        loadAppsTable();
        showSuccessMessage('All apps cleared successfully!');
    }
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <i class="material-icons">check_circle</i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(successDiv);
    
    // Show message
    setTimeout(() => {
        successDiv.classList.add('show');
    }, 100);
    
    // Hide and remove message
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(successDiv);
        }, 300);
    }, 3000);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeEditModal();
    }
});

// Check if user is already logged in (for page refresh)
window.addEventListener('load', function() {
    // This is a simple check - in production, you'd use proper session management
    if (sessionStorage.getItem('adminLoggedIn') === 'true') {
        showAdminPanel();
    }
});

// Set login session
function showAdminPanel() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    sessionStorage.setItem('adminLoggedIn', 'true');
    loadAppsTable();
}

// Clear login session
function logout() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('password').value = '';
    sessionStorage.removeItem('adminLoggedIn');
}
