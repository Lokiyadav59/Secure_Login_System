
const authForm = document.getElementById("authForm");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const nameGroup = document.getElementById("nameGroup");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const heading = document.getElementById("heading");
const subtitle = document.getElementById("subtitle");

let currentMode = "login";

function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "#ff7777" : "#65d9a0";
}

function setMode(mode) {
    currentMode = mode;
    message.textContent = "";

    const isRegister = mode === "register";

    nameGroup.classList.toggle("hidden", !isRegister);
    nameInput.required = isRegister;

    loginTab.classList.toggle("active", !isRegister);
    registerTab.classList.toggle("active", isRegister);

    heading.textContent = isRegister ? "Create Account" : "Welcome Back";
    subtitle.textContent = isRegister
        ? "Create your secure account"
        : "Login to your secure account";

    submitBtn.textContent = isRegister ? "Register" : "Login";
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));

authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const data = {
        email,
        password
    };

    if (currentMode === "register") {
        data.name = nameInput.value.trim();

        if (password.length < 8) {
            return showMessage(
                "Password must contain at least 8 characters",
                true
            );
        }

        if (
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/[0-9]/.test(password)
        ) {
            return showMessage(
                "Password needs uppercase, lowercase and a number",
                true
            );
        }
    }

    const endpoint = currentMode === "register"
        ? "/api/auth/register"
        : "/api/auth/login";

    submitBtn.disabled = true;
    submitBtn.textContent = "Please wait...";
    message.textContent = "";

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            const validationMessage = result.errors?.[0]?.msg;

            throw new Error(
                validationMessage || result.message || "Something went wrong"
            );
        }

        showMessage(result.message);

        if (currentMode === "register") {
            authForm.reset();
            setMode("login");
            showMessage("Registration successful! Please login.");
        } else {
            window.location.href = "/dashboard.html";
        }

    } catch (error) {
        showMessage(error.message, true);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent =
            currentMode === "register" ? "Register" : "Login";
    }
});
