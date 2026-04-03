"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import {
  Button,
  BoxLayout,
  CommonCard,
  StackLayout,
  FilterButton,
  CommonSearch,
  HorizontalTabs,
  FilterButtonIcon,
  CustomTypography,
} from "@root/components";
import { ScheduledPaymentsTable } from "./Tabs/scheduled-payments-table";
import { MassPayoutFilter } from "./mass-payout-filter";
import MassPayoutCard from "./mass-payout-cards/mass-payout-cards";
import useMassPayout from "./use-mass-payout";

const MASS_PAYOUT_TABS_ARRAY = [
  { name: "All" },
  { name: "Scheduled" },
  { name: "Instant" },
];

const MassPayout = () => {
  const {
    activeTabIndex,
    setActiveTabIndex,
    isFilterDrawerOpen,
    handleStartNewPayout,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    setSearch,
    filterValues,
    applyFilters,
    resetFilters,
    listParams,
    page,
    setPage,
  } = useMassPayout();

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearch(value);
      setPage(1);
    },
    [setSearch, setPage],
  );

  return (
    <>
      <BoxLayout customStyles={{ py: 3, pb: 0 }}>
        <StackLayout
          direction={{ md: "row" }}
          justifyContent="space-between"
          alignItems={{ md: "center" }}
          customStyles={{ mb: 2 }}
        >
          <StackLayout>
            <CustomTypography
              variant="xsBold"
              color="primary.light"
              customStyles={{ mb: 0.5 }}
            >
              Create New Mass Payout
            </CustomTypography>
            <CustomTypography
              variant="textSm"
              color="grayscale.500"
              customStyles={{ mb: 3 }}
            >
              Start a new batch payment with manual entry or file upload.
            </CustomTypography>
          </StackLayout>
          <Button
            variant="contained"
            size="small"
            onClick={handleStartNewPayout}
          >
            Start New Payout
          </Button>
        </StackLayout>

        <BoxLayout>
          <MassPayoutCard />
        </BoxLayout>
      </BoxLayout>

      <BoxLayout
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        customStyles={{ py: 3, pt: 1 }}
      >
        <CommonCard>
          <BoxLayout>
            <CustomTypography
              variant="textLgBold"
              color="grayscale.800"
              customStyles={{ mb: 2 }}
            >
              Scheduled Payments
            </CustomTypography>
            <BoxLayout
              customStyles={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <BoxLayout>
                <CommonSearch
                  label="Search..."
                  startAdornment
                  setSearchBy={handleSearchChange}
                />
              </BoxLayout>
              <FilterButton
                variant="commonWhite"
                startIcon={<FilterButtonIcon />}
                onClick={handleOpenFilterDrawer}
              />
            </BoxLayout>
          </BoxLayout>

          <HorizontalTabs
            tabsArray={MASS_PAYOUT_TABS_ARRAY}
            index={activeTabIndex}
            onChange={(index) => {
              setActiveTabIndex(index);
              setPage(1);
            }}
          >
            <ScheduledPaymentsTable
              filterType="all"
              listParams={listParams}
              page={page}
              onPageChange={setPage}
              skipQuery={activeTabIndex !== 0}
            />
            <ScheduledPaymentsTable
              filterType="scheduled"
              listParams={listParams}
              page={page}
              onPageChange={setPage}
              skipQuery={activeTabIndex !== 1}
            />
            <ScheduledPaymentsTable
              filterType="instant"
              listParams={listParams}
              page={page}
              onPageChange={setPage}
              skipQuery={activeTabIndex !== 2}
            />
          </HorizontalTabs>
        </CommonCard>
      </BoxLayout>

      {isFilterDrawerOpen && (
        <MassPayoutFilter
          isDrawerOpen={isFilterDrawerOpen}
          onClose={handleCloseFilterDrawer}
          onApply={applyFilters}
          onReset={resetFilters}
          initialValues={filterValues}
        />
      )}
    </>
  );
};

export default MassPayout;
