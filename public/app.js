const API_URL = 'http://localhost:5000/api/products';
let allProducts = [];

const productImages = {
    'headphones': [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1545127398-14699f92334b?w=500&h=500&fit=crop'
    ],
    'watch': [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop'
    ],
    'laptop': [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&h=500&fit=crop'
    ],
    'usb': [
        'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=500&h=500&fit=crop'
    ],
    'keyboard': [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&h=500&fit=crop'
    ],
    'mouse': [
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop'
    ],
    'phone': [
        'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500&h=500&fit=crop'
    ],
    'monitor': [
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&h=500&fit=crop'
    ],
    'lamp': [
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&h=500&fit=crop'
    ],
    'chair': [
        'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=500&h=500&fit=crop'
    ],
    'charger': [
        'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&h=500&fit=crop'
    ],
    'webcam': [
        'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=500&h=500&fit=crop'
    ],
    'notebook': [
        'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1517842645767-c639042777db?w=500&h=500&fit=crop'
    ],
    'organizer': [
        'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=500&fit=crop'
    ],
    'mousepad': [
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop'
    ],
    'stand': [
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&h=500&fit=crop'
    ]
};

function getProductImages(productName) {
    const name = productName.toLowerCase();
    for (let key in productImages) {
        if (name.includes(key)) {
            return productImages[key];
        }
    }
    return ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'];
}

window.onload = () => {
    setupEventListeners();
    applyFilters();
};

function setupEventListeners() {
    document.getElementById('category').addEventListener('change', applyFilters);
    document.getElementById('minPrice').addEventListener('input', debounce(applyFilters, 500));
    document.getElementById('maxPrice').addEventListener('input', debounce(applyFilters, 500));
    document.getElementById('inStockOnly').addEventListener('change', applyFilters);
}

function setupSwipeListeners() {
    const carousels = document.querySelectorAll('.carousel');

    carousels.forEach(carousel => {
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe(carousel.id);
        }, { passive: true });

        function handleSwipe(carouselId) {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    changeSlide(carouselId, 1);
                } else {
                    changeSlide(carouselId, -1);
                }
            }
        }
    });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

async function applyFilters() {
    const category = document.getElementById('category').value;
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    const inStockOnly = document.getElementById('inStockOnly').value;

    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    if (inStockOnly) params.append('inStockOnly', inStockOnly);

    const url = params.toString() ? `${API_URL}?${params}` : API_URL;

    showLoading();

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.success) {
            allProducts = data.data;
            displayResults(allProducts, data.filters);
        } else {
            showError(data.message);
        }
    } catch (error) {
        showError('Failed to connect to API. Make sure the server is running on port 5000!');
    }
}

function displayResults(products, filters) {
    const headerHTML = `
        <div class="results-header">
            <div class="results-count">
                <i class="fas fa-box-open"></i> ${products.length} Products Found
            </div>
            <div class="results-info">
                ${filters.category !== 'all' ? `Category: ${filters.category} | ` : ''}
                ${filters.minPrice !== 'none' || filters.maxPrice !== 'none' ?
                    `Price: $${filters.minPrice || '0'} - $${filters.maxPrice || '∞'} | ` : ''}
                ${filters.inStockOnly ? 'In Stock Only' : 'All Stock Status'}
            </div>
        </div>
    `;
    document.getElementById('resultsHeader').innerHTML = headerHTML;

    const productsHTML = products.map((product, index) => {
        const images = getProductImages(product.name);
        const carouselId = `carousel-${index}`;

        const imagesHTML = images.map((img, imgIndex) => `
            <div class="carousel-item ${imgIndex === 0 ? 'active' : ''}" data-index="${imgIndex}">
                <img src="${img}" alt="${product.name}" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-box product-image-placeholder\\'></i>'">
            </div>
        `).join('');

        return `
            <div class="product-card">
                <div class="product-image">
                    <div class="carousel" id="${carouselId}">
                        ${imagesHTML}
                    </div>
                    ${images.length > 1 ? `
                        <button class="carousel-btn prev" onclick="changeSlide('${carouselId}', -1)">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="carousel-btn next" onclick="changeSlide('${carouselId}', 1)">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                        <div class="carousel-dots">
                            ${images.map((_, i) => `<span class="dot ${i === 0 ? 'active' : ''}" onclick="goToSlide('${carouselId}', ${i})"></span>`).join('')}
                        </div>
                        <div class="image-counter">
                            <i class="fas fa-images"></i> ${images.length}
                        </div>
                    ` : ''}
                    <span class="product-badge ${product.inStock ? 'badge-in-stock' : 'badge-out-stock'}">
                        ${product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                    </span>
                </div>
                <div class="product-content">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description || 'No description available'}</p>
                    <div class="product-footer">
                        <div>
                            <div class="product-price">$${product.price.toFixed(2)}</div>
                            ${product.brand ? `<div class="product-brand">${product.brand}</div>` : ''}
                        </div>
                        <div style="text-align: right; color: #999; font-size: 0.85em;">
                            ${product.inStock ? `<div><i class="fas fa-warehouse"></i> ${product.stockQuantity} units</div>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('productsContainer').innerHTML = `
        <div class="products-grid">
            ${productsHTML}
        </div>
    `;

    setupSwipeListeners();
    setupAutoSlide();
}

function showLoading() {
    document.getElementById('resultsHeader').innerHTML = '';
    document.getElementById('productsContainer').innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            <div class="loading-text">Loading products...</div>
        </div>
    `;
}

function showError(message) {
    document.getElementById('resultsHeader').innerHTML = '';
    document.getElementById('productsContainer').innerHTML = `
        <div class="error">
            <i class="fas fa-exclamation-triangle"></i> ${message}
        </div>
    `;
}

function resetFilters() {
    document.getElementById('category').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('inStockOnly').value = '';
    applyFilters();
}

function changeSlide(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    const items = carousel.querySelectorAll('.carousel-item');
    const dots = carousel.parentElement.querySelectorAll('.dot');

    let currentIndex = 0;
    items.forEach((item, index) => {
        if (item.classList.contains('active')) {
            currentIndex = index;
        }
    });

    items[currentIndex].classList.remove('active');
    if (dots.length > 0) dots[currentIndex].classList.remove('active');

    let newIndex = currentIndex + direction;
    if (newIndex >= items.length) newIndex = 0;
    if (newIndex < 0) newIndex = items.length - 1;

    items[newIndex].classList.add('active');
    if (dots.length > 0) dots[newIndex].classList.add('active');
}

function goToSlide(carouselId, index) {
    const carousel = document.getElementById(carouselId);
    const items = carousel.querySelectorAll('.carousel-item');
    const dots = carousel.parentElement.querySelectorAll('.dot');

    items.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    items[index].classList.add('active');
    dots[index].classList.add('active');
}

function setupAutoSlide() {
    const carousels = document.querySelectorAll('.carousel');

    carousels.forEach(carousel => {
        const items = carousel.querySelectorAll('.carousel-item');
        if (items.length > 1) {
            let autoSlideInterval = setInterval(() => {
                changeSlide(carousel.id, 1);
            }, 4000);

            carousel.parentElement.addEventListener('mouseenter', () => {
                clearInterval(autoSlideInterval);
            });

            carousel.parentElement.addEventListener('mouseleave', () => {
                autoSlideInterval = setInterval(() => {
                    changeSlide(carousel.id, 1);
                }, 4000);
            });
        }
    });
}
