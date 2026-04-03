import { Box } from "@mui/material";
import { ActionsLoadingButtonsPropsI } from "./ActionLoadingButtons.interface";
import { CustomLoadingButton } from "../custom-loading-button";

export const ActionsLoadingButtons = (props: ActionsLoadingButtonsPropsI) => {
  const {
    handleSubmitButton,
    handleCancelButton,
    cancelButtonText = "Cancel",
    submitButtonText = "Submit",
    showSubmitLoader = false,
    disabledSubmitButton = showSubmitLoader,
    disabledCancelButton = showSubmitLoader,
    hasBorder = false,
    justifyContent = "flex-end",
    showCancelButton = true,
    showSubmitButton = true,
  } = props;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent,
        gap: 1,
        py: 2,
        mt: 2,
        borderTop: hasBorder ? "1px solid" : "none",
        borderColor: "custom.off_white_three",
      }}
    >
      {showCancelButton && (
        <CustomLoadingButton
          primary={false}
          onClick={handleCancelButton}
          disabled={disabledCancelButton}
        >
          {cancelButtonText}
        </CustomLoadingButton>
      )}

      {showSubmitButton && (
        <CustomLoadingButton
          type="submit"
          loading={showSubmitLoader}
          disabled={disabledSubmitButton}
          onClick={handleSubmitButton}
        >
          {submitButtonText}
        </CustomLoadingButton>
      )}
    </Box>
  );
};

export default ActionsLoadingButtons;
