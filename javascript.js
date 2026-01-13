const myLibrary = [];

const main = document.querySelector(".main");
const dialog = document.querySelector("dialog");
const addBtn = document.querySelector(".btn-add");
const form = dialog.querySelector("form");
const cancelBtn = document.querySelector(".btn-cancel");

function Book(title, author, pages, isBookRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isBookRead = isBookRead;
}

Book.addBookToLibrary = function (title, author, pages, isBookRead) {
    myLibrary.push(new Book(title, author, pages, isBookRead));
    renderLibrary();
};

function renderLibrary() {
    main.innerHTML = "";

    myLibrary.forEach(book => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <div class="container">
                <h4 class="title">${book.title}</h4>
                <p class="author"><em>by ${book.author}</em></p>
                <p class="pages">${book.pages} pages</p>

                <label class="switch">
                    <input type="checkbox" ${book.isBookRead ? "checked" : ""}>
                    <span class="slider"></span>
                </label>
                <div class="toggle-read">
                    ${book.isBookRead ? "Read" : "Not Read"}
                </div>

                <button class="btn-delete">Delete</button>
            </div>
        `;

        card.querySelector("input[type='checkbox']")
            .addEventListener("change", e => {
                book.isBookRead = e.target.checked;
                renderLibrary();
            });

        card.querySelector(".btn-delete")
            .addEventListener("click", () => {
                const index = myLibrary.findIndex(b => b.id === book.id);
                myLibrary.splice(index, 1);
                renderLibrary();
            });

        main.appendChild(card);
    });
}

addBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    form.reset();
    dialog.close();
});

form.addEventListener("submit", e => {
    e.preventDefault();

    Book.addBookToLibrary(
        title.value.trim(),
        author.value.trim(),
        pages.value.trim(),
        read.checked
    );

    form.reset();
    dialog.close();
});

Book.addBookToLibrary("Chronicles of Narnia", "C.S. Lewis", 324, true);
Book.addBookToLibrary("Harry Potter", "J.K. Rowling", 293, false);
