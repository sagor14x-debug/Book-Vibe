
"use client";

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import React, { useContext } from "react";
import { toast } from "react-toastify";

const ReadButton = ({ book }: { book: IBook }) => {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error("ReadButton must be used within BooksProvider");
  }

  const { readBooks, setReadBooks } = context;

  const handleReadBook = () => {
    // Check if book already exists
    const isAlreadyAdded = readBooks.some(
      (item: IBook) => item.bookId === book.bookId
    );

    if (isAlreadyAdded) {
      alert("This book is already in your Read Books list!");
      return;
    }

    // Add book to Read Books
    setReadBooks([...readBooks, book]);

    toast.success(`You have added "${book.bookName}" to your Read Books list!`);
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
