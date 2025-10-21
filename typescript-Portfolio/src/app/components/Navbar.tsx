"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import "flowbite";

const Navbar: React.FC = () => {
  // Ensure Flowbite JS initializes properly (for menu toggle)
  useEffect(() => {
    import("flowbite");
  }, []);

  return (
    <nav className="bg-white dark:bg-gray-900 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            KT
          </span>
        </Link>

        {/* Right-side navigation and menu button */}
        <div className="flex items-center space-x-8 md:order-2 rtl:space-x-reverse">
          <ul className="hidden md:flex space-x-8 font-medium">
            <li>
              <Link href="/" className="text-gray-900 dark:text-white-500 hover:underline">Home</Link>
            </li>
            <li>
              <Link href="#about" className="text-gray-900 dark:text-white hover:underline">About</Link>
            </li>
            <li>
              <Link href="#projects" className="text-gray-900 dark:text-white hover:underline">Projects</Link>
            </li>
            <li>
              <Link href="#contact" className="text-gray-900 dark:text-white hover:underline">Contact</Link>
            </li>
          </ul>
          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
