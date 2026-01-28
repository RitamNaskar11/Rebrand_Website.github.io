let cart = {
    items: [],
    count: 0,
    total: 0
};

// ✅ Load cart from localStorage when page loads
document.addEventListener("DOMContentLoaded", () => {
    loadCart();

    // Attach event listeners to all "Add to Cart" buttons
    const buttons = document.querySelectorAll(".Card .bttn, .feature-card .bttn, .slide .bttn");
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".Card, .feature-card, .slide");

            const name = card.querySelector("h3, p[style*='bold']").innerText.trim();
            const priceText = card.querySelector(".price").innerText.replace(/[^\d]/g, "");
            const price = parseInt(priceText, 10);
            const image = card.querySelector("img").src;

            // if product has size select box
            const sizeSelect = card.querySelector("select");
            const size = sizeSelect ? sizeSelect.value : "Default";

            addToCart(name, price, image, size);
        });
    });
});

// ✅ Add item to cart
function addToCart(name, price, image, size) {
    // If same product + size already exists, increase qty
    const existing = cart.items.find(item => item.name === name && item.size === size);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.items.push({ name, price, image, size, qty: 1 });
    }

    cart.count++;
    cart.total += price;

    saveCart();
    updateCartUI();
    renderCart();
}

// ✅ Increase quantity
function increaseQty(index) {
    cart.items[index].qty++;
    cart.count++;
    cart.total += cart.items[index].price;

    saveCart();
    updateCartUI();
    renderCart();
}

// ✅ Decrease quantity
function decreaseQty(index) {
    if (cart.items[index].qty > 1) {
        cart.items[index].qty--;
        cart.count--;
        cart.total -= cart.items[index].price;
    } else {
        removeFromCart(index);
        return;
    }
    saveCart();
    updateCartUI();
    renderCart();
}

// ✅ Remove item from cart
function removeFromCart(index) {
    cart.count -= cart.items[index].qty;
    cart.total -= cart.items[index].price * cart.items[index].qty;

    cart.items.splice(index, 1);

    saveCart();
    updateCartUI();
    renderCart();
}

// ✅ Reset cart
function resetCart() {
    cart = { items: [], count: 0, total: 0 };
    saveCart();
    updateCartUI();
    renderCart();
}

// ✅ Render items inside the cart page
function renderCart() {
    const cartItemsContainer = document.querySelector(".cart-items");
    if (!cartItemsContainer) return;

    const oldItems = cartItemsContainer.querySelectorAll(".cart-item");
    oldItems.forEach(el => el.remove());

    cart.items.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>Size: ${item.size}</p>
            <p>₹${item.price * item.qty}</p>
          </div>
          <div class="cart-item-actions">
            <div class="qty-controls">
              <button onclick="decreaseQty(${index})">-</button>
              <span>${item.qty}</span>
              <button onclick="increaseQty(${index})">+</button>
            </div>
            <button onclick="removeFromCart(${index})">Remove</button>
          </div>
        `;
        cartItemsContainer.insertBefore(div, cartItemsContainer.querySelector(".cartfooter"));
    });
}

// ✅ Update cart count + total in header/footer
function updateCartUI() {
    const countEl = document.getElementById("cartCount");
    const totalEl = document.getElementById("cartTotal");

    if (countEl) countEl.textContent = cart.count;
    if (totalEl) totalEl.textContent = "₹" + cart.total;
}

// ✅ Save cart to localStorage
function saveCart() {
    localStorage.setItem("cartData", JSON.stringify(cart));
}

// ✅ Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem("cartData");
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
        renderCart();
    }
}

// ✅ Toggle Cart Page (modal)
document.getElementById("cartIcon")?.addEventListener("click", () => {
    document.getElementById("cartPage").style.display = "block";
});

document.querySelector(".close-cart")?.addEventListener("click", () => {
    document.getElementById("cartPage").style.display = "none";
});
