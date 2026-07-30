// =====================================
// CHECKOUT PAGE ELEMENTS
// =====================================

const checkoutForm =
    document.getElementById("checkoutForm");

const checkoutItems =
    document.getElementById("checkoutItems");

const checkoutSubtotal =
    document.getElementById("checkoutSubtotal");

const checkoutGst =
    document.getElementById("checkoutGst");

const checkoutShipping =
    document.getElementById("checkoutShipping");

const checkoutGrandTotal =
    document.getElementById("checkoutGrandTotal");

const customerName =
    document.getElementById("customerName");

const customerPhone =
    document.getElementById("customerPhone");

const customerEmail =
    document.getElementById("customerEmail");

const customerAddress =
    document.getElementById("customerAddress");

const customerCity =
    document.getElementById("customerCity");

const customerState =
    document.getElementById("customerState");

const customerPincode =
    document.getElementById("customerPincode");

const paymentMethod =
    document.getElementById("paymentMethod");

const orderNote =
    document.getElementById("orderNote");

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

let subtotal = 0;

let gstAmount = 0;

let shippingCharge = 0;

let grandTotal = 0;

let isSubmitting = false;


// =====================================
// SAFE HTML
// =====================================

function escapeHTML(value) {

    return String(value ?? "")

        .replaceAll("&", "&amp;")

        .replaceAll("<", "&lt;")

        .replaceAll(">", "&gt;")

        .replaceAll('"', "&quot;")

        .replaceAll("'", "&#039;");

}


// =====================================
// DISPLAY CHECKOUT ITEMS
// =====================================

function displayCheckoutItems() {

    if (!checkoutItems) return;

    checkoutItems.innerHTML = "";

    subtotal = 0;

    if (
        !Array.isArray(cart) ||
        cart.length === 0
    ) {

        checkoutItems.innerHTML = `

            <div class="checkout-empty">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>Your Cart is Empty</h3>

                <p>
                    Please add products before checkout.
                </p>

                <a href="products.html">

                    Continue Shopping

                </a>

            </div>

        `;

        updateSummaryValues(
            0,
            0,
            0,
            0
        );

        setSubmitButtonDisabled(true);

        return;

    }

    cart.forEach(item => {

        const quantity =
            Math.max(
                1,
                Number(item.quantity) || 1
            );

        const price =
            Math.max(
                0,
                Number(item.price) || 0
            );

        const itemTotal =
            price * quantity;

        subtotal += itemTotal;

        checkoutItems.insertAdjacentHTML(

            "beforeend",

            `

            <div class="checkout-item">

                <img

                    src="${
                        escapeHTML(
                            item.image ||
                            "images/logo/logo.png"
                        )
                    }"

                    alt="${
                        escapeHTML(
                            item.name ||
                            "Product"
                        )
                    }"

                    onerror="this.src='images/logo/logo.png'">

                <div class="checkout-item-info">

                    <h4>

                        ${
                            escapeHTML(
                                item.name ||
                                "Product"
                            )
                        }

                    </h4>

                    <p>

                        ₹${price} × ${quantity}

                    </p>

                </div>

                <div class="checkout-item-total">

                    ₹${itemTotal}

                </div>

            </div>

            `

        );

    });

    calculateTotals();

    setSubmitButtonDisabled(false);

}


// =====================================
// CALCULATE TOTALS
// =====================================

function calculateTotals() {

    gstAmount =
        Math.round(
            subtotal * 0.18
        );

    shippingCharge =
        subtotal >= 999
            ? 0
            : 80;

    grandTotal =
        subtotal +
        gstAmount +
        shippingCharge;

    updateSummaryValues(

        subtotal,

        gstAmount,

        shippingCharge,

        grandTotal

    );

}


// =====================================
// UPDATE SUMMARY VALUES
// =====================================

function updateSummaryValues(

    subtotalValue,

    gstValue,

    shippingValue,

    totalValue

) {

    if (checkoutSubtotal) {

        checkoutSubtotal.textContent =
            `₹${subtotalValue}`;

    }

    if (checkoutGst) {

        checkoutGst.textContent =
            `₹${gstValue}`;

    }

    if (checkoutShipping) {

        checkoutShipping.textContent =

            shippingValue === 0

                ? "FREE"

                : `₹${shippingValue}`;

    }

    if (checkoutGrandTotal) {

        checkoutGrandTotal.textContent =
            `₹${totalValue}`;

    }

}


// =====================================
// AUTO FILL LOGGED USER
// =====================================

