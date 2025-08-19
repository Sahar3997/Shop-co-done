"use client";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function ProductPagination({ products }) {
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9; // 3x3
  const totalPages = Math.ceil(products.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + productsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="p-6 w-full">
      <div className="grid grid-cols-2 lg:grid-cols-3 px-20 gap-8 w-full">
        {currentProducts.map((p) => {
          const fullStars = Math.floor(p.rating);
          const hasHalfStar = p.rating - fullStars >= 0.5;
          const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
          return (
            <div key={p.id}>
              <img
                src={p.img}
                alt=""
                className="h-[298px] w-[295px] rounded-md transform transition-transform duration-300 hover:cursor-pointer hover:-translate-y-3"
              />
              <h3 className="mt-4 text-black lg:font-bold lg:text-lg truncate overflow-hidden whitespace-nowrap">
                {p.name}
              </h3>

              <div className="mt-2 flex items-center text-yellow-500">
                {[...Array(fullStars)].map((_, i) => (
                  <FaStar key={`full-${i}`} className="w-4 h-4" />
                ))}
                {hasHalfStar && <FaStarHalfAlt className="w-4 h-4" />}
                {[...Array(emptyStars)].map((_, i) => (
                  <FaRegStar key={`empty-${i}`} className="w-4 h-4" />
                ))}
                <span className="ml-2 text-black font-semibold">
                  {p.rating} <span className="text-gray-500">/5</span>
                </span>
              </div>

              <div className="flex">
                <p className="mr-4 text-black font-bold">${p.price}</p>
                {p.originalPrice && (
                  <div>
                    <span className="text-sm line-through font-bold text-gray-400 mr-6">
                      ${p.originalPrice}
                    </span>
                    <span className="text-sm bg-gold text-red-600 rounded-2xl px-2">
                      -
                      {Math.round(
                        ((p.originalPrice - p.price) / p.originalPrice) * 100
                      )}
                      %
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Pagination className="mt-8 w-full">
        <PaginationContent className="w-full">
          <div className="flex justify-between w-full">
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  goToPage(currentPage - 1);
                }}
                className="text-black"
              />
            </PaginationItem>

            <div className="flex justify-center">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // نحدد متى نعرض الرقم ومتى نعرض النقاط
                if (
                  page <= 3 || // أول 3 أرقام
                  page > totalPages - 3 || // آخر 3 أرقام
                  Math.abs(page - currentPage) <= 1 // الأرقام حول الصفحة الحالية
                ) {
                  return (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        isActive={page === currentPage}
                        onClick={(e) => {
                          e.preventDefault();
                          goToPage(page);
                        }}
                        className={`w-10 h-10 flex items-center justify-center ru rounded-none ml-2 ${
                          page === currentPage
                            ? "bg-grayy text-black"
                            : "bg-white text-black/50"
                        }`}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  );
                } else if (
                  (page === 4 && currentPage > 3) ||
                  (page === totalPages - 3 && currentPage < totalPages - 2)
                ) {
                  return (
                    <span
                      key={page}
                      className="w-10 h-10 flex items-center justify-center ml-2"
                    >
                      ...
                    </span>
                  );
                }
                return null;
              })}
            </div>

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  goToPage(currentPage + 1);
                }}
                className="text-black"
              />
            </PaginationItem>
          </div>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
