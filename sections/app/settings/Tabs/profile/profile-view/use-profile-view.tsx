import { useMemo } from "react";
import {
  CidIcon,
  FullNameIcon,
  SettingEmailIcon,
  SettingPhoneIcon,
  SettingCompanyIcon,
  SettingAddressIcon,
  SettingTrueCircleIcon,
  SettingTrueStarCircleIcon,
} from "@root/components/icons";
import type { ProfileData } from "../profile-data";
import { verificationConfig, getComplianceChipStatus } from "../profile-data";

export function useProfileView(data: ProfileData) {
  const profileFields = useMemo(() => {
    return [
      {
        label: "CID",
        value: data.cid || "---",
        icon: <CidIcon iconColor="primary.800" width="20px" height="20px" />,
      },
      {
        label: "Full Name",
        value: data.fullName || "---",
        icon: (
          <FullNameIcon iconColor="primary.800" width="20px" height="20px" />
        ),
      },
      {
        label: "Email",
        value: data.email || "---",
        icon: (
          <SettingEmailIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Phone",
        value: data.phone || "---",
        icon: (
          <SettingPhoneIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Company Name",
        value: data.company?.name || "---",
        icon: (
          <SettingCompanyIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Address",
        value: data.company?.address || "---",
        icon: (
          <SettingAddressIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Compliance Status",
        value: data.company?.complianceStatus || "---",
        icon: (
          <SettingTrueStarCircleIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
        isChip: true,
        chipType: getComplianceChipStatus(data.company?.complianceStatus),
      },
      {
        label: "Status",
        value: data.status,
        icon: (
          <SettingTrueCircleIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
        isChip: true,
        chipType: "success",
      },
      {
        label: "Verification Status",
        value: verificationConfig[data.verificationStatus]?.chipLabel || data.verificationStatus,
        icon: (
          <SettingTrueStarCircleIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
        isChip: true,
        chipType: verificationConfig[data.verificationStatus]?.chipType || "default",
        reason: data.reason,
      },
    ];
  }, [data]);

  const currentVerificationStatus = useMemo(() => {
    return verificationConfig[data.verificationStatus] || {};
  }, [data.verificationStatus]);

  return {
    profileFields,
    verificationStatus: currentVerificationStatus,
  };
}
