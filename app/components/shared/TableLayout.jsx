"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TableLayout({
  columns,
  children,
  totalItems,
  currentPage,
  setCurrentPage,
  itemsPerPage,
}) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  return (
    <section className="text-center font-poppins flex flex-col gap-5 w-full bg-background4 max-h-screen">

      {/* Table Wrapper */}
      <div className="overflow-x-auto w-full rounded-sm">
        <table className="w-full min-w-max text-center">

          {/* Table Header */}
          <thead className="bg-background3">
            <tr className="text-textMain text-sm sm:text-base font-medium leading-[1.5]">
              {columns.map((col, index) => (
                <th
                  key={index}
                  className={`px-4 py-4 text-textMain text-sm sm:text-base font-medium ${col.className || ""}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>{children}</tbody>

        </table>
      </div>

      {/* Pagination */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between  
      gap-2 text-textMain text-sm sm:text-base font-medium ">

        {/* Left Text */}
        <p className="font-semibold">
          عرض  {indexOfFirstItem + 1} إلى {Math.min(indexOfLastItem, totalItems)} من {totalItems} عناصر
        </p>

        {/* Right Pagination Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 justify-center py-6">

          {/* Previous */}
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="flex items-center justify-center border-2 border-gray-500 rounded px-2 py-1"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Pages */}
          {[...Array(totalPages)].map((_, idx) => {
            const page = idx + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`flex items-center justify-center px-2 py-1 rounded text-xs sm:text-sm font-medium transition-all 
                  ${
                    currentPage === page
                      ? "bg-primary text-white border border-primary"
                      : "border border-gray-600 text-textMain hover:bg-[#3a3a3a]"
                  }
                `}
              >
                {page}
              </button>
            );
          })}

          {/* ... */}
          <button className="flex items-center justify-center px-3 py-1 border border-gray-600 text-textMain rounded">
            ...
          </button>

          {/* Next */}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="flex items-center justify-center border-2 border-gray-500 rounded px-2 py-1"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

        </div>
      </div>

    </section>
  );
}
