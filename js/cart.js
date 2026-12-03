// Cart logic, shared by index.html and shop.html.
// The cart is saved in localStorage so it stays the same when you
// move between the landing page and the shop page.

let cart = [];

// Load the saved cart (if any)
function loadCart() {
    try {
        cart = JSON.parse(localStorage.getItem("angienestage-cart")) || [];
    } catch (e) {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem("angienestage-cart", JSON.stringify(cart));
}

// Update cart drawer and counter
function updateCartUI() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-msg">Your cart is currently empty.</p>`;
        return;
    }

    cartItems.innerHTML = cart.map((item) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <small>$${item.price.toFixed(2)} each</small>
            </div>
            <div class="cart-item-controls">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

// Open / close the cart drawer
function toggleCart() {
    document.getElementById("cart-drawer").classList.toggle("open");
    document.getElementById("cart-overlay").classList.toggle("open");
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you for your order! Proceeding to payment....");
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Add a product to the cart
function addToCart(id) {
    const product = products.find((p) => p.id === id);
    const existing = cart.find((item) => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartUI();
}

// Change quantity with the + and - buttons
function changeQuantity(id, change) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter((i) => i.id !== id);
    }
    saveCart();
    updateCartUI();
}

// Show the saved cart as soon as the page opens
loadCart();
updateCartUI();
