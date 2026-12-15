import { IBook } from '@/types/books.type';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface IBookCardProps {
  book: IBook;
}
const BookCard = ({book}: IBookCardProps ) => {
    return (
         <div
           
            className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >

            {/* Book Image */}
            <div className="relative h-[280px] bg-gray-100 overflow-hidden">

              <Image
                src={book.image}
                alt={book.bookName}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain p-5 group-hover:scale-105 transition-transform duration-500"
              />

              {/* Category Badge */}
              <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                {book.category}
              </span>

            </div>

            {/* Book Information */}
            <div className="p-5">

              {/* Rating */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-yellow-500">
                  <span>★</span>
                  <span className="text-sm font-bold text-gray-800">
                    {book.rating}
                  </span>
                </div>

                <span className="text-xs text-gray-400">
                  {book.totalPages} Pages
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                {book.bookName}
              </h3>

              {/* Author */}
              <p className="text-sm text-gray-500 mt-1">
                By {book.author}
              </p>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-6 mt-4 line-clamp-3">
                {book.review}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {book.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="text-xs font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Publisher Info */}
              <div className="flex justify-between items-center border-t border-gray-100 mt-5 pt-4">
                <div>
                  <p className="text-xs text-gray-400">Publisher</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {book.publisher}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-400">Published</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {book.yearOfPublishing}
                  </p>
                </div>
              </div>

              {/* Details Button */}
             <Link href={`/books/${book.bookId}`}>
              <button className="w-full mt-5 bg-gray-900 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition-colors duration-300">
                View Details →
              </button>
             </Link>

            </div>
          </div>
    );
};

export default BookCard;