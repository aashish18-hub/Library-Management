// Book Data
const books = {
    fiction: ["To Kill a Mockingbird", "The Great Gatsby", "1984", "Pride and Prejudice"],
    scienceFiction: ["Dune", "Ender's Game", "Neuromancer", "Snow Crash"],
    mystery: ["The Girl with the Dragon Tattoo", "Gone Girl", "The Da Vinci Code"],
    romance: ["The Notebook", "Pride and Prejudice", "Me Before You"],
    fantasy: ["Harry Potter", "The Hobbit", "The Name of the Wind"],
};

// Display Books
function showBooks(category) {
    if (!books[category]) {
        alert("No books available in this category.");
        return;
    }
    document.querySelector(".books-container").style.display = "block";
    let bookList = document.getElementById("bookList");
    bookList.innerHTML = books[category].map(book => `<li>${book}</li>`).join("");
}

// Search Books with Validation
function searchBooks() {
    let query = document.getElementById("searchBar").value.trim().toLowerCase();
    let searchError = document.getElementById("searchError");

    if (query === "") {
        searchError.textContent = "Please enter a book name!";
        return;
    }

    searchError.textContent = "";
    let found = false;

    for (let category in books) {
        if (books[category].some(book => book.toLowerCase().includes(query))) {
            showBooks(category);
            found = true;
            break;
        }
    }

    if (!found) {
        alert("No books found with that name.");
    }
}
