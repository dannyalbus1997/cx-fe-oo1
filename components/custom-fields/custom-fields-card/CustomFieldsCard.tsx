"use client";
import { DragIndicator } from "@mui/icons-material";
import { ChipStatus } from "../../chips";
import { DeleteIcon, EditIcon } from "../../icons";
import { SwitchField } from "../../fields";
import { convertToTitleCase, pxToRem } from "@shared/utils";
import { BoxLayout, StackLayout } from "../../layouts";
import { IconButton } from "../../buttons";
import { CustomTypography } from "../../custom-typography";
import { customFieldsCardStyles } from "./CustomFieldsCard.styles";

export const CustomFieldsCard = (props: any) => {
  const {
    title,
    type,
    isRequired,
    status,
    deleteField,
    editField,
    handleStatusChange,
    data,
    checkedStatus,
    isStatusLoading,
  } = props;

  return (
    <StackLayout
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={2}
      customStyles={customFieldsCardStyles.container}
    >
      <StackLayout direction="row" spacing={2} alignItems="center">
        <DragIndicator />
        <BoxLayout>
          <CustomTypography
            variant="subtitle1"
            lineHeight={pxToRem(20)}
            letterSpacing="0%"
          >
            {title}
          </CustomTypography>
          <StackLayout direction="row" spacing={2} alignItems="center">
            <CustomTypography
              variant="subtitle2"
              color="grey.400"
              lineHeight={pxToRem(20)}
              letterSpacing="0%"
            >
              Type:{" "}
              <CustomTypography
                component="span"
                variant="subtitle2"
                color="grey.400"
                lineHeight={pxToRem(20)}
                letterSpacing="0%"
              >
                {convertToTitleCase?.(type)}
              </CustomTypography>
            </CustomTypography>
            {isRequired && (
              <CustomTypography
                variant="subtitle2"
                color="grey.400"
                lineHeight={pxToRem(20)}
                letterSpacing="0%"
              >
                Required:{" "}
                <CustomTypography
                  component="span"
                  variant="subtitle2"
                  color="grey.400"
                  lineHeight={pxToRem(20)}
                  letterSpacing="0%"
                >
                  {isRequired ? "Yes" : ""}
                </CustomTypography>
              </CustomTypography>
            )}
          </StackLayout>
        </BoxLayout>
      </StackLayout>
      <StackLayout direction="row" spacing={1} alignItems="center">
        {status && (
          <ChipStatus
            label={status}
            isCapital
            type={checkedStatus ? "default" : "error"}
            size="small"
            shape="rounded"
          />
        )}
        {!checkedStatus && (
          <>
            <IconButton
              onClick={(e: any) => {
                e.stopPropagation();
                deleteField?.(data);
              }}
              icon={
                <DeleteIcon width="24px" height="24px" iconColor="error.main" />
              }
            />
            <IconButton
              onClick={(e: any) => {
                e.stopPropagation();
                editField?.(data);
              }}
              icon={
                <EditIcon width="24px" height="24px" iconColor="primary.main" />
              }
            />
          </>
        )}
        <SwitchField
          checked={checkedStatus}
          onChange={(e: any) => {
            e.preventDefault();
            e.stopPropagation();
            handleStatusChange?.(data, e);
          }}
          disabled={isStatusLoading}
        />
      </StackLayout>
    </StackLayout>
  );
};

export default CustomFieldsCard;
