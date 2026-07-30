// =====================================
// PROFILE PAGE
// =====================================

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");
const profileLogoutBtn = document.getElementById("profileLogoutBtn");

const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

// User logged in nahi hai
if (!loggedInUser) {

    alert("Please login first.");

    window.location.href = "login.html";

} else {

    if (profileName) {
        profileName.textContent = loggedInUser.name || "—";
    }

    if (profileEmail) {
        profileEmail.textContent = loggedInUser.email || "—";
    }

    if (profilePhone) {
        profilePhone.textContent = loggedInUser.phone || "—";
    }

}

// Profile page logout button
if (profileLogoutBtn) {

    profileLogoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        localStorage.removeItem("loggedInUser");

        alert("Logged out successfully.");

        window.location.href = "login.html";

    });

}