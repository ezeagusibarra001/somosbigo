import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import React from "react";

interface PaginatorProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Paginator: React.FC<PaginatorProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getPageNumbers = () => {
    let pages = [];
    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, "...", totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        ];
      } else {
        pages = [
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        ];
      }
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center space-x-1 mt-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-30"
      >
        <ChevronLeftIcon />
      </button>
      {getPageNumbers().map((page, index) =>
        page === "..." ? (
          <span
            key={index}
            className="p-2 w-8 h-8 text-sm flex justify-center items-center rounded-full text-grey-500"
          >
            {page}
          </span>
        ) : (
          <button
            key={index}
            onClick={() => onPageChange(page as number)}
            className={`p-2 w-8 h-8 text-sm flex justify-center items-center rounded-full ${
              page === currentPage
                ? "bg-primary-500 text-cream"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {page}
          </button>
        )
      )}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-30"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
};

export default Paginator;
