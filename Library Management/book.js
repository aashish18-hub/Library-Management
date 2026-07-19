document.addEventListener("DOMContentLoaded", function () {
    const savedBooksList = document.getElementById("savedBooks");
    const savedBooks = JSON.parse(localStorage.getItem("myLibrary")) || [];
    const booksByGenre = {
        "Fiction": [
            { name: "The Great Gatsby", pdf: "TheGreatGatsby.pdf" },
            { name: "To Kill a Mockingbird", pdf: "ToKillAMockingbird.pdf" }
        ],
        "Science Fiction": [
            { name: "Dune", pdf: "Dune.pdf" },
            { name: "The War of the Worlds", pdf: "TheWarOfTheWorlds.pdf" }
        ],
        "Mystery": [
            { name: "Sherlock Holmes", pdf: "SherlockHolmes.pdf" },
            { name: "Gone Girl", pdf: "GoneGirl.pdf" }
        ],
        "Romance": [
            { name: "Pride and Prejudice", pdf: "PrideAndPrejudice.pdf" },
            { name: "Me Before You", pdf: "MeBeforeYou.pdf" }
        ],
        "Fantasy": [
            { name: "Harry Potter", pdf: "HarryPotter.pdf" },
            { name: "The Hobbit", pdf: "TheHobbit.pdf" }
        ]
    };

    function renderBooks() {
        savedBooksList.innerHTML = "";
        savedBooks.forEach((book, index) => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="pdfs/${book.pdf}" target="_blank">${book.name}</a>`;
            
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

    document.querySelectorAll(".genre").forEach(genreElement => {
        genreElement.addEventListener("click", function () {
            const genre = this.textContent;
            const bookListContainer = document.getElementById("bookList");
            bookListContainer.innerHTML = "";
            
            if (booksByGenre[genre]) {
                booksByGenre[genre].forEach(book => {
                    const bookItem = document.createElement("li");
                    bookItem.innerHTML = `<a href="pdfs/${book.pdf}" target="_blank">${book.name}</a>`;
                    
                    const favBtn = document.createElement("button");
                    favBtn.textContent = "Add to My Library";
                    favBtn.onclick = function () {
                        addBook(book);
                    };
                    
                    bookItem.appendChild(favBtn);
                    bookListContainer.appendChild(bookItem);
                });
            }
        });
    });

    function addBook(book) {
        if (book && !savedBooks.some(saved => saved.name === book.name)) {
            savedBooks.push(book);
            localStorage.setItem("myLibrary", JSON.stringify(savedBooks));
            renderBooks();
        }
    }

    renderBooks();
});
