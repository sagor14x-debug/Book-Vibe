
"use client";

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import React, { useContext } from "react";

const WishListButton = ({ book }: { book: IBook }) => {
  const { wishList, setWishList } = useContext(BooksContext);

  const handleAddToWishList = () => {
    const isAlreadyAdded = wishList.some(
      (wishBook) => wishBook.bookId === book.bookId
    );

    if (isAlreadyAdded) {
      alert("This book is already in your wishlist!");
      return;
    }

    setWishList([...wishList, book]);

    alert(`"${book.bookName}" added to your wishlist!`);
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
