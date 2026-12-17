
"use client";

import React, { useContext } from "react";
import { BooksContext } from "@/context/BooksContext";
import Image from "next/image";
import Link from "next/link";
import { IBook } from "@/types/books.type";

const ListedBooks = () => {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error("ListedBooks must be used within BooksProvider");
  }

  const { readBooks, wishList } = context;

  const BookCard = ({
    book,
    index,
  }: {
    book: IBook;
    index: number;
  }) => {
    return (
      <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-lg transition-shadow">
        <figure className="bg-base-200 p-5">
          <Image
            src={book.image}
            alt={book.bookName}
            width={150}
            height={190}
            className="h-48 w-auto object-contain rounded-lg"
          />
        </figure>

        <div className="card-body p-5">
          <div className="flex justify-between items-center gap-2">
            <span className="badge badge-primary badge-outline">
              {book.category}
            </span>

            <span className="text-sm font-medium">
              ⭐ {book.rating}
            </span>
          </div>

          <h2 className="card-title text-lg">
            {book.bookName}
          </h2>

          <p className="text-sm text-base-content/60">
            By {book.author}
          </p>

          <div className="divider my-1"></div>

          <div className="flex justify-between text-sm">
            <span>Pages</span>
            <span className="font-semibold">
              {book.totalPages}
            </span>
          </div>

          <div className="card-actions mt-3">
            <Link
              href={`/books/${book.bookId}`}
              className="btn btn-primary btn-sm w-full"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    );
  };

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

      {/* Read Books Section */}
      <section className="mb-16">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            Read Books
          </h2>

          <span className="badge badge-primary badge-lg">
            {readBooks.length} Books
          </span>
        </div>

        {readBooks.length === 0 ? (
          <div className="text-center py-12 bg-base-200 rounded-xl">
            <p className="text-base-content/60">
              You haven't added any read books yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {readBooks.map((book: IBook, index: number) => (
              <BookCard
                key={book.bookId}
                book={book}
                index={index}
              />
            ))}
          </div>
        )}

      </section>

      {/* Wishlist Section */}
      <section>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            My Wishlist
          </h2>

          <span className="badge badge-secondary badge-lg">
            {wishList.length} Books
          </span>
        </div>

        {wishList.length === 0 ? (
          <div className="text-center py-12 bg-base-200 rounded-xl">
            <p className="text-base-content/60">
              Your wishlist is empty.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishList.map((book: IBook, index: number) => (
              <BookCard
                key={book.bookId}
                book={book}
                index={index}
              />
            ))}
          </div>
        )}

      </section>

    </div>
  );
};

export default ListedBooks;
