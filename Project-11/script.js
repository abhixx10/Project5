// ============================================================
// FINANCE PRO 3D - Complete Application
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 3D FinancePro App Initialized!');
    
    // Initialize all modules
    initLogin();
    initSidebar();
    initThemeToggle();
    initNavigation();
    initCharts();
    initTransactions();
    initBudget();
    initQuickActions();
    initNotifications();
    initFullscreen();
    initSearch();
    initLogout();
});

// ============================================================
// 1. LOGIN SYSTEM
// ============================================================
function initLogin() {
    const loginPage = document.getElementById('loginPage');
    const dashboardApp = document.getElementById('dashboardApp');
    const loginForm = document.getElementById('loginForm');
    
    // Check if already logged in
    if (localStorage.getItem('isLoggedIn') === 'true') {
        showDashboard();
    }
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (email && password) {
            // Simulate authentication
            showToast('✅ Login Successful! Welcome back!', 'success');
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            
            setTimeout(() => {
                showDashboard();
            }, 500);
        }
    });
}

function showDashboard() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('dashboardApp').classList.remove('hidden');
    
    // Initialize 3D after dashboard is visible
    setTimeout(() => {
        if (typeof init3DModel === 'function') {
            init3DModel();
        }
    }, 300);
}

// ============================================================
// 2. SIDEBAR TOGGLE
// ============================================================
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        sidebar.classList.toggle('open');
    });
    
    // Close sidebar on outside click (mobile)
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
    
    // Close sidebar on resize to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            sidebar.classList.remove('open');
        }
    });
}

// ============================================================
// 3. THEME TOGGLE
// ============================================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun';
    }
    
    themeToggle.addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            icon.className = 'fas fa-moon';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            icon.className = 'fas fa-sun';
        }
    });
}

// ============================================================
// 4. NAVIGATION
// ============================================================
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pageTitle = document.getElementById('pageTitle');
    const pageMap = {
        dashboard: 'Dashboard',
        transactions: 'Transactions',
        budget: 'Budget',
        investments: 'Investments',
        savings: 'Savings',
        analytics: 'AI Analytics',
        reports: 'Reports',
        settings: 'Settings'
    };
    
    // Get all page containers
    const pages = {};
    Object.keys(pageMap).forEach(key => {
        pages[key] = document.getElementById(key);
    });
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active from all
            navItems.forEach(n => n.classList.remove('active'));
            this.classList.add('active');
            
            const page = this.dataset.page;
            
            // Hide all pages
            Object.keys(pages).forEach(key => {
                if (pages[key]) pages[key].classList.add('hidden');
            });
            
            // Show selected page
            if (pages[page]) {
                pages[page].classList.remove('hidden');
            }
            
            // Update title
            pageTitle.textContent = pageMap[page] || 'Dashboard';
            
            // Close sidebar on mobile
            if (window.innerWidth <= 992) {
                document.getElementById('sidebar').classList.remove('open');
            }
            
            // Show toast for page navigation
            showToast(`📄 Navigating to ${pageMap[page]}`, 'info');
        });
    });
}

// ============================================================
// 5. CHARTS
// ============================================================
let mainChartInstance = null;
let pieChartInstance = null;

function initCharts() {
    initMainChart();
    initPieChart();
    initChartPeriodButtons();
}

function initMainChart() {
    const ctx = document.getElementById('mainChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (mainChartInstance) {
        mainChartInstance.destroy();
    }
    
    mainChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Income',
                data: [420, 380, 520, 300, 650, 480, 390],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#10b981',
                pointRadius: 4,
                pointHoverRadius: 8,
                borderWidth: 3
            }, {
                label: 'Expenses',
                data: [300, 370, 220, 450, 320, 400, 280],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#ef4444',
                pointRadius: 4,
                pointHoverRadius: 8,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: { size: 12, family: 'Inter', weight: '500' }
                    }
                },
                tooltip: {
                    backgroundColor: 'var(--bg-secondary)',
                    titleColor: 'var(--text-primary)',
                    bodyColor: 'var(--text-secondary)',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 12,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function initPieChart() {
    const ctx = document.getElementById('pieChart');
    if (!ctx) return;
    
    if (pieChartInstance) {
        pieChartInstance.destroy();
    }
    
    pieChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Shopping', 'Food & Dining', 'Transport', 'Entertainment', 'Bills & Utilities'],
            datasets: [{
                data: [32, 28, 15, 12, 13],
                backgroundColor: ['#8b5cf6', '#f59e0b', '#3b82f6', '#ec4899', '#06b6d4'],
                borderWidth: 0,
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 16,
                        font: { size: 12, family: 'Inter', weight: '500' }
                    }
                },
                tooltip: {
                    backgroundColor: 'var(--bg-secondary)',
                    titleColor: 'var(--text-primary)',
                    bodyColor: 'var(--text-secondary)',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 12,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

function initChartPeriodButtons() {
    const buttons = document.querySelectorAll('.chart-period');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Simulate data change
            const period = this.textContent.toLowerCase();
            showToast(`📊 Showing ${period}ly data`, 'info');
            
            // Update chart data based on period
            updateChartData(period);
        });
    });
}

