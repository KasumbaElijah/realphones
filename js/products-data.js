/**
 * Real Phones (RP) — Products Database
 * Easy to update: Just add/edit products in this file
 */

const PRODUCTS = [
    // ============ iPHONES ============
    {
        id: 'iphone-15-pro-max',
        name: 'iPhone 15 Pro Max',
        brand: 'iphone',
        category: 'smartphones',
        price: 5200000,
        oldPrice: 5800000,
        image: 'images/products/iphone-15-pro-max.png',
        images: ['images/products/iphone-15-pro-max.png'],
        badge: 'hot',
        specs: {
            ram: '8GB',
            storage: '256GB',
            battery: '4441 mAh',
            camera: '48MP + 12MP + 12MP',
            display: '6.7" Super Retina XDR',
            processor: 'A17 Pro Chip',
            os: 'iOS 17'
        },
        shortSpecs: '256GB • 48MP Camera',
        description: 'The iPhone 15 Pro Max features a titanium design, the powerful A17 Pro chip, and an advanced camera system. Experience the ultimate iPhone with ProMotion display and USB-C.',
        inStock: true,
        featured: true,
        deal: true,
        rating: 4.9,
        reviews: 156
    },
    {
        id: 'iphone-15',
        name: 'iPhone 15',
        brand: 'iphone',
        category: 'smartphones',
        price: 3500000,
        oldPrice: 3900000,
        image: 'images/products/iphone-15-pro-max.png',
        images: ['images/products/iphone-15-pro-max.png'],
        badge: 'new',
        specs: {
            ram: '6GB',
            storage: '128GB',
            battery: '3877 mAh',
            camera: '48MP + 12MP',
            display: '6.1" Super Retina XDR',
            processor: 'A16 Bionic',
            os: 'iOS 17'
        },
        shortSpecs: '128GB • 48MP Camera',
        description: 'iPhone 15 brings the Dynamic Island, a 48MP main camera, and USB-C to the standard iPhone. Beautiful ceramic shield front with aluminum design.',
        inStock: true,
        featured: true,
        deal: false,
        rating: 4.8,
        reviews: 102
    },
    {
        id: 'iphone-14',
        name: 'iPhone 14',
        brand: 'iphone',
        category: 'smartphones',
        price: 2800000,
        oldPrice: 3200000,
        image: 'images/products/iphone-15-pro-max.png',
        images: ['images/products/iphone-15-pro-max.png'],
        badge: 'sale',
        specs: {
            ram: '6GB',
            storage: '128GB',
            battery: '3279 mAh',
            camera: '12MP + 12MP',
            display: '6.1" Super Retina XDR',
            processor: 'A15 Bionic',
            os: 'iOS 16'
        },
        shortSpecs: '128GB • 12MP Camera',
        description: 'iPhone 14 with amazing camera capabilities, crash detection, and Emergency SOS via satellite. A powerful smartphone at a great price.',
        inStock: true,
        featured: false,
        deal: true,
        rating: 4.7,
        reviews: 234
    },
    {
        id: 'iphone-13',
        name: 'iPhone 13',
        brand: 'iphone',
        category: 'smartphones',
        price: 2200000,
        oldPrice: 2600000,
        image: 'images/products/iphone-15-pro-max.png',
        images: ['images/products/iphone-15-pro-max.png'],
        badge: 'sale',
        specs: {
            ram: '4GB',
            storage: '128GB',
            battery: '3240 mAh',
            camera: '12MP + 12MP',
            display: '6.1" Super Retina XDR',
            processor: 'A15 Bionic',
            os: 'iOS 15'
        },
        shortSpecs: '128GB • 12MP Camera',
        description: 'iPhone 13 features A15 Bionic chip, advanced dual-camera system, and Cinematic mode. Great value for an Apple smartphone.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.6,
        reviews: 312
    },

    // ============ SAMSUNG ============
    {
        id: 'samsung-s24-ultra',
        name: 'Samsung Galaxy S24 Ultra',
        brand: 'samsung',
        category: 'smartphones',
        price: 4800000,
        oldPrice: 5500000,
        image: 'images/products/samsung-s24-ultra.png',
        images: ['images/products/samsung-s24-ultra.png'],
        badge: 'hot',
        specs: {
            ram: '12GB',
            storage: '256GB',
            battery: '5000 mAh',
            camera: '200MP + 50MP + 12MP + 10MP',
            display: '6.8" Dynamic AMOLED 2X',
            processor: 'Snapdragon 8 Gen 3',
            os: 'Android 14'
        },
        shortSpecs: '12GB RAM • 200MP Camera',
        description: 'The Galaxy S24 Ultra features Galaxy AI, a built-in S Pen, titanium frame, and the most powerful processor. Capture stunning photos with the 200MP camera.',
        inStock: true,
        featured: true,
        deal: true,
        rating: 4.9,
        reviews: 189
    },
    {
        id: 'samsung-s24',
        name: 'Samsung Galaxy S24',
        brand: 'samsung',
        category: 'smartphones',
        price: 3200000,
        oldPrice: 3600000,
        image: 'images/products/samsung-s24-ultra.png',
        images: ['images/products/samsung-s24-ultra.png'],
        badge: 'new',
        specs: {
            ram: '8GB',
            storage: '128GB',
            battery: '4000 mAh',
            camera: '50MP + 12MP + 10MP',
            display: '6.2" Dynamic AMOLED 2X',
            processor: 'Exynos 2400',
            os: 'Android 14'
        },
        shortSpecs: '8GB RAM • 50MP Camera',
        description: 'Samsung Galaxy S24 with Galaxy AI features, beautiful AMOLED display, and powerful triple camera system. The compact flagship.',
        inStock: true,
        featured: true,
        deal: false,
        rating: 4.7,
        reviews: 134
    },
    {
        id: 'samsung-a54',
        name: 'Samsung Galaxy A54 5G',
        brand: 'samsung',
        category: 'smartphones',
        price: 1650000,
        oldPrice: 1900000,
        image: 'images/products/samsung-s24-ultra.png',
        images: ['images/products/samsung-s24-ultra.png'],
        badge: 'sale',
        specs: {
            ram: '8GB',
            storage: '128GB',
            battery: '5000 mAh',
            camera: '50MP + 12MP + 5MP',
            display: '6.4" Super AMOLED',
            processor: 'Exynos 1380',
            os: 'Android 13'
        },
        shortSpecs: '8GB RAM • 5000mAh',
        description: 'Samsung Galaxy A54 5G delivers premium features at a mid-range price. Water-resistant design, long battery life, and impressive camera.',
        inStock: true,
        featured: false,
        deal: true,
        rating: 4.5,
        reviews: 267
    },
    {
        id: 'samsung-a34',
        name: 'Samsung Galaxy A34',
        brand: 'samsung',
        category: 'smartphones',
        price: 1200000,
        oldPrice: null,
        image: 'images/products/samsung-s24-ultra.png',
        images: ['images/products/samsung-s24-ultra.png'],
        badge: null,
        specs: {
            ram: '6GB',
            storage: '128GB',
            battery: '5000 mAh',
            camera: '48MP + 8MP + 5MP',
            display: '6.6" Super AMOLED',
            processor: 'Dimensity 1080',
            os: 'Android 13'
        },
        shortSpecs: '6GB RAM • 5000mAh',
        description: 'Galaxy A34 brings Super AMOLED display quality, 5G connectivity, and a versatile triple camera setup at an affordable price.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.4,
        reviews: 198
    },

    // ============ TECNO ============
    {
        id: 'tecno-camon-20-premier',
        name: 'Tecno Camon 20 Premier',
        brand: 'tecno',
        category: 'smartphones',
        price: 1400000,
        oldPrice: 1700000,
        image: 'images/products/tecno-camon-20.png',
        images: ['images/products/tecno-camon-20.png'],
        badge: 'hot',
        specs: {
            ram: '8GB',
            storage: '256GB',
            battery: '5000 mAh',
            camera: '50MP + 50MP + 2MP',
            display: '6.67" AMOLED',
            processor: 'Dimensity 8050',
            os: 'Android 13'
        },
        shortSpecs: '8GB RAM • 256GB • AMOLED',
        description: 'Tecno Camon 20 Premier with flagship-level camera quality, stunning AMOLED display, and super-fast charging. The best Tecno experience.',
        inStock: true,
        featured: true,
        deal: true,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 'tecno-camon-20',
        name: 'Tecno Camon 20',
        brand: 'tecno',
        category: 'smartphones',
        price: 850000,
        oldPrice: 950000,
        image: 'images/products/tecno-camon-20.png',
        images: ['images/products/tecno-camon-20.png'],
        badge: 'new',
        specs: {
            ram: '8GB',
            storage: '128GB',
            battery: '5000 mAh',
            camera: '64MP + 2MP',
            display: '6.67" IPS',
            processor: 'Helio G85',
            os: 'Android 13'
        },
        shortSpecs: '8GB RAM • 64MP Camera',
        description: 'Tecno Camon 20 with impressive camera capabilities, large display, and all-day battery life. Perfect for photography lovers.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.4,
        reviews: 156
    },
    {
        id: 'tecno-spark-10-pro',
        name: 'Tecno Spark 10 Pro',
        brand: 'tecno',
        category: 'smartphones',
        price: 620000,
        oldPrice: 720000,
        image: 'images/products/tecno-camon-20.png',
        images: ['images/products/tecno-camon-20.png'],
        badge: 'sale',
        specs: {
            ram: '8GB',
            storage: '128GB',
            battery: '5000 mAh',
            camera: '50MP + 2MP',
            display: '6.6" IPS',
            processor: 'Helio G88',
            os: 'Android 13'
        },
        shortSpecs: '8GB RAM • 5000mAh',
        description: 'Tecno Spark 10 Pro offers incredible value with 8GB RAM, 128GB storage, and a massive battery. Great performance at a budget price.',
        inStock: true,
        featured: false,
        deal: true,
        rating: 4.3,
        reviews: 289
    },
    {
        id: 'tecno-pop-7',
        name: 'Tecno Pop 7',
        brand: 'tecno',
        category: 'smartphones',
        price: 350000,
        oldPrice: null,
        image: 'images/products/tecno-camon-20.png',
        images: ['images/products/tecno-camon-20.png'],
        badge: null,
        specs: {
            ram: '2GB',
            storage: '64GB',
            battery: '5000 mAh',
            camera: '8MP + 0.3MP',
            display: '6.6" IPS',
            processor: 'Helio A22',
            os: 'Android 12 Go'
        },
        shortSpecs: '2GB RAM • 64GB',
        description: 'Tecno Pop 7 is the ultimate budget smartphone with a massive battery, large display, and dual SIM support. Perfect for everyday use.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.1,
        reviews: 410
    },

    // ============ INFINIX ============
    {
        id: 'infinix-note-30-pro',
        name: 'Infinix Note 30 Pro',
        brand: 'infinix',
        category: 'smartphones',
        price: 1100000,
        oldPrice: 1300000,
        image: 'images/products/infinix-note-30.png',
        images: ['images/products/infinix-note-30.png'],
        badge: 'hot',
        specs: {
            ram: '8GB',
            storage: '256GB',
            battery: '5000 mAh',
            camera: '108MP + 2MP + 2MP',
            display: '6.67" AMOLED',
            processor: 'Helio G99',
            os: 'Android 13'
        },
        shortSpecs: '8GB RAM • 108MP • AMOLED',
        description: 'Infinix Note 30 Pro with stunning 108MP camera, vibrant AMOLED display, and wireless charging. Premium features at a mid-range price.',
        inStock: true,
        featured: true,
        deal: false,
        rating: 4.5,
        reviews: 112
    },
    {
        id: 'infinix-note-30',
        name: 'Infinix Note 30',
        brand: 'infinix',
        category: 'smartphones',
        price: 750000,
        oldPrice: 850000,
        image: 'images/products/infinix-note-30.png',
        images: ['images/products/infinix-note-30.png'],
        badge: 'new',
        specs: {
            ram: '8GB',
            storage: '128GB',
            battery: '5000 mAh',
            camera: '64MP + 2MP',
            display: '6.78" IPS',
            processor: 'Helio G99',
            os: 'Android 13'
        },
        shortSpecs: '8GB RAM • 64MP Camera',
        description: 'Infinix Note 30 delivers smooth performance with Helio G99, a large display, and long-lasting battery. Excellent value for money.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.4,
        reviews: 178
    },
    {
        id: 'infinix-hot-30i',
        name: 'Infinix Hot 30i',
        brand: 'infinix',
        category: 'smartphones',
        price: 450000,
        oldPrice: 520000,
        image: 'images/products/infinix-note-30.png',
        images: ['images/products/infinix-note-30.png'],
        badge: 'sale',
        specs: {
            ram: '4GB',
            storage: '128GB',
            battery: '5000 mAh',
            camera: '13MP + AI',
            display: '6.6" IPS',
            processor: 'Unisoc T606',
            os: 'Android 12'
        },
        shortSpecs: '4GB RAM • 128GB',
        description: 'Infinix Hot 30i brings large storage, all-day battery, and a vibrant display to the budget segment. Great for students and first-time smartphone users.',
        inStock: true,
        featured: false,
        deal: true,
        rating: 4.2,
        reviews: 345
    },
    {
        id: 'infinix-smart-7',
        name: 'Infinix Smart 7',
        brand: 'infinix',
        category: 'smartphones',
        price: 380000,
        oldPrice: null,
        image: 'images/products/infinix-note-30.png',
        images: ['images/products/infinix-note-30.png'],
        badge: null,
        specs: {
            ram: '3GB',
            storage: '64GB',
            battery: '5000 mAh',
            camera: '13MP + AI',
            display: '6.6" IPS',
            processor: 'Helio A22',
            os: 'Android 12 Go'
        },
        shortSpecs: '3GB RAM • 64GB',
        description: 'Infinix Smart 7 is an affordable smartphone with a large battery and decent camera. Perfect for basic smartphone needs.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.0,
        reviews: 276
    },

    // ============ ACCESSORIES ============
    {
        id: 'airpods-pro',
        name: 'Apple AirPods Pro (2nd Gen)',
        brand: 'accessories',
        category: 'accessories',
        price: 850000,
        oldPrice: 1000000,
        image: 'images/products/accessories.png',
        images: ['images/products/accessories.png'],
        badge: 'hot',
        specs: {
            ram: '-',
            storage: '-',
            battery: '6h + 30h with case',
            camera: '-',
            display: '-',
            processor: 'H2 Chip',
            os: 'iOS Compatible'
        },
        shortSpecs: 'Active Noise Cancellation',
        description: 'AirPods Pro with Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio. Dust, sweat, and water resistant.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.8,
        reviews: 98
    },
    {
        id: 'power-bank-20000',
        name: 'Power Bank 20,000mAh',
        brand: 'accessories',
        category: 'accessories',
        price: 120000,
        oldPrice: 150000,
        image: 'images/products/accessories.png',
        images: ['images/products/accessories.png'],
        badge: 'sale',
        specs: {
            ram: '-',
            storage: '-',
            battery: '20000 mAh',
            camera: '-',
            display: 'LED Indicator',
            processor: '-',
            os: 'Universal'
        },
        shortSpecs: '20,000mAh • Fast Charge',
        description: 'High-capacity 20,000mAh power bank with fast charging support. Charge multiple devices on the go with dual USB ports.',
        inStock: true,
        featured: false,
        deal: true,
        rating: 4.3,
        reviews: 187
    },
    {
        id: 'phone-case-universal',
        name: 'Premium Phone Case',
        brand: 'accessories',
        category: 'accessories',
        price: 35000,
        oldPrice: null,
        image: 'images/products/accessories.png',
        images: ['images/products/accessories.png'],
        badge: null,
        specs: {
            ram: '-',
            storage: '-',
            battery: '-',
            camera: '-',
            display: '-',
            processor: '-',
            os: 'Universal Fit'
        },
        shortSpecs: 'Shockproof • Premium',
        description: 'Premium shockproof phone case available for various phone models. Slim design with raised bezels for camera and screen protection.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.2,
        reviews: 543
    },
    {
        id: 'usb-c-cable',
        name: 'USB-C Fast Charging Cable',
        brand: 'accessories',
        category: 'accessories',
        price: 25000,
        oldPrice: null,
        image: 'images/products/accessories.png',
        images: ['images/products/accessories.png'],
        badge: null,
        specs: {
            ram: '-',
            storage: '-',
            battery: '-',
            camera: '-',
            display: '-',
            processor: '-',
            os: 'Universal'
        },
        shortSpecs: '1.5m • Fast Charging',
        description: 'High-quality USB-C fast charging cable, 1.5 meters long. Durable braided nylon design with fast data transfer support.',
        inStock: true,
        featured: false,
        deal: false,
        rating: 4.1,
        reviews: 890
    }
];

