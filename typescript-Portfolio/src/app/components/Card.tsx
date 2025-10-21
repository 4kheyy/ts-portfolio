"use client";

import Image from "next/image";
import React from "react";

interface BlogCardProps {
  title: string;
  description: string;
  imageUrl: string;
  link?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  description,
  imageUrl,
  link = "#",
}) => {
  return (
    <div className="max-w-sm bg-gray-100 border border-gray-300 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 transition">
  {/* Image */}
  <div className="relative w-full h-48">
    <Image
       src={imageUrl}
    alt={title}
    height="1000"
    width="1000"
    className="object-cover"
    sizes="(max-width: 768px) 100vw, 33vw"
    priority
    />
  </div>

  {/* Card Content */}
  <div className="p-5">
    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
      {title}
    </h5>

    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
      {description}
    </p>

    <a
      href={link}
      className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-gray-900 bg-gray-300 rounded-lg hover:bg-gray-400 focus:ring-4 focus:outline-none focus:ring-gray-200 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-500 transition"
    >
      Link
      <svg
        className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 14 10"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M1 5h12m0 0L9 1m4 4L9 9"
        />
      </svg>
    </a>
  </div>
</div>

  );
};

export default BlogCard;
