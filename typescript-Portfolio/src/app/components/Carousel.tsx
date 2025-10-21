"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Carousel: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    import("flowbite").then((module) => {
      if (typeof window !== "undefined" && module?.initFlowbite) {
        module.initFlowbite();
      }
    });
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div className="w-full max-w-screen-lg mx-auto bg-gray-100 dark:bg-gray-800 rounded-xl py-8 px-4">
      <h2 className="text-3xl font-bold text-center mb-6 dark:text-white text-gray-900 bg-gray-200 dark:bg-gray-700 rounded-lg py-4">CRAFTS</h2>
      <div
        id="animation-carousel"
        className="relative w-full"
        data-carousel="slide"
      >
        {/* Carousel wrapper */}
        <div className="relative h-64 md:h-96 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
        {/* Item 1 */}
        <div className="block duration-700 ease-in-out" data-carousel-item="active">
          <div className="flex flex-col items-center justify-center w-full h-64 md:h-96">
            <div className="relative w-full h-64 md:h-[28rem] flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-lg">
              <Image
                src="/images/api-integration.webp"
                alt="API Integration"
                fill
                className="object-contain"
                priority
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-gray-800 dark:text-white">
              API Integration
            </p>
          </div>
        </div>
        {/* Item 2 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <div className="flex flex-col items-center justify-center w-full h-64 md:h-96">
            <div className="relative w-full h-48 md:h-80 flex items-center justify-center">
              <Image
                src="/images/ecommerce1.webp"
                alt="E-Commerce"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-gray-800 dark:text-white">
              E-Commerce
            </p>
          </div>
        </div>
        {/* Item 3 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <div className="flex flex-col items-center justify-center w-full h-64 md:h-96">
            <div className="relative w-full h-48 md:h-80 flex items-center justify-center">
              <Image
                src="/images/backend=development.webp"
                alt="Backend Development"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-gray-800 dark:text-white">
              Backend Development
            </p>
          </div>
        </div>
        {/* Item 4 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <div className="flex flex-col items-center justify-center w-full h-64 md:h-96">
            <div className="relative w-full h-48 md:h-80 flex items-center justify-center">
              <Image
                src="/images/logistics.webp"
                alt="Logistics"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-gray-800 dark:text-white">
              Logistics
            </p>
          </div>
        </div>
        {/* Item 5 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <div className="flex flex-col items-center justify-center w-full h-64 md:h-96">
            <div className="relative w-full h-48 md:h-80 flex items-center justify-center">
              <Image
                src="/images/ui-ux-design.webp"
                alt="UI/UX Design"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-gray-800 dark:text-white">
              UI/UX Design
            </p>
          </div>
        </div>

      </div>

      {/* Slider controls */}
      <button
        type="button"
        className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        data-carousel-prev
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70">
          <svg
            className="w-4 h-4 text-black dark:text-gray-800 rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 6 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 1 1 5l4 4"
            />
          </svg>
          <span className="sr-only">Previous</span>
        </span>
      </button>

      <button
        type="button"
        className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        data-carousel-next
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70">
          <svg
            className="w-4 h-4 text-black dark:text-gray-800 rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 6 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m1 9 4-4-4-4"
            />
          </svg>
          <span className="sr-only">Next</span>
        </span>
      </button>
    </div>
    </div>
  );
};


export default Carousel;
