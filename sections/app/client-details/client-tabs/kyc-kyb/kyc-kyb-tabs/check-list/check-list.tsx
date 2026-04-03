import React from "react";
import { Box, Typography, Paper, Checkbox, Grid2 as Grid } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import LoadingButton from "@mui/lab/LoadingButton";
import { BoxLayout, Button, CommonTextField } from "@root/components";
import { useChecklist } from "./use-check-list";

interface ChecklistTabProps {
  onDetailViewChange?: (isDetailView: boolean) => void;
  initialShowDetail?: boolean;
}

const ChecklistTab = ({
  onDetailViewChange,
  initialShowDetail = false,
}: ChecklistTabProps = {}) => {


  const {
    showDetail,
    checklistItems,
    checkedItems,
    comment,
    isSaving,
    setComment,
    handleCheckboxChange,
    handleButtonClick,
    handleBack,
    handleSave,
    hasChanges,
  } = useChecklist({
    initialShowDetail,
    onDetailViewChange,
  });

  if (showDetail) {
    return (
      <BoxLayout
        customStyles={{
          pt: 0,
          px: { xxs: 1.5, sm: 2, md: 3 },
          pb: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            bgcolor: "common.white",
            borderRadius: "8px",
            p: { xxs: 2, sm: 2.5, md: 2.5 },
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          }}
        >
          <Grid container spacing={1}>
            {/* Left Column */}
            <Grid size={{ xxs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  mb: { xs: 2, md: 0 },
                }}
              >
                <Typography
                  variant="xlBold"
                  sx={{
                    color: "grayscale.900",
                    mb: 0.5,
                    fontWeight: 700,
                    fontSize: { xs: "18px", sm: "20px", md: "2rem" },
                  }}
                >
                  Personal Onboarding Checklist
                </Typography>

                <Typography
                  variant="textMd"
                  sx={{
                    color: "grayscale.600",
                    fontWeight: 400,
                    fontSize: { xs: "14px", sm: "1.6rem" },
                  }}
                >
                  Check off documents and steps to finish onboarding.
                </Typography>
              </Box>
            </Grid>

            {/* Right Column */}
            <Grid size={{ xxs: 12, md: 8 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  mb: 3,
                  pl: { xxs: 0, md: 2 },
                }}
              >
                {checklistItems && checklistItems.length > 0 && checklistItems.map((item: any, index: number) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      py: 1,
                      borderBottom:
                        index < checklistItems.length - 1
                          ? "1px solid"
                          : "none",
                      borderColor: "grayscale.200",
                      position: "relative",
                    }}
                  >
                    <Typography
                      variant="textSm"
                      sx={{
                        color: "grayscale.900",
                        minWidth: { xs: "20px", sm: "24px" },
                        mr: 0.5,
                      }}
                    >
                      {index + 1}.
                    </Typography>
                    <Typography 
                      variant="textSm"
                      sx={{
                        color: "grayscale.900",
                        flex: 1,
                        pr: { xxs: 3, sm: 4, md: 1 },
                        mr:  2,
                      }}
                    >
                      {item?.title}
                    </Typography>
                    <Box
                      sx={{
                        position: "absolute",
                        right: { xxs: 0, sm: 0 },
                        top: "50%",
                        transform: "translateY(-50%)",
                      }}
                    >
                      <Checkbox
                        checked={checkedItems[index] ?? false}
                        onChange={() => handleCheckboxChange(index)}
                        icon={
                          <Box
                            sx={{
                              width: 15,
                              height: 15,
                              borderRadius: "4px",
                              border: "2px solid",
                              borderColor: "grayscale.400",
                              backgroundColor: "transparent",
                            }}
                          />
                        }
                        checkedIcon={
                          <Box
                            sx={{
                              width: 15,
                              height: 15,
                              borderRadius: "4px",
                              backgroundColor: "primary.700",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <CheckIcon
                              sx={{ color: "common.white", fontSize: 14 }}
                            />
                          </Box>
                        }
                        sx={{
                          padding: "2px",
                          color: "grayscale.400",
                          "&.Mui-checked": {
                            color: "primary.700",
                          },
                          "&:hover": {
                            backgroundColor: "transparent",
                          },
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Comment Textarea */}
              <Box sx={{ mb: 3 }}>
                <CommonTextField
                  name="comment"
                  placeholder="Comment here.."
                  multiline
                  rows={4}
                  value={comment}
                  onChangeHandler={(value) => setComment(String(value))}
                  onBlurHandler={() => {}}
                  sx={{
                    "& .MuiInputBase-root": {
                      borderRadius: "8px",
                    },
                  }}
                />
              </Box>
            </Grid>
          </Grid>

          {/* Footer Buttons */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xxs: "column", sm: "row" },
              justifyContent: "flex-end",
              gap: { xxs: 1.5, sm: 2 },
              mt: { xxs: 2, sm: 3 },
              pt: { xxs: 2, sm: 3 },
              borderTop: "1px solid",
              borderColor: "grayscale.200",
            }}
          >
            <Button
              variant="outlined"
              onClick={handleBack}
              sx={{
                borderColor: "grayscale.300",
                color: "grayscale.800",
                width: { xs: "100%", sm: "auto" },
                "&:hover": {
                  borderColor: "grayscale.400",
                  bgcolor: "transparent",
                },
              }}
            >
              Back
            </Button>
            <Button
              variant="outlined"
              onClick={handleBack}
              sx={{
                borderColor: "grayscale.300",
                color: "grayscale.800",
                bgcolor: "common.white",
                width: { xs: "100%", sm: "auto" },
                "&:hover": {
                  borderColor: "grayscale.400",
                  bgcolor: "common.white",
                },
              }}
            >
              Cancel
            </Button>
            <LoadingButton
              variant="contained"
              onClick={handleSave}
              loading={isSaving}
              disabled={!hasChanges}
            >
              Save
            </LoadingButton>
          </Box>
        </Paper>
      </BoxLayout>
    );
  }

  return (
    <BoxLayout
      customStyles={{
        pt: 0,
        px: { xs: 1.5, sm: 2, md: 3 },
        pb: 3,
      }}
    >
      {/* Title and Subtitle Container */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          mb: { xs: 2, sm: 3 },
        }}
      >
        {/* Title */}
        <Typography
          variant="xlBold"
          sx={{
            color: "grayscale.900",
            mb: 0.5,
            fontWeight: 700,
            fontSize: { xs: "20px", sm: "22px", md: "24px" },
            lineHeight: "100%",
            letterSpacing: 0,
          }}
        >
          Check List
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="textMd"
          sx={{
            color: "grayscale.600",
            fontWeight: 400,
            fontSize: { xs: "14px", sm: "1.6rem" },
          }}
        >
          Check off items needed for verification
        </Typography>
      </Box>

      {/* White Container with Checklist Items */}
      <Paper
        elevation={0}
        sx={{
          bgcolor: "common.white",
          borderRadius: "13px",
          px: { xs: 2, sm: 2.5, md: 3 },
          py: { xs: 1.5, sm: 1.5 },
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        }}
      >
        {/* Checklist Item Button/Card */}
        <Box
          component="button"
          onClick={handleButtonClick}
          type="button"
          sx={{
            bgcolor: "grayscale.900",
            color: "common.white",
            borderRadius: "12px",
            px: 2,
            py: 1,
            border: "none",
            cursor: "pointer",
            width: "auto",
            display: "inline-block",
            
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
            "&:hover": {
              bgcolor: "grayscale.800",
            },
            transition: "all 0.2s ease",
          }}
        >
          <Typography
            variant="textMd"
            sx={{
              color: "common.white",
              fontWeight: 400,
            }}
          >
            Checklist For Personnel Onboarding
          </Typography>
        </Box>
      </Paper>
    </BoxLayout>
  );
};

export default ChecklistTab;
