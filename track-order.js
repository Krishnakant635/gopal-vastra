// =====================================
// TRACK ORDER PAGE
// =====================================

const trackingOrderId =
    document.getElementById("trackingOrderId");

const trackOrderBtn =
    document.getElementById("trackOrderBtn");

const trackingMessage =
    document.getElementById("trackingMessage");

const trackingResult =
    document.getElementById("trackingResult");

const resultOrderId =
    document.getElementById("resultOrderId");

const resultOrderDate =
    document.getElementById("resultOrderDate");

const resultOrderTotal =
    document.getElementById("resultOrderTotal");

const trackingProducts =
    document.getElementById("trackingProducts");

const trackingSteps =
    document.querySelectorAll(".tracking-step");

const orders =
    JSON.parse(localStorage.getItem("orders")) || [];


// =====================================
// STATUS ORDER
// =====================================

const statusOrder = [
    "placed",
    "packed",
    "shipped",
    "out-for-delivery",
    "delivered"
];


// =====================================
// FORMAT DATE
// =====================================

function formatDate(dateValue) {

    if (!dateValue) {
        return "Date not available";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Date not available";
    }

    return date.toLocaleDateString("en-IN", {

        day: "2-digit",
        month: "long",
        year: "numeric",

        hour: "2-digit",
        minute: "2-digit"

    });

}


// =====================================
// NORMALIZE STATUS
// =====================================

function getOrderStatus(order) {

    const status = String(
        order.status || "placed"
    )
    .toLowerCase()
    .trim();

    if (statusOrder.includes(status)) {
        return status;
    }

    return "placed";

}


// =====================================
// UPDATE TIMELINE
// =====================================

function updateTimeline(status) {

    const currentIndex =
        statusOrder.indexOf(status);

    trackingSteps.forEach((step, index) => {

        if (index <= currentIndex) {

            step.classList.add("active");

        } else {

            step.classList.remove("active");

        }

    });

}


// =====================================
// DISPLAY ORDER
// =====================================

function displayTrackedOrder(order) {

    if (!order) return;

    trackingResult.style.display = "block";

    trackingMessage.textContent =
        "Order found successfully.";

    trackingMessage.style.color = "#198754";

    resultOrderId.textContent =
        order.orderId || "Not available";

    resultOrderDate.textContent =
        formatDate(order.createdAt);

    resultOrderTotal.textContent =
        "₹" + (order.total || 0);

    const status = getOrderStatus(order);

    updateTimeline(status);

    trackingProducts.innerHTML = "";

    const products = Array.isArray(order.products)
        ? order.products
        : [];

    products.forEach(item => {

        const quantity =
            Number(item.quantity) || 1;

        const itemTotal =
            Number(item.price) * quantity;

        trackingProducts.innerHTML += `

        <div class="tracking-product">

            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.src='images/logo/logo.png'">

            <div>

                <h4>${item.name}</h4>

                <p>
                    ₹${item.price} × ${quantity}
                </p>

            </div>

            <div class="tracking-product-total">

                ₹${itemTotal}

            </div>

        </div>

        `;

    });

}


// =====================================
// FIND ORDER
// =====================================

function findOrderById(orderId) {

    const normalizedId =
        String(orderId).trim().toLowerCase();

    return orders.find(order => {

        return String(order.orderId)
            .trim()
            .toLowerCase() === normalizedId;

    });

}


// =====================================
// TRACK BUTTON
// =====================================

if (trackOrderBtn) {

    trackOrderBtn.addEventListener("click", () => {

        const orderId =
            trackingOrderId.value.trim();

        if (!orderId) {

            trackingResult.style.display = "none";

            trackingMessage.textContent =
                "Please enter your Order ID.";

            trackingMessage.style.color = "#dc3545";

            return;

        }

        const order = findOrderById(orderId);

        if (!order) {

            trackingResult.style.display = "none";

            trackingMessage.textContent =
                "Order not found. Please check your Order ID.";

            trackingMessage.style.color = "#dc3545";

            return;

        }

        displayTrackedOrder(order);

    });

}


// =====================================
// ENTER KEY SEARCH
// =====================================

if (trackingOrderId) {

    trackingOrderId.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                trackOrderBtn.click();

            }

        }
    );

}


// =====================================
// LOAD ORDER ID FROM URL
// =====================================

const params =
    new URLSearchParams(window.location.search);

const urlOrderId =
    params.get("id");

if (urlOrderId && trackingOrderId) {

    trackingOrderId.value = urlOrderId;

    const order = findOrderById(urlOrderId);

    if (order) {

        displayTrackedOrder(order);

    } else {

        trackingMessage.textContent =
            "Order not found.";

        trackingMessage.style.color =
            "#dc3545";

    }

}


// =====================================
// UPDATE NAVBAR COUNTS
// =====================================

function updateNavbarCounts() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    const cartCount = cart.reduce((sum, item) => {

        return sum + (Number(item.quantity) || 1);

    }, 0);

    document
        .querySelectorAll(".cart-count")
        .forEach(element => {

            element.textContent = cartCount;

        });

    document
        .querySelectorAll(".wishlist-count")
        .forEach(element => {

            element.textContent = wishlist.length;

        });

}

updateNavbarCounts();