
"use client";

import React, { useContext } from "react";
import { BooksContext } from "@/context/BooksContext";

const ListedBooks = () => {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error("ListedBooks must be used within BooksProvider");
  }

  const { readBooks } = context;

  console.log(readBooks, "readBooks");

  return (
    <div className="container mx-auto px-4 py-30">
      <h1 className="text-3xl font-bold">
        Listed Books
      </h1>

      <p className="mt-4 text-base-content/70">
        Total Read Books: {readBooks.length}
      </p>
    </div>
  );
};

export default ListedBooks;