/**
 * Format price in UGX
 */
function formatPrice(amount) {
    return 'UGX ' + amount.toLocaleString('en-US');
}

/**
 * Get product by ID
 */
function getProductById(id) {
    return PRODUCTS.find(p => p.id === id);
}

/**
 * Get featured products
 */
function getFeaturedProducts() {
    return PRODUCTS.filter(p => p.featured);
}

/**
 * Get deal products
 */
function getDealProducts() {
    return PRODUCTS.filter(p => p.deal);
}

/**
 * Filter products
 */
function filterProducts({ brand, search, priceRange, storage }) {
    let filtered = [...PRODUCTS];

    if (brand && brand !== 'all') {
        filtered = filtered.filter(p => p.brand === brand);
    }

    if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.shortSpecs.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
    }

    if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        filtered = filtered.filter(p => {
            if (max) return p.price >= min && p.price <= max;
            return p.price >= min;
        });
    }

    if (storage && storage !== 'all') {
        filtered = filtered.filter(p =>
            p.specs.storage.toLowerCase().includes(storage.toLowerCase())
        );
    }

    return filtered;
}

/**
 * Get WhatsApp order link
 */
function getWhatsAppLink(product) {
    const message = `Hi Real Phones! I'm interested in the ${product.name} at ${formatPrice(product.price)}. Is it available?`;
    return `https://wa.me/256703611288?text=${encodeURIComponent(message)}`;
}

/**
 * Get call link
 */
function getCallLink() {
    return 'tel:+256703611288';
}