function autofillLoggedUser() {

    const loggedInUser =

        JSON.parse(

            localStorage.getItem(
                "loggedInUser"
            )

        );

    if (!loggedInUser) return;

    if (
        customerName &&
        !customerName.value
    ) {

        customerName.value =
            loggedInUser.name || "";

    }

    if (
        customerPhone &&
        !customerPhone.value
    ) {

        customerPhone.value =
            loggedInUser.phone || "";

    }

    if (
        customerEmail &&
        !customerEmail.value
    ) {

        customerEmail.value =
            loggedInUser.email || "";

    }

}


// =====================================
// GET CUSTOMER DETAILS
// =====================================

function getCustomerDetails() {

    return {

        name:
            customerName?.value.trim() || "",

        phone:
            customerPhone?.value.trim() || "",

        email:
            customerEmail?.value.trim() || "",

        address:
            customerAddress?.value.trim() || "",

        city:
            customerCity?.value.trim() || "",

        state:
            customerState?.value.trim() || "",

        pincode:
            customerPincode?.value.trim() || "",

        payment:
            paymentMethod?.value || "",

        note:
            orderNote?.value.trim() || ""

    };

}


// =====================================
// CLEAR VALIDATION ERRORS
// =====================================

function clearValidationErrors() {

    [

        customerName,

        customerPhone,

        customerEmail,

        customerAddress,

        customerCity,

        customerState,

        customerPincode,

        paymentMethod

    ].forEach(field => {

        field?.classList.remove(
            "input-error"
        );

    });

}


// =====================================
// MARK INVALID FIELD
// =====================================

function markInvalid(field) {

    field?.classList.add(
        "input-error"
    );

}


// =====================================
// VALIDATE CUSTOMER
// =====================================

function validateCustomer(details) {

    clearValidationErrors();

    let firstInvalidField = null;

    const requiredChecks = [

        [
            customerName,
            details.name
        ],

        [
            customerPhone,
            details.phone
        ],

        [
            customerAddress,
            details.address
        ],

        [
            customerCity,
            details.city
        ],

        [
            customerState,
            details.state
        ],

        [
            customerPincode,
            details.pincode
        ],

        [
            paymentMethod,
            details.payment
        ]

    ];

    requiredChecks.forEach(
        ([field, value]) => {

            if (!value) {

                markInvalid(field);

                if (!firstInvalidField) {

                    firstInvalidField =
                        field;

                }

            }

        }
    );

    if (firstInvalidField) {

        showMessage(

            "Please fill all required fields.",

            "error"

        );

        firstInvalidField.focus();

        return false;

    }

    if (
        !/^[0-9]{10}$/.test(
            details.phone
        )
    ) {

        markInvalid(
            customerPhone
        );

        showMessage(

            "Please enter a valid 10-digit mobile number.",

            "error"

        );

        customerPhone?.focus();

        return false;

    }

    if (

        details.email &&

        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            details.email
        )

    ) {

        markInvalid(
            customerEmail
        );

        showMessage(

            "Please enter a valid email address.",

            "error"

        );

        customerEmail?.focus();

        return false;

    }

    if (
        !/^[0-9]{6}$/.test(
            details.pincode
        )
    ) {

        markInvalid(
            customerPincode
        );

        showMessage(

            "Please enter a valid 6-digit PIN code.",

            "error"

        );

        customerPincode?.focus();

        return false;

    }

    return true;

}


// =====================================
// CREATE ORDER ID
// =====================================

function createOrderId() {

    const timestamp =

        Date.now()

            .toString()

            .slice(-8);

    const randomPart =

        Math.floor(

            100 +

            Math.random() * 900

        );

    return `SGV${timestamp}${randomPart}`;

}


// =====================================
// CREATE WHATSAPP MESSAGE
// =====================================

function createWhatsAppMessage(

    details,

    orderId

) {

    let message = "";

    message +=

        "🛍️ *New Order - Shri Gopal Vastra*\n\n";

    message +=

        `Order ID: *${orderId}*\n\n`;

    message +=

        "*Customer Details*\n";

    message +=

        `Name: ${details.name}\n`;

    message +=

        `Phone: ${details.phone}\n`;

    if (details.email) {

        message +=

            `Email: ${details.email}\n`;

    }

    message +=

        `Address: ${details.address}, ${details.city}, ${details.state} - ${details.pincode}\n`;

    message +=

        `Payment: ${details.payment}\n`;

    if (details.note) {

        message +=

            `Order Note: ${details.note}\n`;

    }

    message +=

        "\n*Order Items*\n";

    cart.forEach(
        (item, index) => {

            const quantity =

                Math.max(

                    1,

                    Number(
                        item.quantity
                    ) || 1

                );

            const price =

                Math.max(

                    0,

                    Number(
                        item.price
                    ) || 0

                );

            const itemTotal =

                price * quantity;

            message +=

                `${index + 1}. ${item.name}\n`;

            message +=

                `   ₹${price} × ${quantity} = ₹${itemTotal}\n`;

        }
    );

    message +=

        "\n*Payment Summary*\n";

    message +=

        `Subtotal: ₹${subtotal}\n`;

    message +=

        `GST: ₹${gstAmount}\n`;

    message +=

        shippingCharge === 0

            ? "Shipping: FREE\n"

            : `Shipping: ₹${shippingCharge}\n`;

    message +=

        `Grand Total: ₹${grandTotal}\n`;

    return message;

}


