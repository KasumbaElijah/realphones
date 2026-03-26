/**
 * Real Phones (RP) — Main JavaScript
 * Handles navigation, product rendering, animations, and page interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileNav();
    initScrollAnimations();
    initFooterYear();

    // Page-specific initialization
    if (document.getElementById('featuredProducts')) {
        renderFeaturedProducts();
    }
    if (document.getElementById('dealsGrid')) {
        renderDeals();
    }
    if (document.getElementById('productsListingGrid')) {
        initProductsPage();
    }
    if (document.getElementById('productDetailContainer')) {
        initProductDetail();
    }
});

/* ============================================
   NAVBAR
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const searchToggle = document.getElementById('searchToggleBtn');
    const mobileSearch = document.getElementById('mobileSearchBar');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (mobileSearch) mobileSearch.classList.remove('active');
        });
    }

    // Search toggle
    if (searchToggle) {
        searchToggle.addEventListener('click', () => {
            if (mobileSearch) {
                mobileSearch.classList.toggle('active');
                if (mobileSearch.classList.contains('active')) {
                    mobileSearch.querySelector('input').focus();
                }
            }
        });
    }

    // Close menu on link click
    if (navLinks) {
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

/* ============================================
   MOBILE BOTTOM NAV
   ============================================ */
function initMobileNav() {
    const bottomNav = document.getElementById('mobileBottomNav');
    const whatsappSticky = document.getElementById('whatsappSticky');

    if (!bottomNav || !whatsappSticky) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Hide/show bottom nav on scroll
        if (currentScroll > lastScroll && currentScroll > 200) {
            bottomNav.style.transform = 'translateY(100%)';
            whatsappSticky.style.bottom = '20px';
        } else {
            bottomNav.style.transform = 'translateY(0)';
            whatsappSticky.style.bottom = '90px';
        }
        lastScroll = currentScroll;
    });

    // Set active state
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    bottomNav.querySelectorAll('.bottom-nav-item').forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        } else if (href !== '#' && !href.startsWith('tel:') && !href.startsWith('https://wa.me')) {
            item.classList.remove('active');
        }
    });
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation class to elements
    const animateElements = document.querySelectorAll(
        '.category-card, .product-card, .deal-card, .testimonial-card, .value-card, .trade-in-card'
    );
    animateElements.forEach((el, i) => {
        el.classList.add('animate-on-scroll');
        el.style.transitionDelay = `${i * 0.05}s`;
        observer.observe(el);
    });
}

/* ============================================
   FOOTER YEAR
   ============================================ */
function initFooterYear() {
    const yearEl = document.getElementById('footerYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ============================================
   RENDER PRODUCT CARD
   ============================================ */
function createProductCard(product) {
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

    return `
        <div class="product-card" id="product-${product.id}">
            ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'hot' ? '🔥 Hot' : product.badge === 'new' ? '✨ New' : `${discount}% Off`}</span>` : ''}
            <a href="product-detail.html?id=${product.id}" class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </a>
            <div class="product-info">
                <span class="product-brand">${product.brand === 'accessories' ? 'Accessories' : product.brand}</span>
                <a href="product-detail.html?id=${product.id}">
                    <h3 class="product-name">${product.name}</h3>
                </a>
                <p class="product-specs">${product.shortSpecs}</p>
                <div class="product-price">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <a href="${getWhatsAppLink(product)}" class="btn btn-whatsapp btn-sm" target="_blank">
                        <i class="fab fa-whatsapp"></i> Order
                    </a>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-outline btn-sm">
                        Details
                    </a>
                </div>
            </div>
        </div>
    `;
}

/* ============================================
   FEATURED PRODUCTS (Homepage)
   ============================================ */
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = getFeaturedProducts();
    container.innerHTML = featured.map(createProductCard).join('');

    // Re-init animations
    setTimeout(initScrollAnimations, 100);
}

/* ============================================
   HOT DEALS (Homepage)
   ============================================ */
function renderDeals() {
    const container = document.getElementById('dealsGrid');
    if (!container) return;

    const deals = getDealProducts().slice(0, 4);
    container.innerHTML = deals.map(product => {
        const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
        return `
            <a href="product-detail.html?id=${product.id}" class="deal-card" id="deal-${product.id}">
                <div class="deal-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="deal-info">
                    ${discount ? `<span class="deal-badge">${discount}% OFF</span>` : ''}
                    <h3 class="deal-name">${product.name}</h3>
                    <p class="deal-specs">${product.shortSpecs}</p>
                    <div class="deal-price">
                        <span class="price-current">${formatPrice(product.price)}</span>
                        ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                    </div>
                    <div class="deal-actions">
                        <span class="btn btn-whatsapp btn-sm">
                            <i class="fab fa-whatsapp"></i> Order Now
                        </span>
                    </div>
                </div>
            </a>
        `;
    }).join('');

    setTimeout(initScrollAnimations, 100);
}

/* ============================================
   PRODUCTS PAGE
   ============================================ */
function initProductsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const initialBrand = urlParams.get('brand') || 'all';
    const initialSearch = urlParams.get('search') || '';

    // Set initial values
    const searchInput = document.getElementById('productsSearch');
    if (searchInput && initialSearch) {
        searchInput.value = initialSearch;
    }

    // Set active chip
    setActiveChip(initialBrand);

    // Render products
    renderProductsList(initialBrand, initialSearch);

    // Brand filter chips
    document.querySelectorAll('.filter-chip[data-brand]').forEach(chip => {
        chip.addEventListener('click', () => {
            const brand = chip.dataset.brand;
            setActiveChip(brand);
            renderProductsList(brand, searchInput ? searchInput.value : '');
        });
    });

    // Search
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const activeBrand = document.querySelector('.filter-chip.active')?.dataset.brand || 'all';
                renderProductsList(activeBrand, searchInput.value);
            }, 300);
        });
    }

    // Price filter
    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) {
        priceFilter.addEventListener('change', () => {
            const activeBrand = document.querySelector('.filter-chip.active')?.dataset.brand || 'all';
            renderProductsList(activeBrand, searchInput ? searchInput.value : '');
        });
    }

    // Storage filter
    const storageFilter = document.getElementById('storageFilter');
    if (storageFilter) {
        storageFilter.addEventListener('change', () => {
            const activeBrand = document.querySelector('.filter-chip.active')?.dataset.brand || 'all';
            renderProductsList(activeBrand, searchInput ? searchInput.value : '');
        });
    }
}

function setActiveChip(brand) {
    document.querySelectorAll('.filter-chip[data-brand]').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.brand === brand);
    });
}

function renderProductsList(brand, search) {
    const container = document.getElementById('productsListingGrid');
    const countEl = document.getElementById('productsCount');
    const priceFilter = document.getElementById('priceFilter');
    const storageFilter = document.getElementById('storageFilter');

    if (!container) return;

    const products = filterProducts({
        brand: brand,
        search: search,
        priceRange: priceFilter ? priceFilter.value : null,
        storage: storageFilter ? storageFilter.value : null
    });

    if (countEl) {
        countEl.textContent = `${products.length} product${products.length !== 1 ? 's' : ''} found`;
    }

    if (products.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search term</p>
            </div>
        `;
        return;
    }

    container.innerHTML = products.map(createProductCard).join('');
    setTimeout(initScrollAnimations, 100);
}

