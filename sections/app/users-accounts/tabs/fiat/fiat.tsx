"use client";
import { useState, useEffect } from "react";
import useFiat from "./use-fiat";
import { FiatCards } from "./cards";
import { AccountDetails } from "./account-details";
import { motion, type Variants } from "framer-motion";
import { TransactionLimits } from "./transaction-limits";
import AccountTable from "./account-table/account-table";
import RequestAccountModal from "./cards/request-account-modal/request-account-modal";
import { Button, CommonSearch, StackLayout, ContainerGridLayout, ItemGridLayout } from "@root/components";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const Fiat = () => {
  const [isMounted, setIsMounted] = useState(false);
  const {
    handleSearch,
    accountsData,
    selectedCard,
    selectedCardId,
    handleCardClick,
    isAccountsLoading,
    handleMyRequestsClick,
    handleRequestAccountClick,
    isRequestAccountModalOpen,
    setIsRequestAccountModalOpen,
  } = useFiat();

  const hasAccounts = Boolean(accountsData?.length);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <motion.div
      variants={containerVariants}
      initial={isMounted ? "hidden" : "visible"}
      animate="visible"
      suppressHydrationWarning
    >
      <motion.div variants={itemVariants} suppressHydrationWarning>
        <StackLayout direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
          <CommonSearch placeholder="Search..." backgroundColor="white" setSearchBy={handleSearch} />
          <Button variant="outlined" size="medium" onClick={handleMyRequestsClick}>My Requests</Button>
        </StackLayout>
      </motion.div>
      <motion.div variants={itemVariants} suppressHydrationWarning>
        <FiatCards
          isLoading={isAccountsLoading}
          accountsData={accountsData}
          selectedCardId={selectedCardId}
          onCardClick={handleCardClick}
          onRequestAccountClick={handleRequestAccountClick}
        />
      </motion.div>
      <motion.div variants={itemVariants} suppressHydrationWarning>
        <ContainerGridLayout spacing={2} customStyles={{ mt: 2 }}>
          {hasAccounts && (
            <>
              <ItemGridLayout xs={12} sm={12} md={6}>
                <AccountDetails selectedCardId={selectedCardId} />
              </ItemGridLayout>
              <ItemGridLayout xs={12} sm={12} md={6}>
                <TransactionLimits
                  selectedCardId={selectedCardId}
                  selectedCard={selectedCard}
                  isLoading={isAccountsLoading} />
              </ItemGridLayout>
            </>
          )}
          {/* Transaction history table: always visible, not conditional on accounts */}
          <ItemGridLayout xs={12}>
            <AccountTable selectedCard={selectedCard} />
          </ItemGridLayout>         
        </ContainerGridLayout>
      </motion.div>
      {isRequestAccountModalOpen && <RequestAccountModal
        open={isRequestAccountModalOpen}
        onClose={() => {
          setIsRequestAccountModalOpen(false);
        }}
      />}
    </motion.div>
  );
};

export default Fiat;
