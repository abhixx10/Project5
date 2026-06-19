// ============================================================
// CAR SHOWCASE - Complete Application
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚗 AutoElite Car Showcase Loaded!');
    
    initPreloader();
    initHeader();
    initThemeToggle();
    initMenuToggle();
    initBrands();
    initCars();
    initFilters();
    initViewerControls();
    initTestimonials();
    initNewsletter();
    initCarButtons();
    initHeroScroll();
});

// ============================================================
// 1. PRELOADER
// ============================================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
}

// ============================================================
// 2. HEADER SCROLL EFFECT
// ============================================================
function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ============================================================
// 3. THEME TOGGLE
// ============================================================
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const icon = toggle.querySelector('i');
    
    const saved = localStorage.getItem('carTheme');
    if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun';
    }
    
    toggle.addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('carTheme', 'light');
            icon.className = 'fas fa-moon';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('carTheme', 'dark');
            icon.className = 'fas fa-sun';
        }
    });
}

// ============================================================
// 4. MOBILE MENU
// ============================================================
function initMenuToggle() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('navMenu');
    
    toggle.addEventListener('click', function() {
        menu.classList.toggle('open');
        const icon = this.querySelector('i');
        icon.className = menu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
    });
    
    // Close menu on link click
    document.querySelectorAll('.nav-menu ul li a').forEach(link => {
        link.addEventListener('click', function() {
            menu.classList.remove('open');
            document.querySelector('#menuToggle i').className = 'fas fa-bars';
        });
    });
}

