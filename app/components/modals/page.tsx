"use client";

import {
  BoxLayout,
  Button,
  ChildrenCard,
  CustomModal,
  CustomTypography,
} from "@root/components";
import { useState } from "react";

export default function ModalsPage() {
  const [openCustomModal, setOpenCustomModal] = useState(false);
  const handleOpenCustomModal = (): void => {
    setOpenCustomModal(!openCustomModal);
  };
  return (
    <BoxLayout customStyles={{ margin: "20px 40px" }}>
      <ChildrenCard title={"Custom Modal"}>
        <CustomTypography
          variant="textSm"
          customStyles={{ marginBottom: "30px" }}
        >
          Path to the component: packages/ui/components/custom-modal
        </CustomTypography>
        <Button variant="contained" onClick={handleOpenCustomModal}>
          Custom Modal
        </Button>
        <CustomModal
          // maxWidth="lg"
          open={openCustomModal}
          onClose={handleOpenCustomModal}
          // message="This is message"
          title="this is title"
          // headerIcon={<HealthAndSafetyIcon />}
          acceptText="Submit"
          onAccept={() => {
            "this is accept function";
          }}
          acceptButtonProps={{ color: "primary" }}
          size="small"
        >
          <BoxLayout>this is children</BoxLayout>
        </CustomModal>
      </ChildrenCard>
    </BoxLayout>
  );
}
