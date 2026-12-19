
"use client";

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import React, { useContext } from "react";
import { toast } from "react-toastify";

const WishListButton = ({ book }: { book: IBook }) => {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error(
      "WishListButton must be used within BooksProvider"
    );
  }

  const { wishList, setWishList } = context;

  const handleAddToWishList = () => {
    // Check if book already exists
    const isAlreadyAdded = wishList.some(
      (wishBook: IBook) => wishBook.bookId === book.bookId
    );

    if (isAlreadyAdded) {
      alert("This book is already in your wishlist!");
      return;
    }

    // Add book to Wishlist
    setWishList([...wishList, book]);

    toast.success(`"${book.bookName}" added to your wishlist!`);
  };

  return (
    <button
      onClick={handleAddToWishList}
      className="btn btn-primary px-8"
    >
      Add to WishList
    </button>
  );
};

export default WishListButton;
