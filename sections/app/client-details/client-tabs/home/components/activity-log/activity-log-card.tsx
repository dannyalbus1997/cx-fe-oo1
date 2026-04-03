"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button as CustomButton } from "@root/components/buttons";
import { getActivityLogTableColumns } from "./activity-log-card.data";
import type { ActivityLogCardProps } from "./activity-log-card.interface";
import { CommonCard, CustomTable, BoxLayout, StackLayout, CustomTypography } from "@root/components";

const ActivityLogCard: React.FC<ActivityLogCardProps> = ({
  activityLogs = [],
  onViewAllClick,
  isLoading,
}) => {
  const columns = getActivityLogTableColumns();

  return (
    <BoxLayout
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        ease: "easeOut" 
      }}
      whileHover={{
        scale: 1.01,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
    >
      <CommonCard
        customStyles={{
          width: "100%",
          bgcolor: "common.white",
          transition: "box-shadow 0.3s ease",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
      <StackLayout spacing={2}>
        <BoxLayout
          customStyles={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <CustomTypography variant="textLgBold" color="grayscale.800">
            Activity log
          </CustomTypography>
          <CustomButton
            variant="outlined"
            size="small"
            onClick={onViewAllClick}
          >
            View All
          </CustomButton>
        </BoxLayout>

        <BoxLayout>
          <CustomTable
            columns={columns}
            data={activityLogs}
            isLoading={isLoading}
            isError={false}
            isSuccess={true}
            isFetching={false}
            isPagination={false}
          />
        </BoxLayout>
      </StackLayout>
    </CommonCard>
    </BoxLayout>
  );
};

export default ActivityLogCard;
