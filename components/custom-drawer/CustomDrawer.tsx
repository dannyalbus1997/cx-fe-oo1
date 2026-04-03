import {
  Typography,
  IconButton,
  Container,
  Toolbar,
  Drawer,
  AppBar,
  Box,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { CustomDrawerPropsI } from "./custom-drawer.types";
import { RefreshIcon, SettingsIcon } from "../icons";
import CustomIconButton from "../buttons/IconButton";
import { Button } from "../buttons";
import ReplayIcon from "@mui/icons-material/Replay";
import { customDrawerStyles } from "./customdrawer.styles";

const CustomDrawer = ({
  isDrawerOpen,
  onClose,
  children,
  title,
  titleProps,
  okText = "Save",
  submitHandler,
  isOk = false,
  cancelText = "Cancel",
  footer = false,
  headerIcon,
  footerActionText,
  footerResetIcon,
  onFooterActionSubmit,
  showResetIcon = false,
  isCancel = true,
  cancelBtnHandler,
  isFooterFeature = false,
  isFooterFeatureText,
  isFooterFeatureHandler,
  isLoading = false,
  isDisabled = false,
  variant,
  disabledCancelBtn = false,
  isFooterFeatureDisabled = false,
  zIndex,
  isFooterSection = true,
  isCancelIcon = true,
  isNotificationIcon = false,
  handlerNotification,
  handleSettingsClick,
  isSettingsIcon = false,
  "data-testid": testId,
  ariaLabel,
  ariaDescribedBy,
}: CustomDrawerPropsI) => {
  const drawerId = testId || "custom-drawer";

  return (
    <Drawer
      open={isDrawerOpen}
      onClose={onClose}
      anchor="right"
      sx={customDrawerStyles.drawer(zIndex)}
      data-testid={drawerId}
      aria-label={ariaLabel || (typeof title === "string" ? title : "Drawer")}
      aria-describedby={ariaDescribedBy}
      ModalProps={{
        keepMounted: false, // Better performance
      }}
    >
      <Box
        display="flex"
        flexDirection="column"
        minHeight="100vh"
        sx={customDrawerStyles.mainBox}
        role="dialog"
      >
        <AppBar
          sx={customDrawerStyles.appBar}
          position="static"
          component="header"
        >
          <Toolbar sx={customDrawerStyles.toolbar}>
            <Box sx={customDrawerStyles.headerIconBox}>
              {headerIcon}
              {title && (
                <Typography
                  variant={"textLgMedium"}
                  textTransform={"capitalize"}
                  color="grayscale.800"
                  {...titleProps}
                >
                  {title}
                </Typography>
              )}
            </Box>
            {isCancelIcon && (
              <Box
                onClick={onClose}
                sx={customDrawerStyles.closeIconBox}
                role="button"
                aria-label="Close drawer"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onClose?.();
                  }
                }}
              >
                <CloseRoundedIcon sx={customDrawerStyles.closeIcon} />
              </Box>
            )}
            {isNotificationIcon && handlerNotification && (
              <Box>
                <CustomIconButton
                  onClick={handlerNotification}
                  sx={customDrawerStyles.notificationIconButton}
                  icon={<RefreshIcon />}
                  aria-label="Refresh"
                />
                {isSettingsIcon && handleSettingsClick && (
                  <CustomIconButton
                    onClick={() => {
                      handleSettingsClick?.();
                      onClose?.();
                    }}
                    sx={customDrawerStyles.settingsIconButton}
                    icon={<SettingsIcon />}
                    aria-label="Settings"
                  />
                )}
              </Box>
            )}
          </Toolbar>
        </AppBar>
        <Box
          flex="1"
          overflow="auto"
          sx={customDrawerStyles.contentBox}
          role="main"
        >
          <Container>{children}</Container>
        </Box>
        <Box
          position="static"
          sx={customDrawerStyles.footerBox}
          component="footer"
        >
          {isFooterSection && (
            <Toolbar sx={customDrawerStyles.footerToolbar(footerActionText)}>
              {footer && (
                <>
                  {showResetIcon && onFooterActionSubmit && (
                    <IconButton
                      onClick={onFooterActionSubmit}
                      sx={customDrawerStyles.footerResetIconButton}
                      aria-label="Reset"
                      disabled={isLoading || isDisabled}
                    >
                      {footerResetIcon || (
                        <ReplayIcon sx={customDrawerStyles.replayIcon} />
                      )}
                    </IconButton>
                  )}
                  <Box sx={customDrawerStyles.footerButtonsBox}>
                    {isCancel && (
                      <Button
                        sx={customDrawerStyles.footerCancelButton}
                        variant={"outlined"}
                        onClick={cancelBtnHandler || onClose}
                        disabled={disabledCancelBtn || isLoading}
                        aria-label={cancelText}
                      >
                        {cancelText || "Cancel"}
                      </Button>
                    )}
                    {isFooterFeature &&
                      isFooterFeatureText &&
                      isFooterFeatureHandler && (
                        <Button
                          onClick={isFooterFeatureHandler}
                          variant={variant ?? "outlined"}
                          disabled={isFooterFeatureDisabled || isLoading}
                          aria-label={isFooterFeatureText}
                        >
                          {isFooterFeatureText}
                        </Button>
                      )}
                    {isOk && (
                      <Button
                        sx={customDrawerStyles.footerApplyButton}
                        variant={"contained"}
                        loading={isLoading}
                        onClick={submitHandler}
                        disabled={isDisabled || isLoading}
                        aria-label={okText || "Save"}
                      >
                        {okText || "Save"}
                      </Button>
                    )}
                  </Box>
                </>
              )}
            </Toolbar>
          )}
        </Box>
      </Box>
    </Drawer>
  );
};
export default CustomDrawer;
