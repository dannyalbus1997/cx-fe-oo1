"use client";
import { ApiRequestFlow, BellIcon, CustomDrawer } from "@root/components";
import { Box, Typography } from "@mui/material";
import { styles } from "./NotificationDrawer.style";
import { formatTimeAgo } from "@shared/utils";

const NotificationDrawer = (props?: any) => {
  const {
    isDrawerOpen,
    onClose,
    appNotifications,
    isAppNotificationsLoading,
    refetchAppNotifications,
    handleSettingsClick,
    isSettingsIcon = false,
  } = props;

  const notifications = appNotifications?.data?.notifications || [];
  const hasNoData = !isAppNotificationsLoading && notifications?.length === 0;

  return (
    <CustomDrawer
      isDrawerOpen={isDrawerOpen}
      title={<Typography sx={styles.title}>Notifications</Typography>}
      okText={"Ok!"}
      onClose={onClose}
      isOk={true}
      cancelText={"Cancel"}
      footer={false}
      isFooterSection={false}
      isCancelIcon={false}
      isNotificationIcon={true}
      handlerNotification={refetchAppNotifications}
      handleSettingsClick={handleSettingsClick}
      isSettingsIcon={isSettingsIcon}
    >
      <ApiRequestFlow
        showLoader={isAppNotificationsLoading}
        hasNoData={hasNoData}
        noDataMessage="No notifications available"
        noDataHeight="50vh"
      >
        {notifications?.map((item: any, index: number) => {
          const isRead = !!item.readAt;
          return (
            <Box key={index} sx={styles.card(isRead)}>
              <Box sx={styles.cardHeader}>
                <Box sx={styles.cardContent}>
                  <Box sx={styles.iconWrapper}>
                    <BellIcon />
                  </Box>
                  <Box sx={styles.textWrapper}>
                    <Typography variant="subtitle1" sx={styles.cardTitle}>
                      {item?.title ?? "N/A"}
                    </Typography>
                    <Typography variant="body2" sx={styles.cardText}>
                      {item.message ?? "N/A"}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="caption" sx={styles.CreationTime}>
                  {formatTimeAgo(item.createdAt)}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </ApiRequestFlow>
    </CustomDrawer>
  );
};
export default NotificationDrawer;
