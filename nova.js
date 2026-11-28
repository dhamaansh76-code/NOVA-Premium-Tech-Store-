
const buyButtons = document.querySelectorAll(".buy-btn");

const cartCount = document.getElementById("cart-count");

const cartItems = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");

const cartToggle = document.getElementById("cart-toggle");

const checkoutBtn = document.getElementById("checkout-btn");

const searchInput = document.getElementById("search-input");

const productCards = document.querySelectorAll(".pro-card");

const noResults = document.getElementById("no-results");


let cart = JSON.parse(localStorage.getItem("novaCart")) || [];


//  ADD PRODUCT TO CART

buyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        // Check whether product already exists

        const existingProduct = cart.find(function(item) {
            return item.name === name;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        // Save and update cart

        updateCart();

        alert(name + " added to cart!");

    });

});


//  UPDATE CART

function updateCart() {

    // Save cart in local storage

    localStorage.setItem("novaCart", JSON.stringify(cart));


    // Calculate total quantity

    let totalQuantity = 0;

    cart.forEach(function(item) {
        totalQuantity += item.quantity;
    });


    // Update navbar counter

    cartCount.textContent = totalQuantity;


    // Display cart products

    displayCart();

}


//  DISPLAY CART PRODUCTS

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

        cartTotal.textContent = 0;

        checkoutBtn.disabled = true;

        return;

    }

    let total = 0;

    cart.forEach(function(item, index) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price.toLocaleString("en-IN")}</p>
            </div>

            <div class="quantity-controls">

                <button class="decrease-btn" data-index="${index}">
                    -
                </button>

                <span>${item.quantity}</span>

                <button class="increase-btn" data-index="${index}">
                    +
                </button>

            </div>

            <div>
                <strong>₹${itemTotal.toLocaleString("en-IN")}</strong>
            </div>

            <button class="remove-btn" data-index="${index}">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });


    // Update total price

    cartTotal.textContent = total.toLocaleString("en-IN");

    checkoutBtn.disabled = false;

}


//  INCREASE / DECREASE / REMOVE PRODUCTS

cartItems.addEventListener("click", function(event) {

    const index = Number(event.target.dataset.index);

    if (!Number.isInteger(index) || !cart[index]) {
        return;
    }


    // Increase quantity

    if (event.target.classList.contains("increase-btn")) {

        cart[index].quantity++;

    }


    // Decrease quantity

    else if (event.target.classList.contains("decrease-btn")) {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {

            cart.splice(index, 1);

        }

    }


    // Remove product

    else if (event.target.classList.contains("remove-btn")) {

        cart.splice(index, 1);

    }

    updateCart();

});


//  OPEN CART WHEN NAVBAR CART IS CLICKED

cartToggle.addEventListener("click", function() {

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });

});


//  SEARCH PRODUCTS

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    let found = 0;

    productCards.forEach(function(card) {

        const productName =
            card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {

            card.style.display = "block";

            found++;

        } else {

            card.style.display = "none";

        }

    });


    // Show message if no product is found

    if (found === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

});


// CHECKOUT BUTTON

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert("Checkout feature coming soon! Thank you for shopping with NOVA.");

});


// INITIALIZE CART WHEN PAGE LOADS

updateCart();