// ============================================================
// 5. BRANDS DATA & RENDER
// ============================================================
const brandsData = [
    { name: 'Lamborghini', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d1/Lamborghini_logo.svg/200px-Lamborghini_logo.svg.png', cars: 12 },
    { name: 'Ferrari', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/Ferrari_Logo.svg/200px-Ferrari_Logo.svg.png', cars: 15 },
    { name: 'Porsche', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9a/Porsche_logo.svg/200px-Porsche_logo.svg.png', cars: 10 },
    { name: 'BMW', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/28/BMW_logo.svg/200px-BMW_logo.svg.png', cars: 18 },
    { name: 'Mercedes', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Mercedes-Benz_Logo.svg/200px-Mercedes-Benz_Logo.svg.png', cars: 14 },
    { name: 'Audi', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/Audi_Logo.svg/200px-Audi_Logo.svg.png', cars: 11 },
    { name: 'McLaren', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/54/McLaren_logo.svg/200px-McLaren_logo.svg.png', cars: 8 },
    { name: 'Bugatti', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/7e/Bugatti_logo.svg/200px-Bugatti_logo.svg.png', cars: 6 }
];

function initBrands() {
    const grid = document.getElementById('brandsGrid');
    grid.innerHTML = brandsData.map(brand => `
        <div class="brand-card" onclick="filterByBrand('${brand.name}')">
            <img src="${brand.logo}" alt="${brand.name}" />
            <h4>${brand.name}</h4>
            <span>${brand.cars} Models</span>
        </div>
    `).join('');
}

function filterByBrand(brand) {
    showToast(`🔍 Showing ${brand} cars`, 'info');
    const cars = document.querySelectorAll('.car-card');
    cars.forEach(car => {
        const carBrand = car.dataset.brand;
        if (carBrand === brand) {
            car.style.display = 'block';
        } else {
            car.style.display = 'none';
        }
    });
}

// ============================================================
// 6. CARS DATA & RENDER
// ============================================================
const carsData = [
    {
        id: 1,
        brand: 'Lamborghini',
        model: 'Aventador SVJ',
        year: 2023,
        price: 498000,
        category: 'supercar',
        specs: { engine: 'V12', hp: 770, topSpeed: '350 km/h' },
        image: 'https://images.unsplash.com/photo-1621135802920-133df287f89b?w=600&h=400&fit=crop',
        description: 'The ultimate Lamborghini with unparalleled performance.'
    },
    {
        id: 2,
        brand: 'Ferrari',
        model: 'SF90 Stradale',
        year: 2024,
        price: 524000,
        category: 'supercar',
        specs: { engine: 'V8 Hybrid', hp: 986, topSpeed: '340 km/h' },
        image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&h=400&fit=crop',
        description: 'Ferrari\'s first plug-in hybrid with stunning performance.'
    },
    {
        id: 3,
        brand: 'Porsche',
        model: '911 Turbo S',
        year: 2023,
        price: 230000,
        category: 'sports',
        specs: { engine: 'Flat-6', hp: 640, topSpeed: '330 km/h' },
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop',
        description: 'The iconic 911 with breathtaking performance.'
    },
    {
        id: 4,
        brand: 'BMW',
        model: 'M8 Competition',
        year: 2023,
        price: 148000,
        category: 'luxury',
        specs: { engine: 'V8', hp: 617, topSpeed: '305 km/h' },
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop',
        description: 'Luxury meets performance in this ultimate grand tourer.'
    },
    {
        id: 5,
        brand: 'Mercedes',
        model: 'AMG GT 63 S',
        year: 2023,
        price: 175000,
        category: 'luxury',
        specs: { engine: 'V8', hp: 630, topSpeed: '315 km/h' },
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
        description: 'The perfect blend of luxury and race-bred performance.'
    },
    {
        id: 6,
        brand: 'McLaren',
        model: '720S Spider',
        year: 2023,
        price: 315000,
        category: 'supercar',
        specs: { engine: 'V8', hp: 710, topSpeed: '341 km/h' },
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop',
        description: 'Stunning design with breathtaking performance.'
    },
    {
        id: 7,
        brand: 'Bugatti',
        model: 'Chiron Super Sport',
        year: 2023,
        price: 3900000,
        category: 'supercar',
        specs: { engine: 'W16', hp: 1578, topSpeed: '440 km/h' },
        image: 'https://images.unsplash.com/photo-1546614042-7df3c24c9e5f?w=600&h=400&fit=crop',
        description: 'The ultimate hypercar with record-breaking speed.'
    },
    {
        id: 8,
        brand: 'Audi',
        model: 'RS e-tron GT',
        year: 2024,
        price: 156000,
        category: 'luxury',
        specs: { engine: 'Electric', hp: 637, topSpeed: '250 km/h' },
        image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&h=400&fit=crop',
        description: 'The future of performance with electric power.'
    },
    {
        id: 9,
        brand: 'Ferrari',
        model: 'Roma',
        year: 2023,
        price: 225000,
        category: 'sports',
        specs: { engine: 'V8', hp: 611, topSpeed: '320 km/h' },
        image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&h=400&fit=crop',
        description: 'Elegant design with Ferrari\'s legendary performance.'
    }
];

function initCars() {
    const grid = document.getElementById('carsGrid');
    renderCars(carsData);
}

function renderCars(cars) {
    const grid = document.getElementById('carsGrid');
    grid.innerHTML = cars.map(car => `
        <div class="car-card" data-brand="${car.brand}" data-category="${car.category}">
            <div class="car-card-image">
                <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy" />
                <span class="car-card-badge ${car.category}">${car.category}</span>
            </div>
            <div class="car-card-body">
                <h3>${car.brand} ${car.model}</h3>
                <span class="car-year">${car.year}</span>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <div class="car-specs">
                    <span><i class="fas fa-engine"></i> ${car.specs.engine}</span>
                    <span><i class="fas fa-horse-head"></i> ${car.specs.hp} HP</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.specs.topSpeed}</span>
                </div>
                <button class="car-btn" onclick="viewCar(${car.id})">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        </div>
    `).join('');
}

// ============================================================
// 7. FILTERS
// ============================================================
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const cars = document.querySelectorAll('.car-card');
            
            cars.forEach(car => {
                if (filter === 'all' || car.dataset.category === filter) {
                    car.style.display = 'block';
                } else {
                    car.style.display = 'none';
                }
            });
        });
    });
}

// ============================================================
// 8. VIEWER CONTROLS (3D)
// ============================================================
function initViewerControls() {
    const iframe = document.getElementById('car3dIframe');
    const buttons = document.querySelectorAll('.viewer-btn');
    
    const models = {
        lamborghini: 'https://sketchfab.com/models/4f5f6c5c3d7a4c9b8e6f3a2b1c9d8e7f/embed?autospin=1&autostart=1&preload=1&ui_theme=dark',
        ferrari: 'https://sketchfab.com/models/2b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e/embed?autospin=1&autostart=1&preload=1&ui_theme=dark',
        porsche: 'https://sketchfab.com/models/8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c/embed?autospin=1&autostart=1&preload=1&ui_theme=dark',
        mclaren: 'https://sketchfab.com/models/1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d/embed?autospin=1&autostart=1&preload=1&ui_theme=dark'
    };
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const model = this.dataset.model;
            if (models[model]) {
                iframe.src = models[model];
                showToast(`🔄 Loading ${model} 3D model...`, 'info');
            }
        });
    });
    
    // Fullscreen viewer
    document.getElementById('viewerFullscreen').addEventListener('click', function() {
        const frame = document.getElementById('car3dIframe');
        if (frame) {
            // Try to fullscreen the iframe
            if (frame.requestFullscreen) {
                frame.requestFullscreen();
            } else if (frame.webkitRequestFullscreen) {
                frame.webkitRequestFullscreen();
            }
            showToast('🖥️ Fullscreen mode activated', 'info');
        }
    });
}

