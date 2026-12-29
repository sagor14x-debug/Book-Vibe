
import React from "react";
import BookCard from "../BookCard";
import { IBook } from "@/types/books.type";

const getBooks = async (): Promise<IBook[]> => {
  try {
    const res = await fetch(
      "https://book-vibe-alpha.vercel.app/booksData.json",
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch books: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Books fetching error:", error);
    return [];
  }
};

const Books = async () => {
  const booksData = await getBooks();

  return (
    <section className="container mx-auto mb-20 px-4">
      {/* Section Heading */}
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-600">
          Explore Our Collection
        </p>

        <h2 className="text-4xl font-bold text-gray-900">
          Discover Your{" "}
          <span className="text-blue-600">Next Book</span>
        </h2>

        <p className="mt-3 text-gray-500">
          Explore our collection of amazing books and stories.
        </p>
      </div>

      {/* Books Grid */}
      {booksData.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {booksData.slice(0, 6).map((book: IBook) => (
            <BookCard key={book.bookId} book={book} />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-gray-500">
          Unable to load books. Please try again later.
        </p>
      )}
    </section>
  );
};

export default Books;
