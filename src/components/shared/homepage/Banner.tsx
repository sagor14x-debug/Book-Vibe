
import Image from "next/image";
import Link from "next/link";
import bannerImg from "@/assets/hero_img.jpg";

const Banner = () => {
  return (
    <section className="px-4 mt-16 py-10 md:py-46">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 px-6 py-12 md:px-14 md:py-16 lg:px-20">

          {/* Decorative Background */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-12 md:grid-cols-2">

            {/* Left Content */}
            <div className="space-y-6 text-center md:text-left">

              <span className="inline-block rounded-full border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-semibold text-emerald-700">
                Discover Your Next Favorite Book
              </span>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                Books to Freshen Up
                <span className="block text-emerald-600">
                  Your Bookshelf.
                </span>
              </h1>

              <p className="mx-auto max-w-lg text-base leading-7 text-slate-600 md:mx-0 md:text-lg">
                Explore a world of stories, knowledge, and inspiration.
                Find your next great read and make every page count.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">

                <Link
                  href="/books"
                  className="btn border-none bg-emerald-600 px-7 text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700"
                >
                  Explore Books
                  <span>→</span>
                </Link>

                {/* Learn More - No Action */}
                <button
                  type="button"
                  className="btn btn-outline border-slate-300 px-7 text-slate-700 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                >
                  Learn More
                </button>

              </div>

              {/* Small Info */}
              <div className="flex items-center justify-center gap-6 pt-4 md:justify-start">

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    1000+
                  </h3>
                  <p className="text-sm text-slate-500">
                    Books Available
                  </p>
                </div>

                <div className="h-10 w-px bg-slate-300" />

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    500+
                  </h3>
                  <p className="text-sm text-slate-500">
                    Happy Readers
                  </p>
                </div>

              </div>
            </div>

            {/* Right Image */}
            <div className="relative mx-auto w-full max-w-md">

              <div className="absolute inset-5 rounded-full bg-emerald-300/30 blur-3xl" />

              <div className="relative rounded-3xl border border-white/70 bg-white/50 p-4 shadow-2xl shadow-emerald-900/10 backdrop-blur-sm">

                <Image
                  src={bannerImg}
                  alt="Explore our book collection"
                  width={600}
                  height={500}
                  priority
                  className="h-auto w-full rounded-2xl object-cover"
                />

              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white bg-white px-5 py-3 shadow-xl md:-left-8">

                <p className="text-sm font-semibold text-slate-800">
                  Read More, Grow More
                </p>

                <p className="text-xs text-emerald-600">
                  Your journey starts here
                </p>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