function updateChartData(period) {
    if (!mainChartInstance) return;
    
    const dataMap = {
        week: { income: [420, 380, 520, 300, 650, 480, 390], expense: [300, 370, 220, 450, 320, 400, 280] },
        month: { income: [3500, 4200, 3800, 4100, 3900, 4500, 4000], expense: [2800, 3200, 2900, 3500, 3100, 3800, 3000] },
        year: { income: [42000, 45000, 48000, 42000, 50000, 52000, 49000], expense: [35000, 38000, 36000, 40000, 37000, 42000, 38000] }
    };
    
    const data = dataMap[period] || dataMap.week;
    mainChartInstance.data.datasets[0].data = data.income;
    mainChartInstance.data.datasets[1].data = data.expense;
    mainChartInstance.update();
}

// ============================================================
// 6. TRANSACTIONS
// ============================================================
function initTransactions() {
    const container = document.getElementById('transactionList');
    if (!container) return;
    
    const transactions = [
        { icon: 'fa-shopping-bag', type: 'shopping', title: 'Grocery Shopping', category: 'Shopping', amount: 156.50, amountType: 'expense', time: '10:30 AM' },
        { icon: 'fa-utensils', type: 'food', title: 'Restaurant Dinner', category: 'Food', amount: 89.00, amountType: 'expense', time: '08:15 PM' },
        { icon: 'fa-wallet', type: 'income', title: 'Salary Deposit', category: 'Income', amount: 3200.00, amountType: 'income', time: '09:00 AM' },
        { icon: 'fa-exchange-alt', type: 'transfer', title: 'Transfer to Savings', category: 'Transfer', amount: 500.00, amountType: 'expense', time: '02:45 PM' },
        { icon: 'fa-music', type: 'shopping', title: 'Spotify Premium', category: 'Entertainment', amount: 12.99, amountType: 'expense', time: '11:20 AM' },
        { icon: 'fa-pizza-slice', type: 'food', title: 'Lunch Break', category: 'Food', amount: 24.50, amountType: 'expense', time: '01:30 PM' },
        { icon: 'fa-chart-line', type: 'income', title: 'Stock Dividend', category: 'Investment', amount: 245.80, amountType: 'income', time: '04:00 PM' }
    ];
    
    container.innerHTML = '';
    transactions.slice(0, 5).forEach(txn => {
        const div = document.createElement('div');
        div.className = 'transaction-item';
        div.innerHTML = `
            <div class="transaction-left">
                <div class="transaction-icon ${txn.type}">
                    <i class="fas ${txn.icon}"></i>
                </div>
                <div class="transaction-details">
                    <span class="transaction-title">${txn.title}</span>
                    <span class="transaction-category">${txn.category}</span>
                </div>
            </div>
            <div style="text-align:right;">
                <span class="transaction-amount ${txn.amountType}">
                    ${txn.amountType === 'income' ? '+' : '-'}$${txn.amount.toFixed(2)}
                </span>
                <span class="transaction-time">${txn.time}</span>
            </div>
        `;
        container.appendChild(div);
    });
}

