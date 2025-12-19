import { useState, useMemo } from "react";

export const usePagination = (data, itemsPerPage = 5) => {

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, currentPage, itemsPerPage]);

  const next = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const jump = (page) =>
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  
  return { currentData, currentPage, totalPages, next, prev, jump };
};
