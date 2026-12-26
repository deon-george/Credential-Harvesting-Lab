const usernameField = document.getElementById("username");
const passwordField = document.getElementById("password");
const passwordToggle = document.getElementById("password-toggle");
const loginForm = document.getElementById("login-form");

if (passwordField && passwordToggle) {
    passwordToggle.addEventListener("click", () => {
        const showPassword = passwordField.type === "password";
        passwordField.type = showPassword ? "text" : "password";
        passwordToggle.setAttribute("aria-pressed", String(showPassword));
        passwordToggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const username = usernameField ? usernameField.value : "";
        const password = passwordField ? passwordField.value : "";

        try {
            await fetch("/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });
        } catch (err) {
            console.error("Failed to send login data:", err);
        }

        window.location.assign("https://sjcetpalai.etlab.in/user/login");
    });
}