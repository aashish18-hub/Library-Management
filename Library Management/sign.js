document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Stop form from submitting

            const username = document.getElementById("username").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();
            const confirmPassword = document.getElementById("confirmPassword").value.trim();

            // Check if username is empty
            if (username === "") {
                alert("Username cannot be empty!");
                return;
            }

            // Check if email is valid
            if (!email.includes("@") || !email.includes(".")) {
                alert("Enter a valid email!");
                return;
            }

            // Check if password meets criteria (8 chars, 1 uppercase, 1 special character)
            if (password.length < 8 || !/[A-Z]/.test(password) || !/[!@#$%^&*]/.test(password)) {
                alert("Password must be at least 8 characters, include 1 uppercase letter, and 1 special character!");
                return;
            }

            // Check if passwords match
            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            // Save user data (For now, just saving in localStorage)
            localStorage.setItem("registeredUser", JSON.stringify({ username, email }));

            alert("Signup successful! You can now log in.");

            // Redirect to login page
            window.location.href = "login.html";
        });
    }
});
