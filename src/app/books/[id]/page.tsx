
import { IBook } from "@/types/books.type";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReadButton from "@/components/bookDetails/ReadButton";
import WishListButton from "@/components/bookDetails/WishListButton";

interface IBookDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

const getBooks = async (): Promise<IBook[]> => {
  const res = await fetch("https://book-vibe-alpha.vercel.app/booksData.json",{   
    cache: "no-store"
      });

  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }

  return res.json();
};

const BookDetailsPage = async ({
  params,
}: IBookDetailsPageProps) => {
  const { id } = await params;

  const booksData = await getBooks();

  const book = booksData.find(
    (book) => String(book.bookId) === id
  );

  if (!book) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 pt-28 pb-10">

      <div className="card lg:card-side bg-base-100 shadow-xl border border-base-300 overflow-hidden rounded-2xl">

        {/* Book Image */}
        <figure className="lg:w-2/5 bg-base-200 p-8">
          <Image
            src={book.image}
            alt={book.bookName}
            width={500}
            height={400}
            className="w-full max-w-sm h-[450px] object-contain rounded-xl shadow-lg"
          />
        </figure>

        {/* Book Information */}
        <div className="card-body lg:w-3/5 p-6 lg:p-10">

          {/* Category */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="badge badge-primary badge-outline">
              {book.category}
            </span>

            <span className="badge badge-secondary badge-outline">
              {book.yearOfPublishing}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-3xl lg:text-4xl font-bold mt-3 leading-tight">
            {book.bookName}
          </h2>

          <p className="text-base-content/60 text-lg">
            By{" "}
            <span className="font-semibold text-base-content">
              {book.author}
            </span>
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-yellow-500 text-xl">★</span>
            <span className="font-bold">{book.rating}/5</span>
            <span className="text-sm text-base-content/50">
              Book Rating
            </span>
          </div>

          <div className="divider"></div>

          {/* Book Details */}
          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="text-sm text-base-content/50">
                Total Pages
              </p>
              <p className="font-bold text-lg">
                {book.totalPages} Pages
              </p>
            </div>

            <div>
              <p className="text-sm text-base-content/50">
                Publisher
              </p>
              <p className="font-bold text-lg">
                {book.publisher}
              </p>
            </div>

            <div>
              <p className="text-sm text-base-content/50">
                Published Year
              </p>
              <p className="font-bold text-lg">
                {book.yearOfPublishing}
              </p>
            </div>

            <div>
              <p className="text-sm text-base-content/50">
                Category
              </p>
              <p className="font-bold text-lg">
                {book.category}
              </p>
            </div>
          </div>

          <div className="divider"></div>

          {/* Tags */}
          <div>
            <h3 className="font-bold mb-3">Book Tags</h3>

            <div className="flex flex-wrap gap-2">
              {book.tags.map((tag, index) => (
                <span
                  key={index}
                  className="badge badge-lg badge-outline badge-success"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Review */}
          <div className="mt-4">
            <h3 className="font-bold text-xl mb-2">
              About This Book
            </h3>

            <p className="text-base-content/70 leading-7 text-justify">
              {book.review}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="card-actions mt-6 flex flex-wrap gap-3">
            <ReadButton book={book} />
            <WishListButton book={book} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