// =====================================
// PLACE ORDER
// =====================================

if (checkoutForm) {

    checkoutForm.addEventListener(

        "submit",

        event => {

            event.preventDefault();

            if (isSubmitting) return;

            if (

                !Array.isArray(cart) ||

                cart.length === 0

            ) {

                showMessage(

                    "Your cart is empty.",

                    "warning"

                );

                return;

            }

            const customer =
                getCustomerDetails();

            if (
                !validateCustomer(
                    customer
                )
            ) {

                return;

            }

            isSubmitting = true;

            setSubmitButtonLoading(
                true
            );

            const orderId =
                createOrderId();

            const orderProducts =

                cart.map(item => ({

                    ...item,

                    quantity:

                        Math.max(

                            1,

                            Number(
                                item.quantity
                            ) || 1

                        )

                }));

            const orderData = {

                orderId,

                customer,

                products:
                    orderProducts,

                subtotal,

                gst:
                    gstAmount,

                shipping:
                    shippingCharge,

                total:
                    grandTotal,

                status:
                    "placed",

                createdAt:

                    new Date()

                        .toISOString(),

                statusUpdatedAt:

                    new Date()

                        .toISOString()

            };

            // Save last order

            localStorage.setItem(

                "lastOrder",

                JSON.stringify(
                    orderData
                )

            );

            // Save order history

            let orders =

                JSON.parse(

                    localStorage.getItem(
                        "orders"
                    )

                ) || [];

            orders.unshift(
                orderData
            );

            localStorage.setItem(

                "orders",

                JSON.stringify(
                    orders
                )

            );

            // WhatsApp message

            const message =

                createWhatsAppMessage(

                    customer,

                    orderId

                );

            const whatsappNumber =

                "917351571756";

            const whatsappURL =

                `https://wa.me/${whatsappNumber}?text=${
                    encodeURIComponent(
                        message
                    )
                }`;

            // Clear cart

            localStorage.removeItem(
                "cart"
            );

            cart = [];

            updateCartCount();

            showMessage(

                "Order placed successfully.",

                "success"

            );

            const whatsappWindow =

                window.open(

                    whatsappURL,

                    "_blank"

                );

            if (!whatsappWindow) {

                showMessage(

                    "Order saved. Please allow pop-ups to open WhatsApp.",

                    "warning"

                );

            }

            setTimeout(() => {

                window.location.href =

                    "order-success.html";

            }, 900);

        }

    );

}


// =====================================
// GET SUBMIT BUTTON
// =====================================

function getSubmitButton() {

    return checkoutForm?.querySelector(

        'button[type="submit"]'

    );

}


// =====================================
// DISABLE SUBMIT BUTTON
// =====================================

function setSubmitButtonDisabled(
    disabled
) {

    const button =
        getSubmitButton();

    if (!button) return;

    button.disabled =
        disabled;

}


// =====================================
// LOADING STATE
// =====================================

function setSubmitButtonLoading(
    loading
) {

    const button =
        getSubmitButton();

    if (!button) return;

    button.disabled =
        loading;

    button.innerHTML =

        loading

            ? `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Placing Order...

              `

            : `

                <i class="fa-solid fa-bag-shopping"></i>

                Confirm & Place Order

              `;

}


// =====================================
// UPDATE NAVBAR COUNTS
// =====================================

function updateCartCount() {

    const cartBadges =

        document.querySelectorAll(
            ".cart-count"
        );

    const wishlistBadges =

        document.querySelectorAll(
            ".wishlist-count"
        );

    const totalItems =

        cart.reduce(

            (sum, item) => {

                return sum +

                    (
                        Number(
                            item.quantity
                        ) || 1
                    );

            },

            0

        );

    const wishlist =

        JSON.parse(

            localStorage.getItem(
                "wishlist"
            )

        ) || [];

    cartBadges.forEach(
        badge => {

            badge.textContent =
                totalItems;

        }
    );

    wishlistBadges.forEach(
        badge => {

            badge.textContent =
                wishlist.length;

        }
    );

}


// =====================================
// TOAST MESSAGE
// =====================================

function showMessage(

    message,

    type = "success"

) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            message,
            type
        );

    } else {

        alert(message);

    }

}


// =====================================
// INITIAL LOAD
// =====================================

autofillLoggedUser();

displayCheckoutItems();

updateCartCount();