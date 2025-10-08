import React from "react";
import Button from "./Button";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  page,
  pageSize,
  total,
  onPageChange,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);

  const startIndex = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIndex = Math.min(total, safePage * pageSize);

  const canPrev = safePage > 1;
  const canNext = safePage < totalPages;

  // Generate page numbers to display with ellipsis
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      return Array.from({ length: totalPages }, (_, i) => ({
        type: "page" as const,
        value: i + 1,
      }));
    }

    if (safePage <= 4) {
      // Show pages 1-5 with ellipsis if needed
      const pages: Array<{
        type: "page" | "ellipsis";
        value: number | string;
      }> = [1, 2, 3, 4, 5].map((page) => ({ type: "page", value: page }));
      if (totalPages > 6) {
        pages.push({ type: "ellipsis", value: "..." });
        pages.push({ type: "page", value: totalPages });
      }
      return pages;
    }

    if (safePage >= totalPages - 3) {
      // Show last 5 pages with ellipsis if needed
      const pages: Array<{
        type: "page" | "ellipsis";
        value: number | string;
      }> = [];
      if (totalPages > 6) {
        pages.push({ type: "page", value: 1 });
        pages.push({ type: "ellipsis", value: "..." });
      }
      for (let i = totalPages - 4; i <= totalPages; i++) {
        pages.push({ type: "page", value: i });
      }
      return pages;
    }

    // Show range around current page with ellipsis
    const pages: Array<{ type: "page" | "ellipsis"; value: number | string }> =
      [];
    pages.push({ type: "page", value: 1 });
    pages.push({ type: "ellipsis", value: "..." });

    for (let i = safePage - 1; i <= safePage + 1; i++) {
      pages.push({ type: "page", value: i });
    }

    pages.push({ type: "ellipsis", value: "..." });
    pages.push({ type: "page", value: totalPages });

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="mt-4 flex items-center justify-between">
      <div className="text-sm text-gray-600">
        {total === 0
          ? "No results"
          : `Showing ${startIndex}–${endIndex} of ${total}`}
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          disabled={!canPrev}
          onClick={() => canPrev && onPageChange(safePage - 1)}
        >
          Previous
        </Button>

        {/* Page numbers */}
        <div className="flex items-center gap-1">
          {pageNumbers.map((item, index) =>
            item.type === "ellipsis" ? (
              <span
                key={`ellipsis-${index}`}
                className="px-2 py-1 text-gray-500 text-sm"
              >
                {item.value}
              </span>
            ) : (
              <Button
                key={item.value}
                variant={item.value === safePage ? "primary" : "ghost"}
                onClick={() => onPageChange(item.value as number)}
                className="min-w-[40px] text-sm"
              >
                {item.value}
              </Button>
            )
          )}
        </div>

        <Button
          variant="ghost"
          disabled={!canNext}
          onClick={() => canNext && onPageChange(safePage + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
