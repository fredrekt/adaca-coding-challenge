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
        <span className="text-sm text-gray-700">
          Page {safePage} of {totalPages}
        </span>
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
