
"use client";

import React, { useContext, useState } from "react";
import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import ListedBooksCard from "@/components/shared/ListedBooksCard";

const ListedBooks = () => {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error("ListedBooks must be used within BooksProvider");
  }

  const { readBooks, wishList } = context;

  const [sortBy, setSortBy] = useState("default");

  // Sort Function
  const sortBooks = (books: IBook[]) => {
    const sortedBooks = [...books];

    if (sortBy === "rating") {
      return sortedBooks.sort(
        (a, b) => b.rating - a.rating
      );
    }

    if (sortBy === "pages") {
      return sortedBooks.sort(
        (a, b) => b.totalPages - a.totalPages
      );
    }

    if (sortBy === "year") {
      return sortedBooks.sort(
        (a, b) =>
          Number(b.yearOfPublishing) -
          Number(a.yearOfPublishing)
      );
    }

    return sortedBooks;
  };

  const sortedReadBooks = sortBooks(readBooks);
  const sortedWishList = sortBooks(wishList);

  return (
    <div className="container mx-auto px-4 py-20">

      {/* Page Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">
          Listed Books
        </h1>

        <p className="mt-3 text-base-content/60">
          Manage your read books and wishlist collection.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

        <div className="bg-primary/10 rounded-xl p-6">
          <p className="text-base-content/70">
            Total Read Books
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {readBooks.length}
          </h2>
        </div>

        <div className="bg-secondary/10 rounded-xl p-6">
          <p className="text-base-content/70">
            Total Wishlist Books
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {wishList.length}
          </h2>
        </div>

      </div>

      {/* Tabs */}
      <div className="tabs tabs-lift">

        {/* Read Books Tab */}
        <input
          type="radio"
          name="listed_books_tabs"
          className="tab"
          aria-label={`Read Books (${readBooks.length})`}
          defaultChecked
        />

        <div className="tab-content bg-base-100 border-base-300 p-4 md:p-6">

          {/* Sticky Sort Dropdown */}
          <div className="sticky top-16 z-40 bg-base-100 py-4 text-center shadow-md rounded-xl mb-8">

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select select-success"
            >
              <option value="default">Sort by</option>
              <option value="rating">Rating</option>
              <option value="pages">Number of Pages</option>
              <option value="year">Published Year</option>
            </select>

          </div>

          {readBooks.length === 0 ? (
            <div className="text-center py-12 bg-base-200 rounded-xl">
              <p className="text-base-content/60">
                You haven't added any read books yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {sortedReadBooks.map((book: IBook) => (
                <ListedBooksCard
                  key={book.bookId}
                  book={book}
                />
              ))}
            </div>
          )}

        </div>

        {/* Wishlist Tab */}
        <input
          type="radio"
          name="listed_books_tabs"
          className="tab"
          aria-label={`Wishlist Books (${wishList.length})`}
        />

        <div className="tab-content bg-base-100 border-base-300 p-4 md:p-6">

          {/* Sticky Sort Dropdown */}
          <div className="sticky top-16 z-40 bg-base-100 py-4 text-center shadow-md rounded-xl mb-8">

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select select-success"
            >
              <option value="default">Sort by</option>
              <option value="rating">Rating</option>
              <option value="pages">Number of Pages</option>
              <option value="year">Published Year</option>
            </select>

          </div>

          {wishList.length === 0 ? (
            <div className="text-center py-12 bg-base-200 rounded-xl">
              <p className="text-base-content/60">
                Your wishlist is empty.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {sortedWishList.map((book: IBook) => (
                <ListedBooksCard
                  key={book.bookId}
                  book={book}
                />
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default ListedBooks;
