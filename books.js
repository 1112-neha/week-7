// books.js
import { books } from './data.js';
import { addToCart, cart } from './cart.js';
import { updateCartUI } from './ui.js';

export function displayBooks() {
    const bookList = document.getElementById("bookList");
    bookList.innerHTML = ""; 

    books.forEach((book, index) => {
        const bookDiv = document.createElement("div");
        bookDiv.classList.add("book");

        const isAvailable = book.availability === "in stock";
        
        // Structure for the right side (Button or Status)
        const rightSideHtml = isAvailable
            ? `<button data-index="${index}">Add to Cart</button>`
            : `<span class="out-of-stock">Out of Stock</span>`;

        // Structure for the left side (Details)
        const detailsHtml = `
            <div class="book-details">
                <h3>${book.title}</h3>
                <p>by ${book.author}</p>
                <p class="price">₹${book.price}</p>
            </div>
        `;

        bookDiv.innerHTML = detailsHtml + rightSideHtml;
        bookList.appendChild(bookDiv);
    });

    // Attach event listeners to "Add to Cart" buttons
    bookList.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = e.target.getAttribute("data-index");
            addToCart(books[idx]);
            updateCartUI(cart);
        });
    });
}