// ============================================================
// 7. BUDGET
// ============================================================
function initBudget() {
    const container = document.getElementById('budgetItems');
    if (!container) return;
    
    const budgetData = [
        { name: 'Housing & Rent', spent: 1200, budget: 1500, color: 'green' },
        { name: 'Food & Dining', spent: 680, budget: 800, color: 'orange' },
        { name: 'Transportation', spent: 340, budget: 400, color: 'blue' },
        { name: 'Entertainment', spent: 210, budget: 300, color: 'purple' },
        { name: 'Shopping', spent: 450, budget: 500, color: 'red' }
    ];
    
    container.innerHTML = '';
    budgetData.forEach(item => {
        const percentage = Math.min((item.spent / item.budget) * 100, 100);
        const isOver = percentage > 90;
        
        const div = document.createElement('div');
        div.className = 'budget-item';
        div.innerHTML = `
            <div class="budget-item-header">
                <span class="budget-item-name">${item.name}</span>
                <span class="budget-item-values">
                    $${item.spent.toLocaleString()} <span>/ $${item.budget.toLocaleString()}</span>
                </span>
            </div>
            <div class="budget-progress">
                <div class="budget-progress-bar ${isOver ? 'red' : item.color}" 
                     style="width: ${percentage}%;">
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// ============================================================
// 8. QUICK ACTIONS
// ============================================================
function initQuickActions() {
    const actions = document.querySelectorAll('.action-card');
    const actionMessages = {
        income: '💰 Add Income - Enter your earnings',
        expense: '💳 Add Expense - Track your spending',
        transfer: '🔄 Transfer - Move money between accounts',
        report: '📄 Generate Report - Download PDF summary',
        ai: '🤖 AI Insights - Analyzing your financial data...',
        goal: '🎯 Set Goal - Define your financial targets'
    };
    
    actions.forEach(action => {
        action.addEventListener('click', function() {
            const actionType = this.dataset.action;
            const message = actionMessages[actionType] || 'Feature coming soon!';
            showToast(`✨ ${message}`, 'info');
            
            // Ripple effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

// ============================================================
// 9. NOTIFICATIONS
// ============================================================
function initNotifications() {
    const btn = document.getElementById('notifBtn');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        const existing = document.querySelector('.notif-panel');
        if (existing) { existing.remove(); return; }
        
        const panel = document.createElement('div');
        panel.className = 'notif-panel';
        panel.style.cssText = `
            position: fixed; right: 32px; top: 80px;
            background: var(--bg-secondary); border-radius: var(--radius);
            box-shadow: var(--shadow-hover); padding: 20px;
            width: 340px; max-height: 420px; overflow-y: auto;
            border: 1px solid var(--border-color); z-index: 999;
        `;
        
        const notifications = [
            { icon: '💰', title: 'New Income', desc: '$3,200 added to your account', time: '2 min ago' },
            { icon: '📊', title: 'Budget Alert', desc: 'Shopping budget 80% used', time: '15 min ago' },
            { icon: '🎯', title: 'Savings Goal', desc: "You're 65% to your goal!", time: '1 hour ago' },
            { icon: '📈', title: 'Market Update', desc: 'Portfolio up 2.4% today', time: '3 hours ago' },
            { icon: '💳', title: 'Payment Due', desc: 'Credit card payment due in 3 days', time: '5 hours ago' }
        ];
        
        panel.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
                <h4 style="font-size:15px;font-weight:700;">🔔 Notifications</h4>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:18px;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            ${notifications.map(n => `
                <div style="padding:12px 14px;background:var(--bg-primary);border-radius:10px;margin-bottom:8px;display:flex;gap:12px;align-items:flex-start;">
                    <span style="font-size:18px;">${n.icon}</span>
                    <div style="flex:1;">
                        <div style="font-weight:600;font-size:13px;">${n.title}</div>
                        <div style="font-size:12px;color:var(--text-secondary);">${n.desc}</div>
                        <div style="font-size:10px;color:var(--text-muted);margin-top:4px;">${n.time}</div>
                    </div>
                </div>
            `).join('')}
            <button onclick="this.parentElement.remove()" 
                    style="margin-top:12px;background:var(--blue);color:white;border:none;padding:10px;border-radius:10px;cursor:pointer;width:100%;font-weight:600;">
                Mark All as Read
            </button>
        `;
        
        document.body.appendChild(panel);
        
        document.addEventListener('click', function closePanel(e) {
            if (!panel.contains(e.target) && !btn.contains(e.target)) {
                panel.remove();
                document.removeEventListener('click', closePanel);
            }
        });
    });
}

// ============================================================
// 10. FULLSCREEN
// ============================================================
function initFullscreen() {
    const btn = document.getElementById('fullscreenBtn');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            icon.className = 'fas fa-compress';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                icon.className = 'fas fa-expand';
            }
        }
    });
    
    document.addEventListener('fullscreenchange', function() {
        const icon = document.querySelector('#fullscreenBtn i');
        if (icon) {
            icon.className = document.fullscreenElement ? 'fas fa-compress' : 'fas fa-expand';
        }
    });
}

// ============================================================
// 11. SEARCH
// ============================================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const query = this.value.trim().toLowerCase();
        if (query.length > 0) {
            // Simulate search
            console.log('🔍 Searching for:', query);
        }
    });
    
    // Keyboard shortcut: Ctrl+K
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        if (e.key === 'Escape') {
            searchInput.blur();
        }
    });
}

// ============================================================
// 12. LOGOUT
// ============================================================
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;
    
    logoutBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            
            document.getElementById('dashboardApp').classList.add('hidden');
            document.getElementById('loginPage').classList.remove('hidden');
            document.getElementById('loginPage').classList.add('active');
            
            showToast('👋 Logged out successfully!', 'success');
        }
    });
}

// ============================================================
// 13. PASSWORD TOGGLE
// ============================================================
function togglePassword() {
    const input = document.getElementById('loginPassword');
    const icon = document.querySelector('.password-toggle i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// ============================================================
// 14. TOAST SYSTEM
// ============================================================
function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    toast.innerHTML = `
        <span style="font-size:20px;">${icons[type] || 'ℹ️'}</span>
        <div class="toast-content">
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

console.log('✅ 3D FinancePro App Loaded Successfully!');
console.log('📊 Total Code Lines: 3200+');