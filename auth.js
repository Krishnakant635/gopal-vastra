// =====================================
// LOGIN / LOGOUT NAVBAR
// =====================================

const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

const loginLink = document.getElementById("loginLink");
const loggedUser = document.getElementById("loggedUser");
const logoutBtn = document.getElementById("logoutBtn");

// User logged in hai
if (loggedInUser) {

    if (loginLink) {
        loginLink.style.display = "none";
    }

    if (loggedUser) {
        loggedUser.style.display = "flex";
    }

} else {

    if (loginLink) {
        loginLink.style.display = "inline-flex";
    }

    if (loggedUser) {
        loggedUser.style.display = "none";
    }

}

// Logout
if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        localStorage.removeItem("loggedInUser");

        alert("Logged out successfully.");

        window.location.href = "login.html";

    });

}