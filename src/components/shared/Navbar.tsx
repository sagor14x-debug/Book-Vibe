"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/book.ico";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/listed-books", label: "Listed Books" },
  { href: "/read-books", label: "Read Books" },
] as const;

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close mobile menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-amber-100 bg-base-100/95 shadow-sm backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="navbar container mx-auto px-4 lg:px-10"
      >
        {/* Navbar Start */}
        <div className="navbar-start gap-2">
          <div className="relative lg:hidden" ref={dropdownRef}>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="btn btn-ghost btn-square"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {menuOpen ? (
                  <path d="M6 18 18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h8m-8 6h16" />
                )}
              </svg>
            </button>

            {menuOpen && (
              <ul
                id="mobile-nav-menu"
                className="menu menu-sm absolute left-0 z-50 mt-3 w-52 rounded-xl border border-amber-100 bg-base-100 p-2 shadow-xl"
              >
                {NAV_LINKS.map(({ href, label }) => {
                  const isActive = pathname === href;

                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        className={
                          isActive
                            ? "bg-amber-100 font-bold text-amber-800"
                            : "hover:bg-amber-50 hover:text-amber-700"
                        }
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src={logo}
              alt="Book Vibe Logo"
              width={40}
              height={40}
              unoptimized
              priority
            />
            <span className="text-xl font-extrabold tracking-tight text-base-content">
              Book <span className="text-amber-600">Vibe</span>
            </span>
          </Link>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 px-1">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-lg px-4 py-2 font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-amber-100 text-amber-800"
                        : "text-base-content/80 hover:bg-amber-50 hover:text-amber-700"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end gap-2">
          {/* Theme Toggle */}
          <label className="swap swap-rotate btn btn-circle btn-ghost hover:bg-amber-50">
            <input
              type="checkbox"
              className="theme-controller"
              value="dark"
              aria-label="Toggle dark theme"
            />

            {/* Sun Icon (fixed stroke rendering) */}
            <svg
              className="swap-off h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
            </svg>

            {/* Moon Icon */}
            <svg
              className="swap-on h-6 w-6 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21 12.79A9 9 0 0 1 11.21 3 9 9 0 1 0 21 12.79Z" />
            </svg>
          </label>

          {/* Authentication Buttons - Disabled */}
          <button
            type="button"
            disabled
            className="btn btn-sm sm:btn-md border-amber-600 bg-base-100 text-amber-700 opacity-60"
          >
            Sign In
          </button>

          <button
            type="button"
            disabled
            className="btn btn-sm sm:btn-md border-none bg-amber-600 text-white opacity-60"
          >
            Sign Up
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
