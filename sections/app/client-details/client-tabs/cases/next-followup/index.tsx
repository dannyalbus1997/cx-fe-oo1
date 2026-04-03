import {
  BoxLayout,
  CommonCard,
  CustomTypography,
  EditIcon,
  IconButton,
  StackLayout,
} from "@root/components";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import React, { useState } from "react";
import { UpdateFollowupModal } from "./update-followup-modal";

dayjs.extend(customParseFormat);

interface NextFollowupProps {
  date?: string;
  remarks?: string;
}

export const NextFollowup = ({ date = "", remarks = "" }: NextFollowupProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const initialDate = date ? dayjs(date, "DD-MMM-YYYY").toDate() : null;

  return (
    <BoxLayout customStyles={{ width: { xs: "100%", md: "auto" } }}>
      <CommonCard disableScroll>
        <StackLayout direction="row" spacing={2} justifyContent="space-between" alignItems="center">
          <StackLayout spacing={1}>
            <CustomTypography
              variant="h6"
              customStyles={{
                lineHeight: "100%",
                letterSpacing: "0%",
                mb: 1,
                color: "tertiary.500",
              }}
            >
              Next Followup
            </CustomTypography>
            <CustomTypography
              variant="body1"
              customStyles={{
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "grayscale.800",
              }}
            >
              {date || "Date"}
            </CustomTypography>
            <CustomTypography
              variant="body1"
              customStyles={{
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "grayscale.800",
              }}
            >
              {remarks || "Remarks"}
            </CustomTypography>
          </StackLayout>
          <IconButton
            icon={<EditIcon iconColor="tertiary.500" />}
            onClick={() => setIsModalOpen(true)}
          />
        </StackLayout>
      </CommonCard>

      <UpdateFollowupModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialDate={initialDate}
        initialRemarks={remarks}
        onSubmit={() => {
          // TODO: Integrate with API when backend is ready
        }}
      />
    </BoxLayout>
  );
};
