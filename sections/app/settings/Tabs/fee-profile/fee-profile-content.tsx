"use client";

import { Skeleton } from "@mui/material";
import {
  BoxLayout,
  EmptyStateCard,
  PlusIcon,
} from "@root/components";
import FeePlans from "./fee-plans/fee-plans";
import useFeeProfiles from "./use-fee-profiles";

type FeeProfileType = "fiat" | "crypto";

const EMPTY_STATE_CONFIG = {
  fiat: {
    title: "Create New Fiat Fee Plan",
    subtitle: "Set up a new fee profile for a transfer method.",
  },
  crypto: {
    title: "Create New Crypto Fee Plan",
    subtitle: "Set up a new fee profile for a transfer method.",
  },
} as const;

type FeeProfileContentProps = {
  type: FeeProfileType;
};

function FeeProfileContent({ type }: FeeProfileContentProps) {
  const {
    handleAddFeeProfile,
    feeProfilesData,
    isLoading,
    isFetching,
  } = useFeeProfiles(type);

  const config = EMPTY_STATE_CONFIG[type];
  const showTable = type === "fiat" && feeProfilesData?.length > 0;

  return (
    <BoxLayout>
      {isLoading || isFetching ? (
        <BoxLayout sx={{ width: "100%", mt: 2 }}>
          {[...Array(5)].map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              width="100%"
              height={40}
              sx={{
                borderRadius: 1.2,
                mb: i === 4 ? 0 : 2,
              }}
            />
          ))}
        </BoxLayout>
      ) : showTable ? (
        <FeePlans onAddClick={handleAddFeeProfile} />
      ) : (
        <EmptyStateCard
          icon={<PlusIcon height="40px" width="40px" iconColor="black" />}
          title={config.title}
          subtitle={config.subtitle}
          buttonText="Add Fee Profile"
          onButtonClick={handleAddFeeProfile}
        />
      )}
    </BoxLayout>
  );
}

export default FeeProfileContent;
