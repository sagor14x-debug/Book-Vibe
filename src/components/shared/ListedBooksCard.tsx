
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IBook } from "@/types/books.type";

const ListedBooksCard = ({ book }: { book: IBook }) => {
  return (
    <div className="group flex flex-col sm:flex-row gap-5 sm:gap-7 bg-base-100 border border-base-300 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-primary/40">

      {/* Book Image */}
      <div className="flex justify-center items-center shrink-0 bg-base-200 rounded-xl p-4 sm:w-48 sm:min-h-56">
        <Image
          src={book.image}
          alt={book.bookName}
          width={150}
          height={200}
          className="w-32 h-44 sm:w-36 sm:h-48 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Book Information */}
      <div className="flex flex-col flex-1 justify-between gap-4 py-1">

        {/* Top Section */}
        <div>
          <div className="flex flex-wrap justify-between items-center gap-3 mb-3">

            <span className="badge badge-primary badge-outline px-3 py-3 font-medium">
              {book.category}
            </span>

            <span className="flex items-center gap-1 text-sm font-semibold">
              <span className="text-yellow-500">★</span>
              {book.rating}
              <span className="text-base-content/50 font-normal">
                / 5
              </span>
            </span>

          </div>

          <h2 className="text-xl sm:text-2xl font-bold leading-snug group-hover:text-primary transition-colors">
            {book.bookName}
          </h2>

          <p className="text-sm sm:text-base text-base-content/60 mt-2">
            By <span className="font-medium text-base-content">{book.author}</span>
          </p>
        </div>

        {/* Book Details */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

          <div className="bg-base-200/70 rounded-xl p-3">
            <p className="text-xs text-base-content/50 mb-1">
              Total Pages
            </p>
            <p className="text-base font-bold">
              {book.totalPages}
            </p>
          </div>

          <div className="bg-base-200/70 rounded-xl p-3">
            <p className="text-xs text-base-content/50 mb-1">
              Published Year
            </p>
            <p className="text-base font-bold">
              {book.yearOfPublishing}
            </p>
          </div>

          <div className="bg-base-200/70 rounded-xl p-3 col-span-2 sm:col-span-1">
            <p className="text-xs text-base-content/50 mb-1">
              Publisher
            </p>
            <p className="text-sm font-bold truncate">
              {book.publisher}
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pt-3 border-t border-base-300">

          <span className="text-sm text-base-content/50">
            Book ID: #{book.bookId}
          </span>

          <Link
            href={`/books/${book.bookId}`}
            className="btn btn-primary btn-sm sm:btn-md px-6"
          >
            View Details
            <span>→</span>
          </Link>

        </div>

      </div>
    </div>
  );
};

export default ListedBooksCard;
