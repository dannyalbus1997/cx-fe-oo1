// import PageNotFound from "@components/page-not-found";
import { Loader } from "@root/components";
import { SplashScreen } from "@components/splash-screen";
import {
  Box,
  Paper,
  Typography
} from "@mui/material";
import { usePageHeader } from "@root/contexts/page-header-context";
import {
  CompanyComplianceStatus,
  SumsubVerificationStatus,
} from "@root/enums/sum-complance-varification-status";
import { UserRoles } from "@root/enums/user-roles.enum";
import KycKybVerification from "@root/sections/kyc-kyb-verification/kyc-kyb-verification";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Image from "next/image";

function SumsubVerificationGuard(WrappedComponent: React.ComponentType) {
  return function GuardedComponent(props: any): JSX.Element | null {
    const sumsubVerificationStatus = useSelector(
      (state: any) => state.auth?.user?.sumsubVerificationStatus,
    );
    const companyComplianceStatus = useSelector(
      (state: any) => state.auth?.user?.company?.complianceStatus,
    );
    const isSuperAdmin = useSelector(
      (state: any) => state.auth?.user?.role?.slug === UserRoles.SUPER_ADMIN,
    );
    const [loading, setLoading] = useState(true);
    const [isVerified, setIsVerified] = useState<boolean>(false);
    const { setTitle, setSubtitle } = usePageHeader();

    useEffect(() => {
      setTitle("KYC/KYB verification");
      setSubtitle("");
    }, [setTitle, setSubtitle]);

    useEffect(() => {
      if (isSuperAdmin) {
        setIsVerified(true);
      } else {
        if (
          sumsubVerificationStatus ||
          sumsubVerificationStatus === null ||
          companyComplianceStatus ||
          companyComplianceStatus === null
        ) {
          setIsVerified(
            sumsubVerificationStatus === SumsubVerificationStatus.APPROVED &&
              companyComplianceStatus === CompanyComplianceStatus.APPROVED,
          );
        }
      }
      setLoading(false);
    }, [sumsubVerificationStatus, companyComplianceStatus, isSuperAdmin]);

    if (loading) {
      return (
        <SplashScreen>
          <Loader />
        </SplashScreen>
      );
    }

    if (!isVerified) {
      return (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            bgcolor: "grey.100",
            p: 1,
            mt: 4,
          }}
        >
          <Paper
            elevation={1}
            sx={{
              borderRadius: 2,
              overflow: "hidden",
              width: "100%",
              height: "80vh",
            }}
          >
            <Box
              p={6}
              py={2}
              display="flex"
              flexDirection="column"
              gap={3}
              alignItems="center"
              textAlign="center"
              mt={8}
            >
              {/* Verification illustration */}
              <Image
                src="/kycVerification.png"
                alt="Verification Illustration"
                width={378}
                height={322}
              />

              <Typography variant="xsBold">
                Please complete your KYC/KYB verification to unlock this
                feature.
              </Typography>
              <Typography
                variant="textLg"
                color="common.black"
                sx={{ lineHeight: 1.5 }}
              >
                This verification is required to ensure secure and compliant
                transactions.
              </Typography>
              <KycKybVerification />
            </Box>
          </Paper>
        </Box>
      );
    }

    return <WrappedComponent {...props} />;
  };
}

export default SumsubVerificationGuard;