// ============================================================
// 9. TESTIMONIALS (Swiper)
// ============================================================
function initTestimonials() {
    const testimonials = [
        {
            name: 'John Anderson',
            role: 'CEO, TechCorp',
            image: 'https://randomuser.me/api/portraits/men/1.jpg',
            text: 'AutoElite helped me find my dream car. The 3D viewer experience was incredible and the service was top-notch!'
        },
        {
            name: 'Sarah Johnson',
            role: 'Automotive Journalist',
            image: 'https://randomuser.me/api/portraits/women/2.jpg',
            text: 'I\'ve reviewed many car websites, but AutoElite stands out with its stunning design and interactive 3D features.'
        },
        {
            name: 'Michael Chen',
            role: 'F1 Enthusiast',
            image: 'https://randomuser.me/api/portraits/men/3.jpg',
            text: 'The collection is impressive and the attention to detail is amazing. Highly recommended for any car lover!'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Luxury Car Dealer',
            image: 'https://randomuser.me/api/portraits/women/4.jpg',
            text: 'AutoElite has revolutionized how I showcase cars to my clients. The 3D experience is a game-changer.'
        }
    ];
    
    const wrapper = document.getElementById('testimonialsWrapper');
    wrapper.innerHTML = testimonials.map(t => `
        <div class="swiper-slide">
            <div class="testimonial-card">
                <div class="quote"><i class="fas fa-quote-left"></i></div>
                <p>"${t.text}"</p>
                <div class="author">
                    <img src="${t.image}" alt="${t.name}" />
                    <div>
                        <h4>${t.name}</h4>
                        <span>${t.role}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Initialize Swiper
    if (typeof Swiper !== 'undefined') {
        new Swiper('.testimonials-slider', {
            slidesPerView: 1,
            spaceBetween: 24,
            autoplay: { delay: 4000, disableOnInteraction: true },
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }
}

// ============================================================
// 10. NEWSLETTER
// ============================================================
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = this.querySelector('input');
        if (input.value) {
            showToast(`✅ Subscribed! Welcome ${input.value.split('@')[0]}!`, 'success');
            input.value = '';
        }
    });
}

// ============================================================
// 11. CAR BUTTON ACTION
// ============================================================
function viewCar(id) {
    const car = carsData.find(c => c.id === id);
    if (car) {
        showToast(`🚗 ${car.brand} ${car.model} - $${car.price.toLocaleString()}`, 'info');
        // Scroll to 3D viewer
        document.getElementById('car3d').scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================================
// 12. HERO SCROLL
// ============================================================
function initHeroScroll() {
    const scroll = document.querySelector('.hero-scroll');
    if (scroll) {
        scroll.addEventListener('click', function() {
            document.getElementById('brands').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// ============================================================
// 13. TOAST SYSTEM
// ============================================================
function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed; bottom: 30px; left: 30px; z-index: 99999;
        background: var(--bg-card); padding: 16px 24px;
        border-radius: var(--radius-sm); box-shadow: var(--shadow-hover);
        border-left: 4px solid ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        animation: slideIn 0.3s ease;
        border: 1px solid var(--border-color);
        max-width: 380px;
    `;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    toast.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:20px;">${icons[type] || 'ℹ️'}</span>
            <span style="font-size:14px;color:var(--text-primary);">${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

console.log('✅ AutoElite Car Showcase Loaded Successfully!');
console.log('🚗 Total Cars: ' + carsData.length);
console.log('🏢 Total Brands: ' + brandsData.length);