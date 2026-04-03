"use client";
import {
  UploadFileForSlide, CustomTypography, WarningIcon, ContainerGridLayout,
  ItemGridLayout, StackLayout, BoxLayout, Button
} from "@root/components";
import { UPLOAD_FILE_COLUMNS } from "./add-beneficiaries.data";

const UploadFileSection = () => {
  const handleDownloadTemplate = () => {
  };

  return (
    <>
      <ContainerGridLayout customStyles={{
        borderRadius: "14px",
        border: "1px solid",
        borderColor: "grayscale.300",
        padding: "24px",
        maxWidth: "676px",
        width: "100%",
      }}>
        <ItemGridLayout xs={12} sm={12} md={6} lg={6} xl={6}>
          <StackLayout direction="column" spacing={2}>
            <CustomTypography variant="textLgMedium" color="grayscale.500">
              Need a template?
            </CustomTypography>
            <CustomTypography variant="textSm" color="grayscale.400">
              Download our pre-formatted template for your selected transfer
              type.
            </CustomTypography>
            <Button
              variant="contained"
              onClick={handleDownloadTemplate}
              sx={{ width: "fit-content" }}
            >
              Download Template
            </Button>
          </StackLayout>
        </ItemGridLayout>
        <ItemGridLayout xs={12} sm={12} md={6} lg={6} xl={6}>
          <UploadFileForSlide
            name="uploadedFile"
            label=""
            labelText="Drop your Excel file here"
            subLabelText="Max size: 10MB • Supported: XLSX"
            accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          />
        </ItemGridLayout>
      </ContainerGridLayout>
      <BoxLayout customStyles={{
        p: 2,
        borderRadius: "8px",
        bgcolor: "info.100",
        border: "1px solid",
        borderColor: "info.500",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        maxWidth: "676px",
        width: "100%",
      }}>
        <StackLayout direction="row" spacing={1}>
          <WarningIcon
            iconColor="info.500"
            width="24px"
            height="24px"
          />
          <CustomTypography
            variant="textMdMedium"
            color="grayscale.800"
          >
            Required File Format
          </CustomTypography>
        </StackLayout>
        <CustomTypography
          variant="textSm"
          color="grayscale.500"
        >
          Your file must include for SWIFT transfer:
        </CustomTypography>
        <BoxLayout customStyles={{ px: 2 }}>
          {UPLOAD_FILE_COLUMNS?.map((item) => (
            <CustomTypography
              key={item}
              component="li"
              variant="textSm"
              customStyles={{ color: "grayscale.500" }}
            >
              {item}
            </CustomTypography>
          ))}
        </BoxLayout>
      </BoxLayout >
    </>
  );
};

export default UploadFileSection;

