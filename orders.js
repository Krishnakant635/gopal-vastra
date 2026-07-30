// =====================================
// ORDERS PAGE ELEMENTS
// =====================================

const ordersContainer =
    document.getElementById("ordersContainer");

const emptyOrders =
    document.getElementById("emptyOrders");

const ordersPage =
    document.querySelector(".orders-page");

const loggedInUser =
    JSON.parse(localStorage.getItem("loggedInUser"));

let allOrders =
    JSON.parse(localStorage.getItem("orders")) || [];


// =====================================
// LOGIN CHECK
// =====================================

if (!loggedInUser) {

    alert("Please login first.");

    window.location.href = "login.html";

}


// =====================================
// GET ORDER STATUS
// =====================================

function getOrderStatus(order) {

    return String(order.status || "placed")
        .toLowerCase()
        .trim();

}


// =====================================
// FORMAT STATUS
// =====================================

function formatStatus(status) {

    const statuses = {

        placed: "Order Placed",
        packed: "Packed",
        shipped: "Shipped",
        "out-for-delivery": "Out for Delivery",
        delivered: "Delivered",
        cancelled: "Cancelled"

    };

    return statuses[status] || "Order Placed";

}


// =====================================
// FORMAT ORDER DATE
// =====================================

function formatOrderDate(dateValue) {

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
// FILTER LOGGED-IN USER ORDERS
// =====================================

function getUserOrders() {

    return allOrders.filter(order => {

        if (!order.customer) {
            return false;
        }

        const sameEmail =
            order.customer.email &&
            loggedInUser.email &&
            order.customer.email.toLowerCase() ===
            loggedInUser.email.toLowerCase();

        const samePhone =
            order.customer.phone &&
            loggedInUser.phone &&
            order.customer.phone === loggedInUser.phone;

        return sameEmail || samePhone;

    });

}


// =====================================
// DISPLAY ORDERS
// =====================================

function displayOrders() {

    if (!ordersContainer || !emptyOrders || !ordersPage) {
        return;
    }

    const userOrders = getUserOrders();

    if (userOrders.length === 0) {

        ordersPage.style.display = "none";
        emptyOrders.style.display = "block";

        return;
    }

    ordersPage.style.display = "block";
    emptyOrders.style.display = "none";

    ordersContainer.innerHTML = "";

    userOrders.forEach(order => {

        const status = getOrderStatus(order);

        let productsHTML = "";

        const products = Array.isArray(order.products)
            ? order.products
            : [];

        products.forEach(item => {

            const quantity =
                Number(item.quantity) || 1;

            const price =
                Number(item.price) || 0;

            const itemTotal =
                price * quantity;

            productsHTML += `

            <div class="order-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.src='images/logo/logo.png'">

                <div class="order-item-info">

                    <h4>${item.name}</h4>

                    <p>Price: ₹${price}</p>

                    <p>Quantity: ${quantity}</p>

                </div>

                <div class="order-item-total">

                    ₹${itemTotal}

                </div>

            </div>

            `;

        });

        const cancelButton =
            status === "placed"
                ? `

                <button
                    class="cancel-order-btn"
                    onclick="cancelOrder('${order.orderId}')">

                    <i class="fa-solid fa-xmark"></i>

                    Cancel Order

                </button>

                `
                : "";

        const statusIcon =
            status === "cancelled"
                ? "fa-solid fa-circle-xmark"
                : "fa-solid fa-circle-check";

        ordersContainer.innerHTML += `

        <article class="order-card">

            <div class="order-header">

                <div>

                    <h3>
                        Order #${order.orderId || "Not Available"}
                    </h3>

                    <p class="order-date">

                        ${formatOrderDate(order.createdAt)}

                    </p>

                </div>

                <span class="order-status status-${status}">

                    <i class="${statusIcon}"></i>

                    ${formatStatus(status)}

                </span>

            </div>

            <div class="order-products">

                ${productsHTML}

            </div>

            <div class="order-footer">

                <div class="order-customer">

                    <p>
                        <strong>Customer:</strong>
                        ${order.customer?.name || "—"}
                    </p>

                    <p>
                        <strong>Payment:</strong>
                        ${order.customer?.payment || "—"}
                    </p>

                </div>

                <div class="order-actions">

                    <a
                        href="track-order.html?id=${order.orderId}"
                        class="track-order-btn">

                        <i class="fa-solid fa-location-dot"></i>

                        Track Order

                    </a>

                    <button
                        class="invoice-btn"
                        onclick="downloadInvoice('${order.orderId}')">

                        <i class="fa-solid fa-file-pdf"></i>

                        Download Invoice

                    </button>

                    <button
                        class="buy-again-btn"
                        onclick="buyAgain('${order.orderId}')">

                        <i class="fa-solid fa-rotate-right"></i>

                        Buy Again

                    </button>

                    ${cancelButton}

                </div>

                <div class="order-total">

                    <span>Order Total</span>

                    <strong>
                        ₹${order.total || 0}
                    </strong>

                </div>

            </div>

        </article>

        `;

    });

}


// =====================================
// BUY AGAIN
// =====================================

function buyAgain(orderId) {

    const order = allOrders.find(item => {

        return String(item.orderId) === String(orderId);

    });

    if (!order) {

        alert("Order not found.");

        return;
    }

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const products = Array.isArray(order.products)
        ? order.products
        : [];

    products.forEach(product => {

        const existingItem = cart.find(item => {

            return item.id === product.id;

        });

        const quantity =
            Number(product.quantity) || 1;

        if (existingItem) {

            existingItem.quantity =
                (Number(existingItem.quantity) || 1) +
                quantity;

        } else {

            cart.push({

                ...product,
                quantity

            });

        }

    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Products added to cart.");

    window.location.href = "cart.html";

}


// =====================================
// CANCEL ORDER
// =====================================

function cancelOrder(orderId) {

    const orderIndex = allOrders.findIndex(item => {

        return String(item.orderId) === String(orderId);

    });

    if (orderIndex === -1) {

        alert("Order not found.");

        return;
    }

    const order = allOrders[orderIndex];

    if (getOrderStatus(order) !== "placed") {

        alert("This order cannot be cancelled.");

        return;
    }

    const shouldCancel = confirm(
        "Are you sure you want to cancel this order?"
    );

    if (!shouldCancel) {
        return;
    }

    allOrders[orderIndex].status = "cancelled";

    allOrders[orderIndex].cancelledAt =
        new Date().toISOString();

    localStorage.setItem(
        "orders",
        JSON.stringify(allOrders)
    );

    showToast("Order Cancelled Successfully", "success");

    displayOrders();

}


// =====================================
// DOWNLOAD INVOICE
// =====================================

function downloadInvoice(orderId) {

    const order = allOrders.find(item => {

        return String(item.orderId) === String(orderId);

    });

    if (!order) {

        alert("Order details not found.");

        return;
    }

    if (!window.jspdf) {

        alert("PDF library could not load.");

        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    let y = 20;

    pdf.setFontSize(21);
    pdf.text("Shri Gopal Vastra", 20, y);

    y += 9;

    pdf.setFontSize(11);
    pdf.text(
        "Premium Dresses for Shri Laddu Gopal Ji",
        20,
        y
    );

    y += 14;

    pdf.line(20, y, 190, y);

    y += 10;

    pdf.setFontSize(16);
    pdf.text("Order Invoice", 20, y);

    y += 10;

    pdf.setFontSize(11);

    pdf.text(
        `Order ID: ${order.orderId}`,
        20,
        y
    );

    y += 7;

    pdf.text(
        `Order Date: ${formatOrderDate(order.createdAt)}`,
        20,
        y
    );

    y += 7;

    pdf.text(
        `Status: ${formatStatus(getOrderStatus(order))}`,
        20,
        y
    );

    y += 7;

    pdf.text(
        `Customer: ${order.customer?.name || "Not available"}`,
        20,
        y
    );

    y += 7;

    pdf.text(
        `Phone: ${order.customer?.phone || "Not available"}`,
        20,
        y
    );

    y += 14;

    pdf.setFontSize(14);
    pdf.text("Order Items", 20, y);

    y += 10;

    pdf.setFontSize(10);

    const products = Array.isArray(order.products)
        ? order.products
        : [];

    products.forEach((item, index) => {

        const quantity =
            Number(item.quantity) || 1;

        const price =
            Number(item.price) || 0;

        const itemTotal =
            price * quantity;

        pdf.text(
            `${index + 1}. ${item.name}`,
            20,
            y
        );

        y += 6;

        pdf.text(
            `Qty: ${quantity} | Price: Rs. ${price} | Total: Rs. ${itemTotal}`,
            25,
            y
        );

        y += 9;

        if (y > 265) {

            pdf.addPage();
            y = 20;

        }

    });

    y += 5;

    pdf.setFontSize(12);

    pdf.text(
        `Subtotal: Rs. ${order.subtotal || 0}`,
        120,
        y
    );

    y += 7;

    pdf.text(
        `GST: Rs. ${order.gst || 0}`,
        120,
        y
    );

    y += 7;

    pdf.text(
        `Shipping: ${
            Number(order.shipping) === 0
                ? "FREE"
                : "Rs. " + order.shipping
        }`,
        120,
        y
    );

    y += 8;

    pdf.setFontSize(14);

    pdf.text(
        `Grand Total: Rs. ${order.total || 0}`,
        120,
        y
    );

    y += 18;

    pdf.setFontSize(10);

    pdf.text(
        "Thank you for shopping with Shri Gopal Vastra.",
        20,
        y
    );

    pdf.save(
        `Invoice-${order.orderId}.pdf`
    );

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


// =====================================
// INITIAL LOAD
// =====================================

displayOrders();
updateNavbarCounts();