"use client";

import {
  BoxLayout,
  Button,
  CommonCard,
  CustomTypography,
  PlusIcon,
} from "@root/components";
import { useGetCompanyAccountsQuery } from "@root/services/app/openpayd/openpayd-api";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CreateAccount from "./create-account";

function AccountDetailsTab() {
  const [showCreateAccount, setShowCreateAccount] = useState(false);
  const [hasAccounts, setHasAccounts] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const searchParams = useSearchParams();
  const companyId =
    searchParams.get("clientId") ?? searchParams.get("companyId") ?? "";

  const { data: accountsData, isLoading: isAccountsLoading } =
    useGetCompanyAccountsQuery({ companyId }, { skip: !companyId });

  const openPaydAccounts = accountsData?.data?.openPayd ?? [];
  const clearJunctionAccounts = accountsData?.data?.clearJunction ?? [];
  const fiatRepublicAccounts = accountsData?.data?.fiatRepublic ?? [];
  const hasAnyAccounts =
    openPaydAccounts.length > 0 ||
    clearJunctionAccounts.length > 0 ||
    fiatRepublicAccounts.length > 0;

  useEffect(() => {
    if (hasAnyAccounts) {
      setHasAccounts(true);
      setShowCreateAccount(true);
      setShowForm(false);
    }
  }, [hasAnyAccounts]);

  const handleCreateAccount = () => {
    setShowCreateAccount(true);
    setShowForm(true);
  };

  const handleAccountCreated = () => {
    setHasAccounts(true);
    setShowCreateAccount(true);
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
    if (hasAnyAccounts) {
      setHasAccounts(true);
      setShowCreateAccount(true);
    } else {
      setHasAccounts(false);
      setShowCreateAccount(false);
    }
  };

  const handleShowForm = () => {};

  if (isAccountsLoading && !showCreateAccount && !hasAccounts) {
    return (
      <BoxLayout
        customStyles={{
          position: "relative",
          minHeight: "60vh",
          p: 0,
          bgcolor: "background.default",
        }}
      >
        <CustomTypography
          variant="textMd"
          customStyles={{
            color: "grayscale.600",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          Loading accounts...
        </CustomTypography>
      </BoxLayout>
    );
  }

  if (showCreateAccount || hasAccounts) {
    return (
      <CreateAccount
        onAccountCreated={handleAccountCreated}
        onCancel={handleCancel}
        onShowForm={handleShowForm}
        showForm={showForm}
        openPaydAccounts={openPaydAccounts}
        clearJunctionAccounts={clearJunctionAccounts}
        fiatRepublicAccounts={fiatRepublicAccounts}
      />
    );
  }

  return (
    <BoxLayout
      customStyles={{
        position: "relative",
        minHeight: "60vh",
        p: 0,
        bgcolor: "background.default",
      }}
    >
      <BoxLayout
        customStyles={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          minHeight: "60vh",
        }}
      >
        <CommonCard
          raised={true}
          customStyles={{
            maxWidth: "2000px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 15,
            px: 1,
            boxShadow: 7,
            borderRadius: "25px",
            position: "relative",
          }}
        >
          <BoxLayout
            customStyles={{
              position: "absolute",
              top: "16px",
              left: "16px",
              right: "16px",
              bottom: "16px",
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "14px",
              pointerEvents: "none",
            }}
          />
          <BoxLayout
            customStyles={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.95,
              textAlign: "center",
              position: "relative",
              zIndex: 1,
            }}
          >
            <PlusIcon width="40px" height="40px" iconColor="grayscale.900" />

            <CustomTypography
              variant="xlBold"
              customStyles={{
                color: "grayscale.900",
              }}
            >
              Create New Account
            </CustomTypography>

            <CustomTypography
              variant="textMd"
              customStyles={{
                color: "grayscale.500",
                maxWidth: "400px",
              }}
            >
              Create an account for system operations.
            </CustomTypography>

            <Button
              variant="contained"
              size="large"
              capitalize
              onClick={handleCreateAccount}
              sx={{
                px: 2,
                py: 1,
                borderRadius: "8px",
                bgcolor: "grayscale.900",
                color: "common.white",
                "&:hover": {
                  bgcolor: "grayscale.800",
                },
              }}
            >
              Create Account
            </Button>
          </BoxLayout>
        </CommonCard>
      </BoxLayout>
    </BoxLayout>
  );
}

export default AccountDetailsTab;
