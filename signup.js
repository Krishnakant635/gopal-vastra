// =====================================
// SIGNUP PAGE ELEMENTS
// =====================================

const signupForm = document.getElementById("signupForm");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPhone = document.getElementById("signupPhone");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");
const acceptTerms = document.getElementById("acceptTerms");

const passwordToggles = document.querySelectorAll(".password-toggle");


// =====================================
// SHOW / HIDE PASSWORD
// =====================================

passwordToggles.forEach(toggle => {

    toggle.addEventListener("click", () => {

        const targetId = toggle.dataset.target;

        const input = document.getElementById(targetId);

        if (!input) return;

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";

        toggle.classList.toggle("fa-eye", !isPassword);

        toggle.classList.toggle("fa-eye-slash", isPassword);

    });

});


// =====================================
// SIGNUP FORM
// =====================================

if (signupForm) {

    signupForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = signupName.value.trim();

        const email = signupEmail.value.trim().toLowerCase();

        const phone = signupPhone.value.trim();

        const password = signupPassword.value;

        const confirm = confirmPassword.value;

        if (
            !name ||
            !email ||
            !phone ||
            !password ||
            !confirm
        ) {

            alert("Please fill all required fields.");

            return;

        }

        if (!/^[0-9]{10}$/.test(phone)) {

            alert("Please enter a valid 10-digit mobile number.");

            return;

        }

        if (password.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;

        }

        if (password !== confirm) {

            alert("Password and Confirm Password do not match.");

            return;

        }

        if (!acceptTerms.checked) {

            alert("Please accept the Terms and Privacy Policy.");

            return;

        }

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        const emailExists = users.some(user => {

            return user.email.toLowerCase() === email;

        });

        if (emailExists) {

            alert("An account with this email already exists.");

            return;

        }

        const phoneExists = users.some(user => {

            return user.phone === phone;

        });

        if (phoneExists) {

            alert("An account with this mobile number already exists.");

            return;

        }

        const newUser = {

            id: Date.now(),

            name,

            email,

            phone,

            password,

            createdAt: new Date().toISOString()

        };

        users.push(newUser);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        const loggedInUser = {

            id: newUser.id,

            name: newUser.name,

            email: newUser.email,

            phone: newUser.phone

        };

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );

        showToast("Account created successfully!", "success");

        window.location.href = "index.html";

    });

}