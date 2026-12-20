
"use client";

import React, { useContext } from "react";
import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import ListedBooksCard from "@/components/shared/ListedBooksCard";

const ListedBooks = () => {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error("ListedBooks must be used within BooksProvider");
  }

  const { readBooks, wishList } = context;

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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">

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

        {/* Read Books */}
        <input
          type="radio"
          name="listed_books_tabs"
          className="tab"
          aria-label={`Read Books (${readBooks.length})`}
          defaultChecked
        />

        <div className="tab-content bg-base-100 border-base-300 p-4 md:p-6">

          {readBooks.length === 0 ? (
            <div className="text-center py-12 bg-base-200 rounded-xl">
              <p className="text-base-content/60">
                You haven't added any read books yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {readBooks.map((book: IBook) => (
                <ListedBooksCard
                  key={book.bookId}
                  book={book}
                />
              ))}
            </div>
          )}

        </div>

        {/* Wishlist */}
        <input
          type="radio"
          name="listed_books_tabs"
          className="tab"
          aria-label={`Wishlist Books (${wishList.length})`}
        />

        <div className="tab-content bg-base-100 border-base-300 p-4 md:p-6">

          {wishList.length === 0 ? (
            <div className="text-center py-12 bg-base-200 rounded-xl">
              <p className="text-base-content/60">
                Your wishlist is empty.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishList.map((book: IBook) => (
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
