
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IBook } from "@/types/books.type";

const ListedBooksCard = ({ book }: { book: IBook }) => {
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

export default ListedBooksCard;
