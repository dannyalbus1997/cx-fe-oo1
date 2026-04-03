"use client";

import React from "react";

import {
  Avatar,
  Box,
  Button,
  IconButton,
  Popover,
  Stack,
  Typography,
} from "@mui/material";

import { BackIcon, CustomTooltip, IsFetching } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import { CryptoExchange, CurrencyExchange, StatementIcon } from "@root/images";
import { paths } from "@root/path";
import { useLogoutMutation } from "@root/services/auth-api";
import { useSelector } from "@root/store";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
// react-hot-toast
import toast from "react-hot-toast";
// framer-motion
import { motion } from "framer-motion";
// enums
import { UserRoles } from "@root/enums/user-roles.enum";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
// config
import { config } from "@root/config";
// Icons
import { appLogoWhite } from "@root/assets";
import AccountsIcon from "@root/assets/dashboard-icons-super-admin/accounts-icon";
import BeneficiaryI from "@root/assets/dashboard-icons-super-admin/beneficiary-icon";
import DashboardIconsSuperAdmin from "@root/assets/dashboard-icons-super-admin/dashboard-icons";
import OnboardingIcon from "@root/assets/dashboard-icons-super-admin/onboarding-icon";
import MassPayoutIcon from "@root/assets/dashboard-icons-super-admin/mass-payout-icon";
import TransactionIcon from "@root/assets/dashboard-icons-super-admin/transction-icon";
import TransferAndPaymentsIcon from "@root/assets/dashboard-icons-super-admin/transfer-and-payments-icon";
// import AccountAndWalletRequestIcon from "@root/assets/dashboard-icons-super-admin/account-and-wallet-request-icon";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsIcon from "@mui/icons-material/Settings";
import invoiceLayoutLogo from "@root/assets/dashboard-icons-super-admin/invoice-layout-logo.png";
import {
  CompanyComplianceStatus,
  SumsubVerificationStatus,
} from "@root/enums/sum-complance-varification-status";
import ClientDeskIcon from "@root/assets/dashboard-icons-super-admin/client-desk-icon";
import { useRouter } from "next/navigation";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  const { title, subtitle, showBackButton, backButtonPath } = usePageHeader();
  const { user } = useSelector((state: any) => state.auth);
  const userName = user?.firstName ? user?.firstName + " " + user?.lastName : "";
  const userRole = user?.role?.slug ? user?.role?.slug : "";
