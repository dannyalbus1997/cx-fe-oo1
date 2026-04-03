"use client";

import { useState } from "react";

const useInvoices = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    console.log("Page changed to:", page);
  };

  const handleSortByChange = (sortData: any) => {
    console.log("Sort changed:", sortData);
  };

  const handleRowClick = (rowData: any) => {
    console.log("Row clicked:", rowData);
  };

  return {
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
  };
};

export default useInvoices;
