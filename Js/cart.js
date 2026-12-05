// Shared cart logic
// The cart is saved in the browser so it remains after refreshing.

const CART_KEY = "knackavelee-home-cart";

const Cart = {
    items() {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY)) || {};
        } catch {
            return {};
        }
    },

    save(items) {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
        renderCart();
    },

    add(id) {
        const items = this.items();
        items[id] = (items[id] || 0) + 1;
        this.save(items);
    },

    setQty(id, qty) {
        const items = this.items();

        if (qty <= 0) {
            delete items[id];
        } else {
            items[id] = qty;
        }

        this.save(items);
    },

    count() {
        return Object.values(this.items())
            .reduce((total, quantity) => total + quantity, 0);
    }
};


// Display cart contents on the website
function renderCart() {
    const items = Cart.items();

    // Update the cart number
    document.querySelectorAll("[data-cart-count]").forEach(badge => {
        badge.textContent = Cart.count();
    });

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    // Find the products currently in the cart
    const entries = Object.entries(items)
        .map(([id, qty]) => ({
            product: PRODUCTS.find(p => p.id === Number(id)),
            qty
        }))
        .filter(entry => entry.product);

    // Show an empty message when there are no products
    if (entries.length === 0) {
        cartItems.innerHTML = `
            <li class="cart-empty">Your cart is empty.</li>
        `;
        cartTotal.textContent = formatPrice(0);
        return;
    }

    // Display each product
    cartItems.innerHTML = entries.map(({ product, qty }) => `
        <li class="cart-item">
            <div class="cart-thumb">
                ${productMedia(product)}
            </div>

            <div class="cart-info">
                <strong>${product.name}</strong>
                <span>${formatPrice(product.price)}</span>

                <div class="qty">
                    <button data-qty="${product.id}" data-change="-1">−</button>
                    <span>${qty}</span>
                    <button data-qty="${product.id}" data-change="1">+</button>
                </div>
            </div>
        </li>
    `).join("");

    // Calculate the total
    const total = entries.reduce(
        (sum, entry) => sum + entry.product.price * entry.qty,
        0
    );

    cartTotal.textContent = formatPrice(total);
}


// Handle cart buttons and other interactions
document.addEventListener("click", event => {

    // Add a product to the cart
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
        Cart.add(Number(addButton.dataset.add));
        toast("Added to your cart!");
    }

    // Increase or decrease product quantity
    const qtyButton = event.target.closest("[data-qty]");

    if (qtyButton) {
        const id = Number(qtyButton.dataset.qty);
        const change = Number(qtyButton.dataset.change);
        const currentQty = Cart.items()[id] || 0;

        Cart.setQty(id, currentQty + change);
    }

    // Open or close the cart
    if (event.target.closest("[data-cart-open]")) {
        document.body.classList.add("cart-open");
        document.getElementById("cart").setAttribute("aria-hidden", "false");
    }

    if (event.target.closest("[data-cart-close]")) {
        document.body.classList.remove("cart-open");
        document.getElementById("cart").setAttribute("aria-hidden", "true");
    }

});


// Show a notification message
function toast(message) {
    const notice = document.createElement("div");

    notice.className = "toast";
    notice.textContent = message;

    document.body.appendChild(notice);

    requestAnimationFrame(() => {
        notice.classList.add("show");
    });

    setTimeout(() => {
        notice.remove();
    }, 1800);
}


// Handle checkout
document.addEventListener("click", event => {
    const checkoutButton = event.target.closest("[data-checkout]");

    if (checkoutButton) {
        const items = Cart.items();

        if (Object.keys(items).length === 0) {
            toast("Your cart is empty!");
            return;
        }

        Cart.save({});
        document.body.classList.remove("cart-open");

        const cart = document.getElementById("cart");
        if (cart) {
            cart.setAttribute("aria-hidden", "true");
        }

        toast("Thank you for shopping with us!");
    }
});

// Keep the cart updated across browser tabs
window.addEventListener("storage", event => {
    if (event.key === CART_KEY) {
        renderCart();
    }
});

// Display the cart when the page loads
document.addEventListener("DOMContentLoaded", () => {
    renderCart();
});


