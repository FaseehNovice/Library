
const myLibrary = [];

function Book(title, author, pages, isBookRead){
    
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isBookRead = isBookRead;
    this.info = function(){
        console.log(`${this.title} by ${this.author}, ${this.pages} pages, ${this.isBookRead} yet`)
    }
}

Book.addBookToLibrary = function(title, author, pages, isBookRead){
    const book = new Book(title, author, pages, isBookRead);
    myLibrary.push(book);
}

Book.addBookToLibrary("Chronicles Of narnia" ,"J.K Rowling", 324 , "read");
Book.addBookToLibrary("Harry Potter","Adolphin", 293 , "not read");

function displayAllBooks(lib){
    lib.forEach(book => book.info());
}
displayAllBooks(myLibrary);
