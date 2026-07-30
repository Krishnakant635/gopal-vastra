// =====================================
// ADMIN LOGIN PAGE
// =====================================

const adminLoginForm =
    document.getElementById("adminLoginForm");

const adminUsername =
    document.getElementById("adminUsername");

const adminPassword =
    document.getElementById("adminPassword");

const toggleAdminPassword =
    document.getElementById("toggleAdminPassword");

const adminLoginMessage =
    document.getElementById("adminLoginMessage");


// =====================================
// DEMO ADMIN CREDENTIALS
// =====================================

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "123456";


// =====================================
// SHOW / HIDE PASSWORD
// =====================================

if (toggleAdminPassword && adminPassword) {

    toggleAdminPassword.addEventListener("click", () => {

        const icon =
            toggleAdminPassword.querySelector("i");

        const isPassword =
            adminPassword.type === "password";

        adminPassword.type =
            isPassword ? "text" : "password";

        if (icon) {

            icon.classList.toggle(
                "fa-eye",
                !isPassword
            );

            icon.classList.toggle(
                "fa-eye-slash",
                isPassword
            );

        }

    });

}


// =====================================
// ADMIN LOGIN
// =====================================

if (adminLoginForm) {

    adminLoginForm.addEventListener("submit", event => {

        event.preventDefault();

        const username =
            adminUsername.value.trim();

        const password =
            adminPassword.value;

        if (!username || !password) {

            showAdminMessage(
                "Please enter username and password.",
                "error"
            );

            return;

        }

        if (
            username !== ADMIN_USERNAME ||
            password !== ADMIN_PASSWORD
        ) {

            showAdminMessage(
                "Invalid admin username or password.",
                "error"
            );

            return;

        }

        const adminSession = {

            isLoggedIn: true,

            username,

            loginTime:
                new Date().toISOString()

        };

        localStorage.setItem(
            "adminSession",
            JSON.stringify(adminSession)
        );

        showAdminMessage(
            "Login successful. Opening dashboard...",
            "success"
        );

        setTimeout(() => {

            window.location.href = "admin.html";

        }, 800);

    });

}


// =====================================
// MESSAGE
// =====================================

function showAdminMessage(message, type) {

    if (!adminLoginMessage) return;

    adminLoginMessage.textContent = message;

    adminLoginMessage.style.color =
        type === "success"
            ? "#198754"
            : "#dc3545";

}


// =====================================
// ALREADY LOGGED-IN ADMIN
// =====================================

const existingAdminSession =
    JSON.parse(
        localStorage.getItem("adminSession")
    );

if (
    existingAdminSession &&
    existingAdminSession.isLoggedIn
) {

    window.location.href = "admin.html";

}