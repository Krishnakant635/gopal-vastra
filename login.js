// ================================
// LOGIN PAGE ELEMENTS
// ================================

const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const rememberCheckbox = document.getElementById("remember");
const togglePassword = document.getElementById("togglePassword");


// ================================
// SHOW / HIDE PASSWORD
// ================================

if (togglePassword && loginPassword) {

    togglePassword.addEventListener("click", () => {

        const isPassword =
            loginPassword.type === "password";

        loginPassword.type =
            isPassword ? "text" : "password";

        togglePassword.classList.toggle(
            "fa-eye",
            !isPassword
        );

        togglePassword.classList.toggle(
            "fa-eye-slash",
            isPassword
        );

    });

}


// ================================
// LOAD REMEMBERED EMAIL
// ================================

const rememberedEmail =
    localStorage.getItem("rememberedEmail");

if (rememberedEmail && loginEmail) {

    loginEmail.value = rememberedEmail;

    if (rememberCheckbox) {
        rememberCheckbox.checked = true;
    }

}


// ================================
// LOGIN
// ================================

if (loginForm) {

    loginForm.addEventListener("submit", event => {

        event.preventDefault();

        const email =
            loginEmail.value.trim().toLowerCase();

        const password =
            loginPassword.value.trim();

        if (!email || !password) {

            alert("Please enter email and password.");

            return;
        }

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        const matchedUser = users.find(user => {

            return (
                user.email.toLowerCase() === email &&
                user.password === password
            );

        });

        if (!matchedUser) {

            showToast("Invalid Email or Password", "error");

            return;
        }

        const loggedInUser = {
            id: matchedUser.id,
            name: matchedUser.name,
            email: matchedUser.email,
            phone: matchedUser.phone || ""
        };

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );

        if (
            rememberCheckbox &&
            rememberCheckbox.checked
        ) {

            localStorage.setItem(
                "rememberedEmail",
                email
            );

        } else {

            localStorage.removeItem(
                "rememberedEmail"
            );

        }

        alert(
            "Welcome back, " +
            matchedUser.name +
            "!"
        );

        window.location.href = "index.html";

    });

}


// ================================
// AUTO REDIRECT LOGGED-IN USER
// ================================

const currentUser =
    JSON.parse(localStorage.getItem("loggedInUser"));

if (currentUser) {

    // User already logged in hai.
    // Zarurat ho to login page se profile par redirect kar sakte ho.

    // window.location.href = "profile.html";

}