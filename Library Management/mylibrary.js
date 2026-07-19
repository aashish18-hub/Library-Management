document.addEventListener("DOMContentLoaded", function () {
    const savedBooksList = document.getElementById("savedBooks");
    let savedBooks = JSON.parse(localStorage.getItem("myLibrary")) || [];

    function renderBooks() {
        savedBooksList.innerHTML = ""; // Clear the list before rendering
        savedBooks.forEach((book, index) => {
            const li = document.createElement("li");
            li.textContent = book;

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.onclick = function () {
                savedBooks.splice(index, 1);
                localStorage.setItem("myLibrary", JSON.stringify(savedBooks));
                renderBooks();
            };

            li.appendChild(removeBtn);
            savedBooksList.appendChild(li);
        });
    }

    renderBooks();

    // Function to add a book to My Library when favorited
    window.addBookToLibrary = function (bookName) {
        if (bookName && !savedBooks.includes(bookName)) {
            savedBooks.push(bookName);
            localStorage.setItem("myLibrary", JSON.stringify(savedBooks));
            renderBooks();
        }
    };

    // Function to remove a book from My Library
    window.removeBookFromLibrary = function (bookName) {
        savedBooks = savedBooks.filter(book => book !== bookName);
        localStorage.setItem("myLibrary", JSON.stringify(savedBooks));
        renderBooks();
    };
});
