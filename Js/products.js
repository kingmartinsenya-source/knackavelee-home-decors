// Product catalogue
const PRODUCTS = [
    { id: 1, name: "Stoneware Mug", category: "Kitchen", price: 20, hue: 24, featured: true, description: "Hand-glazed, holds 350ml. Dishwasher safe.", image: "images/Stoneware mug.jpg" },
    { id: 2, name: "Linen Tea Towel Set", category: "Kitchen", price: 22, hue: 140, featured: false, description: "Set of three, stonewashed for softness.", image: "images/Linen Tea towell set.jpg" },
    { id: 3, name: "Oak Serving Board", category: "Kitchen", price: 45, hue: 32, featured: true, description: "Solid oak, finished with food-safe oil.", image: "images/Oakservin board.jpg" },
    { id: 4, name: "Cast Iron Skillet", category: "Kitchen", price: 58, hue: 210, featured: false, description: "Pre-seasoned 26cm pan for every hob.", image: "images/Cast iron  Skillet.jpg" },
    { id: 5, name: "Wool Throw Blanket", category: "Living", price: 89, hue: 10, featured: true, description: "Merino blend, 130 × 170cm.", image: "images/Wool throw Blanket.jpg" },
    { id: 6, name: "Ceramic Table Lamp", category: "Living", price: 120, hue: 45, featured: false, description: "Warm textured base with a linen shade.", image: "images/Ceramic table lamp.jpg" },
    { id: 7, name: "Rattan Basket", category: "Living", price: 34, hue: 38, featured: false, description: "Handwoven storage for blankets or toys.", image: "images/Ratten Basket.jpg" },
    { id: 8, name: "Soy Wax Candle", category: "Living", price: 26, hue: 330, featured: true, description: "Fig & cedar scent, 45 hour burn time.", image: "images/Soywax candel.jpg" },
    { id: 9, name: "Cotton Bath Towel", category: "Bath", price: 29, hue: 190, featured: false, description: "600gsm Turkish cotton, quick drying.", image: "images/Cotton bath towel.jpg" },
    { id: 10, name: "Marble Soap Dish", category: "Bath", price: 19, hue: 260, featured: false, description: "Polished marble with drainage grooves.", image: "images/Marble soap dish.jpg" },
    { id: 11, name: "Bamboo Bath Mat", category: "Bath", price: 38, hue: 90, featured: false, description: "Slatted, water resistant and fold-away.", image: "images/Bamboo Bath mat.jpg" },
    // Each product has its own ID, name, category, price, description and image.

    { id: 12, name: "Terracotta Planter", category: "Garden", price: 32, hue: 16, featured: false, description: "Unglazed 20cm pot with saucer.", image: "images/Terracotta Planter.jpg" },
    { id: 13, name: "Brass Watering Can", category: "Garden", price: 64, hue: 50, featured: true, description: "Long spout for precise indoor watering.", image: "images/Brass watering can.jpg" },
    { id: 14, name: "Herb Seed Kit", category: "Garden", price: 15, hue: 110, featured: false, description: "Basil, thyme, parsley and chives.", image: "images/Herb seed Kit.jpg" } 
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
    return "$" + n.toFixed(2);
}

// Builds the image area for a product card.
function productMedia(p) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
    }

    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

// Builds the full HTML for one product card.
function productCard(p) {
    return `
        <article class="card">
            <div class="card-media">${productMedia(p)}</div>
            <div class="card-body">
                <p class="card-cat">${p.category}</p>
                <h3 class="card-title">${p.name}</h3>
                <p class="card-desc">${p.description}</p>
                <div class="card-foot">
                    <span class="price">${formatPrice(p.price)}</span>
                    <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
                </div>
            </div>
        </article>`;
}



