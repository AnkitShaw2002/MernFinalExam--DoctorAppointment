"use client";

import ReactPaginate from "react-paginate";
import type { PaginationProps } from "@/features/typescript/interface/component.interface";

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
  className = "",
}: PaginationProps) {
  if (pageCount <= 1) return null;
  return (
    <div
      className={`flex items-center justify-end border-t border-border px-5 py-3 ${className}`}
    >
      <ReactPaginate
        pageCount={pageCount}
        forcePage={Math.min(Math.max(currentPage, 1), pageCount) - 1}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        pageRangeDisplayed={3}
        marginPagesDisplayed={1}
        breakLabel="…"
        previousLabel="Previous"
        nextLabel="Next"
        containerClassName="flex items-center gap-1.5"
        pageLinkClassName="flex h-9 min-w-9 items-center justify-center rounded-lg border border-border px-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
        activeClassName="page-active"
        activeLinkClassName="border-primary bg-primary text-primary-foreground hover:bg-primary"
        breakLinkClassName="flex h-9 min-w-8 items-center justify-center text-sm text-muted-foreground"
        previousLinkClassName="flex h-9 items-center rounded-lg border border-border px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
        nextLinkClassName="flex h-9 items-center rounded-lg border border-border px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
        disabledClassName="pointer-events-none opacity-40"
      />
    </div>
  );
}
