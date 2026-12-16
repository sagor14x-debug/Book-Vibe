


"use client";

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import React, { useContext } from "react";

const ReadButton = ({book} : {book: IBook} ) => {

const booksProvider = useContext(BooksContext);
const {readBooks, setReadBooks} = useContext(BooksContext);
console.log("booksProvider", booksProvider); 

  const handleReadBook = () => {
    // alert("Enjoy reading your book!");
    console.log("read book button triggered", book);

    setReadBooks ([...readBooks, book]);
    alert(`You have read "${book.bookName}"`);
  };

  return (
    <button
      onClick={handleReadBook}
      className="btn btn-primary px-8"
    >
      Read Book
    </button>
  );
};

export default ReadButton;
