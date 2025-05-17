import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from 'lucide-react';
import * as React from 'react';

import { Button, buttonVariants } from '@/ui/button';
import { cn } from '@/utils';

function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  );
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn('flex flex-row items-center gap-1', className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, 'size'> &
  React.ComponentProps<'a'>;

function PaginationLink({
  className,
  isActive,
  size = 'icon',
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        buttonVariants({
          variant: isActive ? 'outline' : 'ghost',
          size,
        }),
        className
      )}
      {...props}
    />
  );
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn('gap-1 px-2.5 sm:pl-2.5', className)}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="hidden sm:block">Previous</span>
    </PaginationLink>
  );
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn('gap-1 px-2.5 sm:pr-2.5', className)}
      {...props}
    >
      <span className="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </PaginationLink>
  );
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

interface PaginateResultsProps {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => any;
}
const PaginateResults = ({
  totalPages = 1,
  currentPage = 1,
  setCurrentPage,
}: PaginateResultsProps) => {
  const isFirstPage = React.useMemo(
    () => currentPage <= 1,
    [totalPages, currentPage]
  );
  const isLastPage = React.useMemo(
    () => currentPage >= totalPages,
    [totalPages, currentPage]
  );
  const [pagesList, setPagesList] = React.useState<(string | number)[]>([]);

  const nextPage = () => setCurrentPage(Math.min(currentPage + 1, totalPages));
  const prevPage = () => setCurrentPage(Math.max(currentPage - 1, 1));
  const getPageNumbers = () => {
    const maxPagesVisible = 7; // Maximum number of page buttons to show
    const sidePages = 2; // Number of pages to show on each side of current page

    let pages = [];

    // For small number of pages, show all
    if (totalPages <= maxPagesVisible) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      // Always include first page
      pages.push(1);

      // Calculate start and end of pages around current
      let startPage = Math.max(2, currentPage - sidePages);
      let endPage = Math.min(totalPages - 1, currentPage + sidePages);

      // Adjust if current page is near the beginning
      if (currentPage <= sidePages + 1) {
        endPage = maxPagesVisible - 2;
      }

      // Adjust if current page is near the end
      if (currentPage >= totalPages - sidePages) {
        startPage = totalPages - maxPagesVisible + 2;
      }

      // Add ellipsis after first page if needed
      if (startPage > 2) {
        pages.push('...');
      }

      // Add pages around current page
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      // Add ellipsis before last page if needed
      if (endPage < totalPages - 1) {
        pages.push('...');
      }

      // Always include last page
      pages.push(totalPages);
    }

    return pages;
  };
  React.useEffect(() => {
    setPagesList(getPageNumbers());
  }, [totalPages, currentPage]);
  return (
    <Pagination>
      <PaginationContent>
        {!isFirstPage ? (
          <PaginationItem onClick={prevPage}>
            <PaginationPrevious href="#" />
          </PaginationItem>
        ) : null}

        {pagesList.map((page, index) =>
          page === '...' ? (
            <PaginationItem key={index}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={index}>
              <PaginationLink
                onClick={() => setCurrentPage(page as number)}
                isActive={page === currentPage}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          )
        )}

        {!isLastPage ? (
          <PaginationItem onClick={nextPage}>
            <PaginationNext href="#" />
          </PaginationItem>
        ) : null}
      </PaginationContent>
    </Pagination>
  );
};
export {
  PaginateResults,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
