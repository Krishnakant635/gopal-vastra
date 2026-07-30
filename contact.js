// =====================================
// CONTACT PAGE ELEMENTS
// =====================================

const contactForm =
    document.getElementById("contactForm");

const contactName =
    document.getElementById("contactName");

const contactPhone =
    document.getElementById("contactPhone");

const contactEmail =
    document.getElementById("contactEmail");

const contactSubject =
    document.getElementById("contactSubject");

const contactMessage =
    document.getElementById("contactMessage");


// =====================================
// AUTO-FILL LOGGED USER
// =====================================

function autofillContactUser() {

    let loggedInUser = null;

    try {

        loggedInUser =
            JSON.parse(
                localStorage.getItem(
                    "loggedInUser"
                )
            );

    } catch (error) {

        loggedInUser = null;

    }

    if (!loggedInUser) return;

    if (
        contactName &&
        !contactName.value
    ) {

        contactName.value =
            loggedInUser.name || "";

    }

    if (
        contactPhone &&
        !contactPhone.value
    ) {

        contactPhone.value =
            loggedInUser.phone || "";

    }

    if (
        contactEmail &&
        !contactEmail.value
    ) {

        contactEmail.value =
            loggedInUser.email || "";

    }

}


// =====================================
// GET FORM DETAILS
// =====================================

function getContactDetails() {

    return {

        name:
            contactName?.value.trim() || "",

        phone:
            contactPhone?.value.trim() || "",

        email:
            contactEmail?.value.trim() || "",

        subject:
            contactSubject?.value || "",

        message:
            contactMessage?.value.trim() || ""

    };

}


// =====================================
// CLEAR ERRORS
// =====================================

function clearContactErrors() {

    [
        contactName,
        contactPhone,
        contactEmail,
        contactSubject,
        contactMessage
    ].forEach(field => {

        field?.classList.remove(
            "input-error"
        );

    });

}


// =====================================
// MARK INVALID FIELD
// =====================================

function markContactInvalid(field) {

    field?.classList.add(
        "input-error"
    );

}


// =====================================
// VALIDATE FORM
// =====================================

function validateContactForm(details) {

    clearContactErrors();

    let firstInvalidField = null;

    const requiredFields = [

        [
            contactName,
            details.name
        ],

        [
            contactPhone,
            details.phone
        ],

        [
            contactSubject,
            details.subject
        ],

        [
            contactMessage,
            details.message
        ]

    ];

    requiredFields.forEach(
        ([field, value]) => {

            if (!value) {

                markContactInvalid(field);

                if (!firstInvalidField) {

                    firstInvalidField =
                        field;

                }

            }

        }
    );

    if (firstInvalidField) {

        showContactMessage(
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

        markContactInvalid(
            contactPhone
        );

        showContactMessage(
            "Please enter a valid 10-digit mobile number.",
            "error"
        );

        contactPhone?.focus();

        return false;

    }

    if (
        details.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            details.email
        )
    ) {

        markContactInvalid(
            contactEmail
        );

        showContactMessage(
            "Please enter a valid email address.",
            "error"
        );

        contactEmail?.focus();

        return false;

    }

    if (
        details.message.length < 10
    ) {

        markContactInvalid(
            contactMessage
        );

        showContactMessage(
            "Please write at least 10 characters in your message.",
            "error"
        );

        contactMessage?.focus();

        return false;

    }

    return true;

}


// =====================================
// CREATE WHATSAPP MESSAGE
// =====================================

function createContactWhatsAppMessage(
    details
) {

    let message = "";

    message +=
        "🙏 *New Contact Enquiry - Shri Gopal Vastra*\n\n";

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
        `Subject: ${details.subject}\n\n`;

    message +=
        "*Message*\n";

    message +=
        `${details.message}\n\n`;

    message +=
        `Page: ${window.location.href}`;

    return message;

}


// =====================================
// SAVE CONTACT ENQUIRY
// =====================================

function saveContactEnquiry(
    details
) {

    let enquiries = [];

    try {

        enquiries =
            JSON.parse(
                localStorage.getItem(
                    "contactEnquiries"
                )
            ) || [];

    } catch (error) {

        enquiries = [];

    }

    const enquiryData = {

        id:
            "ENQ" + Date.now(),

        ...details,

        status:
            "new",

        createdAt:
            new Date().toISOString()

    };

    enquiries.unshift(
        enquiryData
    );

    localStorage.setItem(
        "contactEnquiries",
        JSON.stringify(enquiries)
    );

}


// =====================================
// FORM SUBMIT
// =====================================

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const details =
                getContactDetails();

            if (
                !validateContactForm(
                    details
                )
            ) {

                return;

            }

            saveContactEnquiry(
                details
            );

            const message =
                createContactWhatsAppMessage(
                    details
                );

            const whatsappNumber =
                "917351571756";

            const whatsappURL =

                `https://wa.me/${whatsappNumber}?text=${
                    encodeURIComponent(
                        message
                    )
                }`;

            showContactMessage(
                "Your enquiry is ready to send on WhatsApp.",
                "success"
            );

            const whatsappWindow =
                window.open(
                    whatsappURL,
                    "_blank"
                );

            if (!whatsappWindow) {

                showContactMessage(
                    "Please allow pop-ups to open WhatsApp.",
                    "warning"
                );

            }

            contactForm.reset();

            autofillContactUser();

        }
    );

}


// =====================================
// REMOVE ERROR ON INPUT
// =====================================

[
    contactName,
    contactPhone,
    contactEmail,
    contactSubject,
    contactMessage
].forEach(field => {

    field?.addEventListener(
        "input",
        () => {

            field.classList.remove(
                "input-error"
            );

        }
    );

    field?.addEventListener(
        "change",
        () => {

            field.classList.remove(
                "input-error"
            );

        }
    );

});


// =====================================
// NUMERIC PHONE INPUT
// =====================================

if (contactPhone) {

    contactPhone.addEventListener(
        "input",
        () => {

            contactPhone.value =
                contactPhone.value
                    .replace(/\D/g, "")
                    .slice(0, 10);

        }
    );

}


// =====================================
// UPDATE NAVBAR COUNTS
// =====================================

function updateContactNavbarCounts() {

    let cart = [];
    let wishlist = [];

    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "cart"
                )
            ) || [];

        wishlist =
            JSON.parse(
                localStorage.getItem(
                    "wishlist"
                )
            ) || [];

    } catch (error) {

        cart = [];
        wishlist = [];

    }

    const cartTotal =
        cart.reduce(
            (total, item) => {

                return total +
                    (
                        Number(
                            item.quantity
                        ) || 1
                    );

            },
            0
        );

    document
        .querySelectorAll(
            ".cart-count"
        )
        .forEach(element => {

            element.textContent =
                cartTotal;

        });

    document
        .querySelectorAll(
            ".wishlist-count"
        )
        .forEach(element => {

            element.textContent =
                wishlist.length;

        });

}


// =====================================
// MESSAGE / TOAST
// =====================================
// =====================================
// CONTACT PAGE TOAST
// =====================================

let contactToastTimer = null;

function showContactMessage(
    message,
    type = "success"
) {

    const toast =
        document.getElementById(
            "contactToast"
        );

    if (!toast) {

        alert(message);

        return;

    }

    clearTimeout(contactToastTimer);

    toast.textContent = message;

    toast.className =
        `contact-toast ${type} show`;

    contactToastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 3000);

}


// =====================================
// INITIAL LOAD
// =====================================

autofillContactUser();

updateContactNavbarCounts();