/* ============================================
   PRODUCT DETAIL PAGE
   ============================================ */
function initProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = getProductById(productId);
    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    renderProductDetail(product);
}

function renderProductDetail(product) {
    const container = document.getElementById('productDetailContainer');
    if (!container) return;

    // Update page title
    document.title = `${product.name} — Real Phones Uganda`;

    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
    const specsHtml = Object.entries(product.specs)
        .filter(([key, val]) => val && val !== '-')
        .map(([key, val]) => `
            <div class="spec-item">
                <span class="spec-label">${key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <span class="spec-value">${val}</span>
            </div>
        `).join('');

    const starsHtml = Array(5).fill(0).map((_, i) => {
        if (i < Math.floor(product.rating)) return '<i class="fas fa-star"></i>';
        if (i < product.rating) return '<i class="fas fa-star-half-alt"></i>';
        return '<i class="far fa-star"></i>';
    }).join('');

    container.innerHTML = `
        <a href="products.html" class="back-link"><i class="fas fa-arrow-left"></i> Back to Phones</a>
        <div class="product-detail-grid">
            <div class="product-gallery">
                <div class="gallery-main">
                    <img src="${product.image}" alt="${product.name}" id="galleryMainImg">
                </div>
                <div class="gallery-thumbs">
                    ${product.images.map((img, i) => `
                        <div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="changeGalleryImage('${img}', this)">
                            <img src="${img}" alt="${product.name} view ${i + 1}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="detail-info">
                <span class="detail-brand">${product.brand === 'accessories' ? 'Accessories' : product.brand}</span>
                <h1 class="detail-name">${product.name}</h1>
                <div class="detail-rating">
                    ${starsHtml}
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="detail-price">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                    ${discount ? `<span class="product-badge badge-sale" style="position:static;margin-left:8px;">${discount}% OFF</span>` : ''}
                </div>
                <div class="availability ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    <i class="fas fa-${product.inStock ? 'check-circle' : 'times-circle'}"></i>
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </div>
                <p class="detail-description">${product.description}</p>
                <h3 class="specs-title">Specifications</h3>
                <div class="specs-grid">
                    ${specsHtml}
                </div>
                <div class="detail-actions">
                    <a href="${getWhatsAppLink(product)}" class="btn btn-whatsapp btn-lg" target="_blank">
                        <i class="fab fa-whatsapp"></i> Order on WhatsApp
                    </a>
                    <a href="${getCallLink()}" class="btn btn-call btn-lg">
                        <i class="fas fa-phone"></i> Call Now
                    </a>
                </div>
            </div>
        </div>
    `;
}

function changeGalleryImage(src, thumbEl) {
    document.getElementById('galleryMainImg').src = src;
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
}

// Make globally available
window.changeGalleryImage = changeGalleryImage;
