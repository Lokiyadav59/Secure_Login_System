
const welcomeName = document.getElementById("welcomeName");
const welcomeEmail = document.getElementById("welcomeEmail");
const dashboardMessage = document.getElementById("dashboardMessage");
const logoutBtn = document.getElementById("logoutBtn");

// Load logged-in user details
async function loadDashboard() {
    try {
        const response = await fetch("/api/dashboard", {
            credentials: "same-origin"
        });

        const result = await response.json();

        if (!response.ok) {
            window.location.href = "/";
            return;
        }

        welcomeName.textContent = `Welcome, ${result.user.name}!`;
        welcomeEmail.textContent = result.user.email;
        dashboardMessage.textContent = result.message;

    } catch (error) {
        dashboardMessage.textContent = "Unable to load dashboard.";
        dashboardMessage.style.color = "#ff7777";
    }
}

// Logout functionality
logoutBtn.addEventListener("click", async () => {
    logoutBtn.disabled = true;
    logoutBtn.textContent = "Logging out...";

    try {
        const response = await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "same-origin"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Logout failed");
        }

        window.location.href = "/";

    } catch (error) {
        dashboardMessage.textContent = error.message;
        dashboardMessage.style.color = "#ff7777";

        logoutBtn.disabled = false;
        logoutBtn.textContent = "Logout";
    }
});

// Start dashboard
loadDashboard();
