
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
  const [activeTab, setActiveTab] = useState("read");

  // Sort Function
  const sortBooks = (books: IBook[]) => {
    const sortedBooks = [...books];

    if (sortBy === "rating") {
      return sortedBooks.sort((a, b) => b.rating - a.rating);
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
    <div className="container mx-auto px-4 pt-28 pb-20 mt-16">

      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold">
          Listed Books
        </h1>

        <p className="mt-3 text-base-content/60">
          Manage your read books and wishlist collection.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
          <p className="text-sm text-base-content/60">
            Total Read Books
          </p>

          <h2 className="text-3xl font-bold mt-2 text-primary">
            {readBooks.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-secondary/20 bg-secondary/5 p-6">
          <p className="text-sm text-base-content/60">
            Total Wishlist Books
          </p>

          <h2 className="text-3xl font-bold mt-2 text-secondary">
            {wishList.length}
          </h2>
        </div>

      </div>

      {/* Sticky Tabs + Sort Section */}
      <div className="sticky top-16 z-40 bg-base-100/95 backdrop-blur-xl border border-base-300/70 rounded-2xl shadow-lg mb-8">

        {/* Tabs */}
        <div className="flex justify-center pt-5 px-3">

          <div className="flex items-center gap-2 bg-base-200/80 p-1.5 rounded-xl w-full sm:w-auto">

            <button
              onClick={() => setActiveTab("read")}
              className={`flex-1 sm:flex-none px-5 md:px-8 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                activeTab === "read"
                  ? "bg-primary text-primary-content shadow-md"
                  : "text-base-content/60 hover:text-base-content hover:bg-base-300"
              }`}
            >
              Read Books
              <span className="ml-2 badge badge-sm">
                {readBooks.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("wishlist")}
              className={`flex-1 sm:flex-none px-5 md:px-8 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                activeTab === "wishlist"
                  ? "bg-primary text-primary-content shadow-md"
                  : "text-base-content/60 hover:text-base-content hover:bg-base-300"
              }`}
            >
              Wishlist Books
              <span className="ml-2 badge badge-sm">
                {wishList.length}
              </span>
            </button>

          </div>

        </div>

        {/* Professional Colorful Sort By */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 py-5 px-4">

          {/* Sort Label */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M6 12h12" />
                <path d="M10 18h4" />
              </svg>
            </div>

            <div>
              <p className="text-sm font-bold text-base-content">
                Sort Books
              </p>
              <p className="text-xs text-base-content/50">
                Organize your collection
              </p>
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-60">

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select select-bordered w-full rounded-xl font-semibold bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-blue-500/10 border-violet-400/40 text-base-content hover:border-violet-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 shadow-sm transition-all duration-300 cursor-pointer"
            >
              <option value="default">✦ Default Order</option>
              <option value="rating">⭐ Highest Rating</option>
              <option value="pages">📚 Total Pages</option>
              <option value="year">📅 Published Year</option>
            </select>

            {/* Gradient Bottom Accent */}
            <div className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500 pointer-events-none" />

          </div>

        </div>

      </div>

      {/* Read Books */}
      {activeTab === "read" && (
        <div className="space-y-6">

          {readBooks.length === 0 ? (
            <div className="text-center py-16 bg-base-200/50 rounded-2xl border border-dashed border-base-300">
              <h3 className="text-xl font-semibold">
                No Read Books Yet
              </h3>

              <p className="text-base-content/60 mt-2">
                Start adding books to your read collection.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {sortedReadBooks.map((book: IBook, index: number) => (
                <ListedBooksCard
                  key={`${book.bookId}-${index}`}
                  book={book}
                />
              ))}
            </div>
          )}

        </div>
      )}

      {/* Wishlist Books */}
      {activeTab === "wishlist" && (
        <div className="space-y-6">

          {wishList.length === 0 ? (
            <div className="text-center py-16 bg-base-200/50 rounded-2xl border border-dashed border-base-300">
              <h3 className="text-xl font-semibold">
                Your Wishlist Is Empty
              </h3>

              <p className="text-base-content/60 mt-2">
                Add your favorite books to your wishlist.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {sortedWishList.map((book: IBook, index: number) => (
                <ListedBooksCard
                  key={`${book.bookId}-${index}`}
                  book={book}
                />
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default ListedBooks;
