
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white mt-20">
      <div className="container mx-auto px-4 lg:px-10 pt-14 pb-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold">
              <span className="text-emerald-400">Book</span> Vibe
            </Link>

            <p className="text-gray-400 text-sm leading-7 mt-4 max-w-xs">
              Discover your next favorite book. Explore a world of stories,
              knowledge, and inspiration with Book Vibe.
            </p>

            <div className="flex gap-3 mt-5">
              <a href="https://facebook.com" target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 transition">
                f
              </a>

              <a href="https://github.com" target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 transition">
                G
              </a>

              <a href="https://linkedin.com" target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 transition">
                in
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-emerald-400 transition">Home</Link></li>
              <li><Link href="/listed-books" className="hover:text-emerald-400 transition">Listed Books</Link></li>
              <li><Link href="/pages-to-read" className="hover:text-emerald-400 transition">Pages to Read</Link></li>
              <li><Link href="/about" className="hover:text-emerald-400 transition">About Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Explore</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/books" className="hover:text-emerald-400 transition">All Books</Link></li>
              <li><Link href="/categories" className="hover:text-emerald-400 transition">Categories</Link></li>
              <li><Link href="/authors" className="hover:text-emerald-400 transition">Popular Authors</Link></li>
              <li><Link href="/wishlist" className="hover:text-emerald-400 transition">My Wishlist</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Get In Touch</h3>
            <p className="text-sm text-gray-400 leading-7">
              Have questions or suggestions? We'd love to hear from you.
            </p>

            <a
              href="mailto:support@bookvibe.com"
              className="inline-block mt-4 text-emerald-400 text-sm hover:text-emerald-300 transition"
            >
              support@bookvibe.com
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Book Vibe. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-emerald-400 transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-emerald-400 transition">
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
