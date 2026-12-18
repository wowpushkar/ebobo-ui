import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@ebobo/ui";

export default function Example() {
  const [page, setPage] = useState(2);
  const pages = [1, 2, 3];
  function link(target: number) {
    const disabled = !pages.includes(target);
    return {
      href: "#page-" + target,
      "aria-disabled": disabled,
      tabIndex: disabled ? -1 : 0,
      className: disabled ? "pointer-events-none opacity-50" : undefined,
      onClick: (event: React.MouseEvent) => {
        event.preventDefault();
        if (!disabled) setPage(target);
      },
    };
  }
  return (
    <Pagination aria-label="Страницы">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious {...link(page - 1)} text="Назад" aria-label="Назад" />
        </PaginationItem>
        {pages.map((number) => (
          <PaginationItem key={number}>
            <PaginationLink {...link(number)} isActive={page === number}>
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext {...link(page + 1)} text="Вперёд" aria-label="Вперёд" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
