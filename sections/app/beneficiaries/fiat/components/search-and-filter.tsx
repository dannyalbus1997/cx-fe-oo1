"use client";

import { Box } from "@mui/material";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Button as CustomButton,
  CommonSearch,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { paths } from "@root/path";

interface SearchAndFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onFilterClick: () => void;
}

const SearchAndFilter = ({
  
  onSearchChange,
  onFilterClick,
}: SearchAndFilterProps) => {
  const router = useRouter();

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", sm: "center" },
        mt: { xs: 2, sm: 3 },
        gap: { xs: 2, sm: 2 },
        flexWrap: "wrap",
      }}
    >
      <Box
        sx={{
          flex: { xs: "1 1 100%", sm: "1 1 300px", md: "1" },
          width: { xs: "100%", sm: "auto" },
          maxWidth: { xs: "100%", sm: "400px" },
          backgroundColor: "common.white",
        }}
      >
        <CommonSearch
          label="Search by name, currency, IBAN..."
          placeholder="Search by name, currency, IBAN..."
          startAdornment
          endAdornment={false}
          width="100%"
          setSearchBy={onSearchChange}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          gap: { xs: 1.5, sm: 1.4 },
          width: { xs: "100%", sm: "auto" },
          flexShrink: 0,
        }}
      >
        <FilterButton
          variant="commonWhite"
          startIcon={<FilterButtonIcon />}
          onClick={onFilterClick}
          fullWidth={false}
          sx={{ width: { xs: "100%", sm: "auto" }, minWidth: "100px" }}
        />
        <CustomButton
          variant="contained"
          color="primary"
          fullWidth={false}
          sx={{ width: { xs: "100%", sm: "auto" }, whiteSpace: "nowrap" }}
          onClick={() => router.push(paths.beneficiary.add)}
        >
          Add Beneficiary
        </CustomButton>
      </Box>
    </Box>
  );
};

export default SearchAndFilter;

