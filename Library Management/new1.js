document.addEventListener("DOMContentLoaded", function () {
    // Check if user is logged in
    let user = localStorage.getItem("loggedInUser");
    if (!user) {
        alert("Please sign up or log in first to access the library!");
        window.location.href = "login.html"; // Redirect to login page
        return;
    }

    // Set up logout functionality (ensure you have a logout button with id="logoutBtn" in your home.html)
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("loggedInUser"); // Clear login data
            alert("You have been logged out.");
            window.location.href = "login.html"; // Redirect to login page
        });
    }

    // Add search functionality
    const searchInput = document.getElementById("searchBar");
    if (searchInput) {
        searchInput.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                searchBooks();
            }
        });
    }
    const searchButton = document.querySelector(".search-box button");
    if (searchButton) {
        searchButton.addEventListener("click", searchBooks);
    }

    // Restrict access to navigation links (Categories & My Library, etc.) if user is not logged in
    let links = document.querySelectorAll("nav ul.menu a, nav ul.auth a");
    links.forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (!localStorage.getItem("loggedInUser")) {
                event.preventDefault();
                alert("You need to log in first!");
            }
        });
    });
});

// Search Function
function searchBooks() {
    let query = document.getElementById("searchBar").value.trim();
    if (query === "") {
        alert("Please enter a book name to search!");
        return;
    }
    alert("Searching for: " + query);
    window.location.href = `search.html?query=${encodeURIComponent(query)}`;
}
