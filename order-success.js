// =====================================
// ORDER SUCCESS PAGE
// =====================================

const lastOrder =
    JSON.parse(localStorage.getItem("lastOrder"));

const orderId = document.getElementById("orderId");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const paymentMethod = document.getElementById("paymentMethod");
const orderTotal = document.getElementById("orderTotal");
const successItems = document.getElementById("successItems");

if (!lastOrder) {

    document.querySelector(".success-card").innerHTML = `

        <div class="success-icon">
            <i class="fa-solid fa-circle-exclamation"></i>
        </div>

        <h1>Order Details Not Found</h1>

        <p class="success-message">
            No recent order information is available.
        </p>

        <div class="success-buttons">

            <a href="products.html" class="continue-btn">
                Start Shopping
            </a>

        </div>

    `;

} else {

    orderId.textContent = lastOrder.orderId;

    customerName.textContent =
        lastOrder.customer.name;

    customerPhone.textContent =
        lastOrder.customer.phone;

    paymentMethod.textContent =
        lastOrder.customer.payment;

    orderTotal.textContent =
        "₹" + lastOrder.total;

    successItems.innerHTML = "";

    lastOrder.products.forEach(item => {

        const quantity =
            Number(item.quantity) || 1;

        successItems.innerHTML += `

            <div class="success-item">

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

                <div class="success-item-total">

                    ₹${item.price * quantity}

                </div>

            </div>

        `;

    });

}