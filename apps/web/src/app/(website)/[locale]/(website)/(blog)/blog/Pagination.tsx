'use client';

import React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Text } from '@repo/ui/text';
import { Button } from '@repo/ui/button';
import { RenderIfCondition } from '@repo/ui/render-if-condition';

function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}#posts`;
  };

  return (
    <div className="flex gap-10 container justify-center pt-10">
      <RenderIfCondition condition={currentPage > 1}>
        <Button asChild iconPosition="left" style="icon">
          <Link href={createPageURL(currentPage - 1)} />
        </Button>
      </RenderIfCondition>
      <div className="flex gap-10">
        {pageNumbers.map((pageNumber) => {
          const isCurrentPage = currentPage === pageNumber;
          return (
            <Text
              asChild
              color={isCurrentPage ? 'rock' : 'sand'}
              key={pageNumber}
              style="bodySmall"
            >
              <Link href={createPageURL(pageNumber)}>{pageNumber}</Link>
            </Text>
          );
        })}
      </div>
      <RenderIfCondition condition={currentPage < totalPages}>
        <Button asChild style="icon">
          <Link href={createPageURL(currentPage + 1)} />
        </Button>
      </RenderIfCondition>
    </div>
  );
}

export default Pagination;
