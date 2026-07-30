// =======================================
// CART ELEMENTS
// =======================================

const cartItems = document.getElementById("cartItems");
const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const grandTotalElement = document.getElementById("grandTotal");
const emptyCart = document.getElementById("emptyCart");
const cartPage = document.querySelector(".cart-page");

const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCart");

const couponInput = document.getElementById("couponCode");
const applyCouponBtn = document.getElementById("applyCoupon");
const couponMessage = document.getElementById("couponMessage");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discountPercent = 0;


// =======================================
// SAVE CART
// =======================================

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}


// =======================================
// LOAD CART PRODUCTS
// =======================================

function loadCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        if (cartPage) {
            cartPage.style.display = "none";
        }

        if (emptyCart) {
            emptyCart.style.display = "block";
        }

        updateTotals();
        return;
    }

    if (cartPage) {
        cartPage.style.display = "block";
    }

    if (emptyCart) {
        emptyCart.style.display = "none";
    }

    cart.forEach(item => {

        const quantity = Number(item.quantity) || 1;
        const itemTotal = item.price * quantity;

        cartItems.innerHTML += `

        <div class="cart-product">

            <div class="product-info">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.src='images/logo/logo.png'">

                <div>

                    <h4>${item.name}</h4>

                    <p>${item.category || "Shri Gopal Vastra"}</p>

                </div>

            </div>

            <div>
                ₹${item.price}
            </div>

            <div class="quantity-box">

                <button
                    class="qty-btn"
                    onclick="changeQty(${item.id}, -1)">
                    −
                </button>

                <span class="qty-number">
                    ${quantity}
                </span>

                <button
                    class="qty-btn"
                    onclick="changeQty(${item.id}, 1)">
                    +
                </button>

            </div>

            <div>
                ₹${itemTotal}
            </div>

            <button
                class="remove-btn"
                onclick="removeItem(${item.id})"
                aria-label="Remove ${item.name}">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    });

    updateTotals();
}


// =======================================
// CALCULATE TOTALS
// =======================================

function updateTotals() {

    let subtotal = 0;

    cart.forEach(item => {

        const quantity = Number(item.quantity) || 1;

        subtotal += item.price * quantity;

    });

    const gstAmount = Math.round(subtotal * 0.18);

    let grandTotal = subtotal + gstAmount;

    if (discountPercent > 0) {

        const discountAmount =
            grandTotal * discountPercent / 100;

        grandTotal -= discountAmount;

    }

    if (subtotalElement) {
        subtotalElement.textContent = "₹" + subtotal;
    }

    if (gstElement) {
        gstElement.textContent = "₹" + gstAmount;
    }

    if (grandTotalElement) {
        grandTotalElement.textContent =
            "₹" + Math.round(grandTotal);
    }

    localStorage.setItem(
        "cartSummary",
        JSON.stringify({
            subtotal,
            gst: gstAmount,
            discountPercent,
            grandTotal: Math.round(grandTotal)
        })
    );
}


// =======================================
// CHANGE QUANTITY
// =======================================

function changeQty(id, value) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity =
        (Number(item.quantity) || 1) + value;

    if (item.quantity < 1) {
        item.quantity = 1;
    }

    saveCart();
}


// =======================================
// REMOVE PRODUCT
// =======================================

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
}


// =======================================
// CLEAR CART
// =======================================

if (clearCartBtn) {

    clearCartBtn.addEventListener("click", () => {

        if (cart.length === 0) return;

        const shouldClear = confirm(
            "Are you sure you want to clear the complete cart?"
        );

        if (!shouldClear) return;

        cart = [];
        discountPercent = 0;

        localStorage.removeItem("cart");
        localStorage.removeItem("cartSummary");

        if (couponInput) {
            couponInput.value = "";
        }

        if (couponMessage) {
            couponMessage.textContent = "";
        }

        loadCart();
        updateCartCount();

    });

}


// =======================================
// COUPON SYSTEM
// =======================================

if (applyCouponBtn) {

    applyCouponBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            showCouponMessage(
                "Your cart is empty.",
                "error"
            );

            return;
        }

        const code =
            couponInput.value.trim().toUpperCase();

        if (code === "SAVE10") {

            discountPercent = 10;

            showCouponMessage(
                "Coupon applied: 10% discount.",
                "success"
            );

        } else if (code === "SAVE20") {

            discountPercent = 20;

            showCouponMessage(
                "Coupon applied: 20% discount.",
                "success"
            );

        } else {

            discountPercent = 0;

            showCouponMessage(
                "Invalid coupon code.",
                "error"
            );

        }

        updateTotals();

    });

}


// =======================================
// COUPON MESSAGE
// =======================================

function showCouponMessage(message, type) {

    if (!couponMessage) return;

    couponMessage.textContent = message;

    couponMessage.style.color =
        type === "success" ? "#198754" : "#dc3545";
}


// =======================================
// UPDATE CART BADGE
// =======================================

function updateCartCount() {

    const cartBadges =
        document.querySelectorAll(".cart-count");

    const totalItems = cart.reduce((sum, item) => {

        return sum + (Number(item.quantity) || 1);

    }, 0);

    cartBadges.forEach(badge => {
        badge.textContent = totalItems;
    });
}


// =======================================
// CHECKOUT BUTTON
// =======================================

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty.");

            return;
        }

        window.location.href = "checkout.html";

    });

}


// =======================================
// INITIAL LOAD
// =======================================

loadCart();
updateCartCount();