// cart.js

// Global cart variable
let cart = [];

// Initialize cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem("cartData");
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            console.error("Error parsing cart data from localStorage", e);
            cart = [];
        }
    }
    return cart;
}

// Save the current cart state to localStorage
function saveCart() {
    localStorage.setItem("cartData", JSON.stringify(cart));
}

// Add item to cart
function addToCart(itemName, price) {
    loadCart(); // Ensure cart is in sync before modification
    const existing = cart.find(item => item.name === itemName);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name: itemName, price: parseFloat(price), quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
}

// Remove item from cart
function removeFromCart(itemName) {
    loadCart(); // Sync before modification
    cart = cart.filter(item => item.name !== itemName);
    saveCart();
    updateCartUI();
}

// Update cart display (only on pages where cart UI exists)
function updateCartUI() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalEl = document.getElementById("cart-total");

    // Only run if the cart UI elements are on the current page
    if (cartItemsContainer && cartTotalEl) {
        let total = 0;
        cartItemsContainer.innerHTML = ""; // Clear current display

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = "<li>Cart is empty</li>";
        } else {
            cart.forEach(item => {
                total += item.price * item.quantity;
                const li = document.createElement("li");
                li.innerHTML = `
                    ${item.name} - ₹${item.price.toFixed(2)} x ${item.quantity}
                    <button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button>
                `;
                cartItemsContainer.appendChild(li);
            });
        }
        cartTotalEl.textContent = "Total: ₹" + total.toFixed(2);
    }
}

// Initialize cart display when the main page loads
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCartUI();
});