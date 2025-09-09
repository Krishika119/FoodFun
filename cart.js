// Initialize cart from localStorage or as an empty array
let cart = JSON.parse(localStorage.getItem('foodFunCart')) || [];

// Function to save cart to local storage
function saveCart() {
    localStorage.setItem('foodFunCart', JSON.stringify(cart));
}

// Function to update all parts of the cart UI
function updateCartUI() {
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCountElement = document.getElementById('cart-count');

    // If any element is not found, exit to avoid errors on other pages
    if (!cartItemsElement || !cartTotalElement || !cartCountElement) {
        return;
    }

    cartItemsElement.innerHTML = ''; // Clear current items
    let total = 0;
    
    // Populate cart with current items
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} (₹${item.price.toFixed(2)})</span>
            <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItemsElement.appendChild(li);
        total += item.price;
    });

    cartTotalElement.textContent = `Total: ₹${total.toFixed(2)}`;
    cartCountElement.textContent = cart.length; // Update the item count badge
    saveCart();
}

// Function to add an item to the cart
function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    
    // Briefly show the cart when an item is added
    const cartContainer = document.getElementById('shopping-cart');
    if (cartContainer) {
        cartContainer.style.display = 'block';
        cartContainer.classList.add('active');
        // Hide it after 2.5 seconds
        setTimeout(() => {
            cartContainer.style.display = 'none';
            cartContainer.classList.remove('active');
        }, 2500);
    }
}

// Function to remove an item from the cart by its index
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Function to toggle cart visibility
function toggleCart() {
    const cartContainer = document.getElementById('shopping-cart');
    if (cartContainer) {
        const isActive = cartContainer.classList.toggle('active');
        cartContainer.style.display = isActive ? 'block' : 'none';
    }
}

// Initial UI update when the page is loaded
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});