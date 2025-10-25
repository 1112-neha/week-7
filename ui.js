// ui.js
import { calculateTotal, removeFromCart, cart } from './cart.js';

export function updateCartUI(cartData) {
    const cartItemsDiv = document.getElementById("cartItems");
    const cartTotalDiv = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    
    cartItemsDiv.innerHTML = "";
    
    cartData.forEach((book, index) => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("cart-item");

        // The button needs the data-index attribute to link to the item's index in the 'cart' array
        itemDiv.innerHTML = `
            <span>${book.title} - ₹${book.price}</span>
            <button data-index="${index}">Remove</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });

    // Attach remove event listeners
    cartItemsDiv.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            // This index is the item's position in the current 'cart' array
            const idx = parseInt(e.target.getAttribute("data-index")); 
            removeFromCart(idx);
            updateCartUI(cart); // Re-render the cart UI
        });
    });

    // Update total
    const total = calculateTotal();
    cartTotalDiv.textContent = `Total: ₹${total}`;

    // Update checkout button status
    checkoutBtn.disabled = cartData.length === 0;
}