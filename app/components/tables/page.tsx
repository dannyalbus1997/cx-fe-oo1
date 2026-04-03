"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { CustomTable } from "@root/components";

// Dummy data
const dummyData = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "User",
    status: "Active",
    createdAt: "2024-01-20",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "Editor",
    status: "Inactive",
    createdAt: "2024-02-01",
  },
  {
    id: 4,
    name: "Alice Williams",
    email: "alice.williams@example.com",
    role: "User",
    status: "Active",
    createdAt: "2024-02-10",
  },
  {
    id: 5,
    name: "Charlie Brown",
    email: "charlie.brown@example.com",
    role: "Admin",
    status: "Active",
    createdAt: "2024-02-15",
  },
  {
    id: 6,
    name: "Diana Prince",
    email: "diana.prince@example.com",
    role: "Editor",
    status: "Active",
    createdAt: "2024-02-20",
  },
  {
    id: 7,
    name: "Edward Norton",
    email: "edward.norton@example.com",
    role: "User",
    status: "Inactive",
    createdAt: "2024-03-01",
  },
  {
    id: 8,
    name: "Fiona Apple",
    email: "fiona.apple@example.com",
    role: "User",
    status: "Active",
    createdAt: "2024-03-05",
  },
];

export default function TablesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  // Define columns
  const columns = [
    {
      id: "name",
      accessorFn: (row: any) => row.name,
      header: "Name",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "email",
      accessorFn: (row: any) => row.email,
      header: "Email",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "role",
      accessorFn: (row: any) => row.role,
      header: "Role",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "status",
      accessorFn: (row: any) => row.status,
      header: "Status",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "createdAt",
      accessorFn: (row: any) => row.createdAt,
      header: "Created At",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
  ];

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSortByChange = () => {
  };

  const handleRowClick = () => {
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        Tables
      </Typography>
      <CustomTable
        columns={columns}
        data={dummyData}
        isLoading={false}
        isError={false}
        isSuccess={true}
        isFetching={false}
        isPagination={true}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onSortByChange={handleSortByChange}
        onRowClick={handleRowClick}
        showSerialNo={true}
        serialNoTitle="Sr"
      />
    </Box>
  );
}
