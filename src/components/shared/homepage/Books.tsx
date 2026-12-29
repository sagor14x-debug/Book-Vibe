
import React from "react";
import BookCard from "../BookCard";
import { IBook } from "@/types/books.type";

const getBooks = async () => {
  const res = await fetch("https://book-vibe-alpha.vercel.app/booksData.json",{   
    cache: "no-store"
      });

  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }

  return res.json();
};

const Books = async () => {
  const booksData = await getBooks();

  return (
    <section className="container mx-auto mb-20 px-4b">

      {/* Section Heading */}
      <div className="text-center mb-12">
        <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600 mb-3">
          Explore Our Collection
        </p>

        <h2 className="text-4xl font-bold text-gray-900">
          Discover Your Next{" "}
          <span className="text-blue-600">Book</span>
        </h2>

        <p className="text-gray-500 mt-3">
          Explore our collection of amazing books and stories.
        </p>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {booksData.slice(0, 6).map((book: IBook) => (
          <BookCard key={book.bookId} book={book} />
        ))}
      </div>

    </section>
  );
};

export default Books;
