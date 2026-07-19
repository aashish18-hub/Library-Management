document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Stop form from submitting

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            // Check if email is valid
            if (!email.includes("@") || !email.includes(".")) {
                alert("Enter a valid email!");
                return;
            }

            // Check if password is at least 8 characters, has 1 uppercase & 1 special character
            if (password.length < 8 || !/[A-Z]/.test(password) || !/[!@#$%^&*]/.test(password)) {
                alert("Password must be at least 8 characters, include 1 uppercase letter, and 1 special character!");
                return;
            }

            // Store login session
            localStorage.setItem("loggedInUser", email);

            alert("Login successful! Welcome to the library.");

            // Redirect to home page
            window.location.href = "new1.html";
        });
    }
});
