"use client";
import SelectableOptionCard from "../payment-schedule/selectable-option-card";
import { addBeneficiariesOptions } from "./add-beneficiaries.data";
import { BoxLayout, StackLayout } from "@root/components";
import AddManuallySection from "./add-manually-section";
import UploadFileSection from "./upload-file-section";
import { useFormContext } from "react-hook-form";
import StepperHeader from "../stepper-header";

const AddBeneficiaries = () => {
  const { watch, setValue } = useFormContext();
  const addBeneficiaries = watch("addBeneficiaries");

  const handleMethodSelect = (value: string) => {
    setValue("addBeneficiaries", value);
  };

  return (
    <BoxLayout>
      <StepperHeader
        title="How would you like to add Beneficiaries?"
        subTitle="Select a method to add beneficiaries for your GBP (£) payout batch"
      />
      <StackLayout
        direction="column"
        spacing={4}
        alignItems="center"
        margin="0 auto"
        width="100%"
      >
        <BoxLayout
          display="flex"
          gap={2}
          justifyContent="center"
          width="100%"
          flexWrap="wrap"
        >
          {addBeneficiariesOptions?.map((option) => (
            <SelectableOptionCard
              key={option?.value}
              value={option?.value}
              selectedValue={addBeneficiaries}
              label={option?.label}
              icon={option?.icon}
              iconBgColor={option?.iconBgColor}
              onClick={handleMethodSelect}
            />
          ))}
        </BoxLayout>

        {addBeneficiaries === "uploadFile" && <UploadFileSection />}
        {addBeneficiaries === "addManually" && <AddManuallySection />}
      </StackLayout>
    </BoxLayout>
  );
};

export default AddBeneficiaries;
