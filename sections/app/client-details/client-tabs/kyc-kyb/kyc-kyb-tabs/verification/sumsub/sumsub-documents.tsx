import { Box } from "@mui/material";
import { HorizontalTabs } from "@root/components";
import useSumsubDocuments from "./use-sumsub-documents";
import IdentityDocuments from "./identity/identity-documents";
import OtherDocuments from "./other/other-documents";

const SumsubDocuments = () => {
  const { tabsArray, currentIndex, handleTabChange, inspectionId } = useSumsubDocuments();

  return (
    <Box
      sx={{
        bgcolor: "common.white",
        borderRadius: 2,
        p: 3,
        boxShadow: 1,
      }}
    >
      <HorizontalTabs
        tabsArray={tabsArray}
        index={currentIndex}
        onChange={handleTabChange}
      >
        <IdentityDocuments inspectionId={inspectionId} />
        <OtherDocuments inspectionId={inspectionId} />
      </HorizontalTabs>
    </Box>
  );
};

export default SumsubDocuments;