const router = useRouter();
  // Verification status checks
  const sumsubVerificationStatus = useSelector(
    (state: any) => state.auth?.user?.sumsubVerificationStatus,
  );
  const companyComplianceStatus = useSelector(
    (state: any) => state.auth?.user?.company?.complianceStatus,
  );
  const isSuperAdmin = useSelector(
    (state: any) => state.auth?.user?.role?.slug === UserRoles.SUPER_ADMIN,
  );

  // Check if user is verified
  const isVerified = React.useMemo(() => {
    if (isSuperAdmin) {
      return true;
    }
    if (
      sumsubVerificationStatus ||
      sumsubVerificationStatus === null ||
      companyComplianceStatus ||
      companyComplianceStatus === null
    ) {
      return (
        sumsubVerificationStatus === SumsubVerificationStatus.APPROVED &&
        companyComplianceStatus === CompanyComplianceStatus.APPROVED
      );
    }
    return false;
  }, [sumsubVerificationStatus, companyComplianceStatus, isSuperAdmin]);

  const AdminSidebarIcons = [
    {
      icon: <DashboardIconsSuperAdmin />,
      label: "Dashboard",
      path: paths.dashboard,
    },
    {
      icon: <OnboardingIcon />,
      label: "Onboarding",
      path: paths.onboarding.base,
    },
    {
      icon: (
        <Image
          src={invoiceLayoutLogo}
          alt="Invoices"
          width={20}
          height={20}
          style={{ filter: "brightness(0) invert(1)" }}
        />
      ),
      label: "Invoices",
      path: paths.invoices.base,
    },
    { icon: <AccountsIcon />, label: "Accounts", path: paths.accounts },
    {
      icon: <TransactionIcon />,
      label: "Transactions",
      path: paths.transactions.base,
    },
      // {
      //   icon: <AccountAndWalletRequestIcon />,
      //   label: "Account and Wallet Requests",
      //   path: paths.accountAndWalletRequests.base,
      // },
      {
        icon: <ClientDeskIcon />,
        label: "Client Desk",
        path: paths.clientDesk.base,
      }
    // {
    //   icon: (
    //     <Image
    //       src={StatementIcon}
    //       alt="Statements"
    //       width={20}
    //       height={20}
    //       style={{ filter: "brightness(0) invert(1)" }}
    //     />
    //   ),
    //   label: "Statements",
    //   path: paths.statements.base,
    // },
    // {
    //   icon: (
    //     <Image
    //       src={CurrencyExchange}
    //       alt="Currency Exchange"
    //       width={20}
    //       height={20}
    //     />
    //   ),
    //   label: "Currency Exchange",
    //   path: paths.currencyExchange,
    // },
    // {
    //   icon: (
    //     <Image
    //       src={CryptoExchange}
    //       alt="Crypto Exchange"
    //       width={20}
    //       height={20}
    //     />
    //   ),
    //   label: "Crypto Exchange",
    //   path: paths.cryptoExchange,
    // },
    // {
    //   icon: <MassPayoutIcon />,
    //   label: "Mass Payout",
    //   path: paths.massPayout.base,
    // },
    // {
    //   icon: <BeneficiaryI />,
    //   label: "Beneficiary",
    //   path: paths.beneficiary.base,
    // },
    // {
    //   icon: <TransferAndPaymentsIcon />,
    //   label: "Transfer and Payments",
    //   path: paths.transferAndPayments,
    // },
  ];

  const CompanySidebarIcons = [
    {
      icon: <DashboardIconsSuperAdmin />,
      label: "Dashboard",
      path: paths.dashboard,
    },
    // {
    //   icon: <OnboardingIcon />,
    //   label: "Onboarding",
    //   path: paths.onboarding.base,
    // },
    { icon: <AccountsIcon />, label: "Accounts", path: paths.accounts },
    {
      icon: <TransferAndPaymentsIcon />,
      label: "Transfer and Payments",
      path: paths.transferAndPayments,
    },
    {
      icon: (
        <Image
          src={StatementIcon}
          alt="Statements"
          width={20}
          height={20}
          style={{ filter: "brightness(0) invert(1)" }}
        />
      ),
      label: "Statements",
      path: paths.statements.base,
    },
    {
      icon: (
        <Image
          src={CurrencyExchange}
          alt="Currency Exchange"
          width={20}
          height={20}
        />
      ),
      label: "Currency Exchange",
      path: paths.currencyExchange,
    },
    {
      icon: (
        <Image
          src={CryptoExchange}
          alt="Crypto Exchange"
          width={20}
          height={20}
        />
      ),
      label: "Crypto Exchange",
      path: paths.cryptoExchange,
    },
    {
      icon: <MassPayoutIcon />,
      label: "Mass Payout",
      path: paths.massPayout.base,
    },
    {
      icon: <BeneficiaryI />,
      label: "Beneficiary",
      path: paths.beneficiary.base,
    },
    {
      icon: (
        <Image
          src={StatementIcon}
          alt="Client Desk"
          width={20}
          height={20}
          style={{ filter: "brightness(0) invert(1)" }}
        />
      ),
      label: "Client Desk",
      path: paths.clientDesk.base,
    },
  ];

  const SidebarIcons =
    userRole === UserRoles.SUPER_ADMIN
      ? AdminSidebarIcons
      : CompanySidebarIcons;

  const pathname = usePathname();
  const isActive = (path: string): boolean => {
    // Special case for root path - only match exactly
    if (path === "/") {
      return pathname === path;
    }
    // For other paths, match exact or sub-paths
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const SIDEBAR_WIDTH = 64;
  const [profileMenuAnchor, setProfileMenuAnchor] =
    React.useState<null | HTMLElement>(null);
  const profileMenuOpen = Boolean(profileMenuAnchor);

  const [logoutMutation, { isLoading }] = useLogoutMutation();

  const handleProfileClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleLogout = async () => {
    try {
      // Call the logout API
      const response = await logoutMutation({}).unwrap();
      toast.success(response.data.message ?? "Logout is Successful");
      router.push(paths.auth.base);
    } catch (error: any) {
      console.log(error);
      toast.error(error?.data?.message ?? "something went wrongg");
    }
  };
  const generateFeUrl = (pathUrl?: string | undefined) => {
    if (!pathUrl) return undefined;
    return `${config.BASE_FE_URL}/${pathUrl}`;
  };
  if (isLoading) {
    return <IsFetching isFetching />;
  }

  const pxLayoutElements = 2;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        bgcolor: "background.default",
      }}
    >
      {/* Left Sidebar */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: SIDEBAR_WIDTH,
          height: "100vh",
          bgcolor: "grayscale.900",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 2,
          zIndex: 1100,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <Stack spacing={5} alignItems="center">
          <Image src={appLogoWhite} alt="app logo" width={32} height={32} />
          <Stack spacing={2} alignItems="center">
            {isVerified && SidebarIcons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
              >
                <Link href={item.path}>
                  <CustomTooltip
                    title={item.label}
                    key={index}
                    placement="right"
                    tooltipBgColor="grayscale.300"
                    tooltipTextColor="grayscale.600"
                    isCapital={true}
                  >
                    <IconButton
                      key={index}
                      sx={{
                        width: 48,
                        height: 48,
                        color: "common.white",
                        background: isActive(item.path)
                          ? "linear-gradient(177deg, rgba(53, 55, 57, 1) 56%, rgba(49, 46, 129, 1) 83%)"
                          : "transparent",
                        transition: "background 0.2s ease",
                        "&:hover": {
                          background:
                            "linear-gradient(177deg, rgba(53, 55, 57, 1) 56%, rgba(49, 46, 129, 1) 83%)",
                        },
                      }}
                      title={item.label}
                    >
                      {item.icon}
                    </IconButton>
                  </CustomTooltip>
                </Link>
              </motion.div>
            ))}
          </Stack>
        </Stack>

        <Box sx={{ flex: 1 }} />
        <Stack spacing={2} alignItems="center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.1 * (SidebarIcons.length + 1),
              ease: "easeOut",
            }}
          >
            <Link href={paths.settings.base}>
              <CustomTooltip
                title="Settings"
                placement="right"
                tooltipBgColor="grayscale.300"
                tooltipTextColor="grayscale.600"
                isCapital={true}
              >
                <IconButton
                  sx={{
                    width: 48,
                    height: 48,
                    color: "common.white",
                    background: isActive(paths.settings.base)
                      ? "linear-gradient(177deg, rgba(53, 55, 57, 1) 56%, rgba(49, 46, 129, 1) 83%)"
                      : "transparent",
                    transition: "background 0.2s ease",
                    "&:hover": {
                      background:
                        "linear-gradient(177deg, rgba(53, 55, 57, 1) 56%, rgba(49, 46, 129, 1) 83%)",
                    },
                  }}
                  title="Settings"
                >
                  <SettingsIcon />
                </IconButton>
              </CustomTooltip>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.1 * (SidebarIcons.length + 2),
              ease: "easeOut",
            }}
          >
            <Link
              href={{
                pathname: paths.settings.base,
                query: {
                  activeTab: SettingTabEnum.PROFILE,
                },
              }}
            >
              <CustomTooltip
                title="Profile"
                placement="right"
                tooltipBgColor="grayscale.300"
                tooltipTextColor="grayscale.600"
                isCapital={true}
              >
                <IconButton
                  sx={{
                    width: 48,
                    height: 48,
                    color: "common.white",
                    background: isActive(paths.profile)
                      ? "linear-gradient(177deg, rgba(53, 55, 57, 1) 56%, rgba(49, 46, 129, 1) 83%)"
                      : "transparent",
                    transition: "background 0.2s ease",
                    "&:hover": {
                      background:
                        "linear-gradient(177deg, rgba(53, 55, 57, 1) 56%, rgba(49, 46, 129, 1) 83%)",
                    },
                  }}
                  title="Profile"
                >
                  <Avatar
                    variant="circular"
                    src={generateFeUrl(user?.profileImageUrl)}
                    alt={userName ?? "-"}
                    sx={{
                      width: "44px",
                      height: "44px",
                      backgroundColor: "grayscale.500",
                    }}
                  >
                    <Typography variant="textMdMedium" color="common.white">
                      {user?.firstName?.charAt(0) + user?.lastName?.charAt(0)}
                    </Typography>
                  </Avatar>
                </IconButton>
              </CustomTooltip>
            </Link>
          </motion.div>
        </Stack>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
          marginLeft: `${SIDEBAR_WIDTH}px`,
          minHeight: "100vh",
          bgcolor: "common.white",
          display: "flex",
          flexDirection: "column",
          overflowX: "hidden",
        }}
      >
        {/* Top Header Bar */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          sx={{
            position: "fixed",
            top: 0,
            left: SIDEBAR_WIDTH,
            right: 0,
            bgcolor: "common.white",
            boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
            flexShrink: 0,
            zIndex: 1200,
            minWidth: 0,
            overflowX: "hidden",
          }}
        >
          <Stack
            direction="row"
            width="100%"
            justifyContent="space-between"
            spacing={1}
            alignItems="center"
            sx={{ minWidth: 0, height: "100%" }}
          >
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              px={pxLayoutElements}
              py={1}
              sx={{ minWidth: 0, flex: 1, maxWidth: "calc(100% - 300px)" }}
            >
              {showBackButton && backButtonPath && (
                <Link href={backButtonPath}>
                  <IconButton
                    sx={{
                      color: "grayscale.600",
                      "&:hover": {
                        bgcolor: "grayscale.100",
                      },
                      width: 40,
                      height: 40,
                    }}
                  >
                    <BackIcon />
                  </IconButton>
                </Link>
              )}
              <Stack spacing={0.5} sx={{ width: "100%", minWidth: 0 }}>
                <Typography
                  variant="textLgBold"
                  color="grayscale.800"
                  noWrap
                  sx={{ overflow: "hidden", textOverflow: "ellipsis" }}
                >
                  {title || "Dashboard"}
                </Typography>
                <Typography
                  variant="textMdMedium"
                  color="grayscale.500"
                  fontWeight={400}
                  noWrap
                  sx={{ overflow: "hidden", textOverflow: "ellipsis" }}
                >
                  {subtitle || ""}
                </Typography>
              </Stack>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"

              py={1}
              sx={{ flexShrink: 0 }}
            >
              <IconButton
                sx={{
                  color: "grayscale.500",
                  "&:hover": {
                    bgcolor: "grayscale.100",
                  },
                }}
              >
                <NotificationsOutlinedIcon />
              </IconButton>

              <Button
                variant="text"
                disableRipple
                disableElevation
                disableTouchRipple
                onClick={handleProfileClick}
                sx={{
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "transparent",
                  },
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar
                    variant="circular"
                    alt="User Avatar"
                    src={generateFeUrl(user?.profileImageUrl)}
                    sx={{
                      width: 44,
                      height: 44,
                      backgroundColor: "grayscale.500",
                    }}
                  >
                    <Typography variant="textMdMedium" color="common.white">
                      {user?.firstName?.charAt(0) + user?.lastName?.charAt(0)}
                    </Typography>
                  </Avatar>
                  <Stack
                    direction="column"
                    spacing={0.25}
                    alignItems="flex-start"
                    sx={{ display: { xs: "none", md: "flex" } }}
                  >
                    <Typography
                      variant="textMdMedium"
                      color="grayscale.800"
                      noWrap
                    >
                      { userName ?? "-"}
                    </Typography>
                    <Typography variant="textXs" color="grayscale.500" noWrap>
                      {user?.role?.name ?? "-"}
                    </Typography>
                  </Stack>
                  <KeyboardArrowDownOutlinedIcon
                    sx={{
                      color: "grayscale.500",
                      display: { xs: "none", md: "block" },
                    }}
                  />
                </Stack>
              </Button>
              <Popover
                open={profileMenuOpen}
                anchorEl={profileMenuAnchor}
                onClose={handleProfileClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                PaperProps={{
                  sx: {
                    mt: 1,
                    width: 200,
                    borderRadius: 1,
                    boxShadow:
                      "0px 12px 30px rgba(15, 23, 42, 0.18), 0px 0px 0px 1px rgba(15, 23, 42, 0.06)",
                    py: 1,
                  },
                }}
              >
                <Button
                  variant="text"
                  disableTouchRipple
                  onClick={handleLogout}
                  fullWidth
                  startIcon={
                    <LogoutIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                  }
                >
                  Logout
                </Button>
              </Popover>
            </Stack>
          </Stack>
        </Box>
        {/* Page Content */}
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          sx={{
            flex: 1,
            minWidth: 0,
            mt: 8, // 80px header height
            bgcolor: "background.default",
            width: "100%",
            overflowX: "hidden",
            px: pxLayoutElements,
            pb: 1.5,
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardLayout;
