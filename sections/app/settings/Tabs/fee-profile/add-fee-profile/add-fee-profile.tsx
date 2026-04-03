"use client";
import {
  ActionsLoadingButtons,
  ArrowDownIcon,
  BoxLayout,
  ContainerGridLayout,
  CustomAccordion,
  CustomTypography,
  FormProvider,
  ItemGridLayout,
  RHFTextField,
  StackLayout
} from "@root/components";
import { CommonFeeCard } from "@root/components/cards/common-fee-card";
import type { AddFeeProfileProps } from "../fee-profile.interface";
import { useAddFeeProfile } from "./use-add-fee-profile";
import { SingleSelectServiceProviderDropdown } from "@root/components/global-dropdowns/service-provider-dropdown";
import { motion } from "framer-motion";
import { addFeeProfileStyles } from "./add-fee-profile.styles";

export default function AddFeeProfile(props?: AddFeeProfileProps) {
  const {
    mode,
    methods,
    onSubmit,
    isViewMode,
    handleSubmit,
    itemVariants,
    handleCancel,
    handleFeeChange,
    containerVariants,
    transactionTypes,
    feeValues,
  } = useAddFeeProfile(props);

  const getFieldValue = (sectionSlug: string, cardTitle: string, fieldName: string) =>
    feeValues[sectionSlug]?.[cardTitle]?.[fieldName] ?? 0;

  const accordionsArray = transactionTypes.map((transactionType: any) => ({
    accordionTitle: transactionType.currencyCode
      ? transactionType.name + " (" + transactionType.currencyCode + ")"
      : transactionType.name,
    sectionSlug: transactionType.slug,
    cardsDetails: [
      {
        cardTitle: "Incoming",
        fields: [
          { label: "Base Fee", name: "baseFee", value: getFieldValue(transactionType.slug, "Incoming", "baseFee") },
          { label: "Percentage", name: "percentage", value: getFieldValue(transactionType.slug, "Incoming", "percentage") },
          { label: "Min Fee", name: "minimumFee", value: getFieldValue(transactionType.slug, "Incoming", "minimumFee") },
          { label: "Max Fee", name: "maximumFee", value: getFieldValue(transactionType.slug, "Incoming", "maximumFee") },
        ],
      },
      {
        cardTitle: "Outgoing",
        fields: [
          { label: "Base Fee", name: "baseFee", value: getFieldValue(transactionType.slug, "Outgoing", "baseFee") },
          { label: "Percentage", name: "percentage", value: getFieldValue(transactionType.slug, "Outgoing", "percentage") },
          { label: "Min Fee", name: "minimumFee", value: getFieldValue(transactionType.slug, "Outgoing", "minimumFee") },
          { label: "Max Fee", name: "maximumFee", value: getFieldValue(transactionType.slug, "Outgoing", "maximumFee") },
        ],
      },
    ],
  }));

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <BoxLayout customStyles={addFeeProfileStyles?.boxLayout} borderRadius={2}>
        <motion.div variants={itemVariants}>
          <ContainerGridLayout
            spacing={0}
            customStyles={addFeeProfileStyles?.gridContainer}
          >
            <ItemGridLayout xs={12} md={4}>
              <StackLayout direction="column" spacing={1}>
                <CustomTypography
                  variant="textLgMedium"
                  sx={addFeeProfileStyles?.titleTypography}
                >
                  {mode === "add"
                    ? "Add New Fee Profile"
                    : mode === "edit"
                      ? "Edit Fee Profile"
                      : "View Fee Profile"}
                </CustomTypography>

                <CustomTypography
                  variant="textXs"
                  sx={addFeeProfileStyles?.descriptionTypography}
                >
                  {mode === "add"
                    ? "Configure fees for different transaction types."
                    : mode === "edit"
                      ? "Customize Configure fees for different transaction types"
                      : "View Configured fees for different transaction types"}
                </CustomTypography>
              </StackLayout>
            </ItemGridLayout>
            <ItemGridLayout xs={12} md={8}>
              <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
                <ContainerGridLayout spacing={2}>
                  <ItemGridLayout xs={12}>
                    <RHFTextField
                      name="feeProfileName"
                      label="Profile Name"
                      required
                      placeholder="Enter profile name"
                      disabled={isViewMode}
                      size="small"
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={12}>
                    <RHFTextField
                      name="description"
                      label="Description"
                      required
                      placeholder="Enter description"
                      multiline
                      rows={4}
                      disabled={isViewMode}
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={12}>
                    <SingleSelectServiceProviderDropdown
                      name="serviceProviderId"
                      label="Service Provider"
                      placeholder="Select service provider"
                      fullWidth
                      size="small"
                      required
                      disabled={isViewMode}
                    />
                  </ItemGridLayout>
                  <ContainerGridLayout spacing={1}>
                    {accordionsArray?.map((accordion: any) => (
                      <ItemGridLayout xs={12} key={accordion?.sectionSlug}>
                        <CustomAccordion
                          key={accordion?.sectionSlug}
                          title={accordion?.accordionTitle}
                          sxParentAccordion={
                            addFeeProfileStyles?.parentAccordion
                          }
                          titleVariant="textLgBold"
                          accordionIcon={
                            <ArrowDownIcon
                              width="20px"
                              height="20px"
                              fill="grayscale.500"
                            />
                          }
                        >
                          <ContainerGridLayout spacing={2}>
                            {accordion?.cardsDetails?.map((card: any) => (
                              <ItemGridLayout
                                xs={12}
                                lg={6}
                                key={card?.cardTitle}
                              >
                                <CommonFeeCard
                                  title={card?.cardTitle}
                                  fields={card?.fields}
                                  onChange={(name, value) => {
                                    handleFeeChange(
                                      accordion?.sectionSlug,
                                      card?.cardTitle,
                                      name,
                                      value
                                    );
                                  }}
                                />
                              </ItemGridLayout>
                            ))}
                          </ContainerGridLayout>
                        </CustomAccordion>
                      </ItemGridLayout>
                    ))}
                  </ContainerGridLayout>
                </ContainerGridLayout>
                {!isViewMode && (
                  <StackLayout
                    direction="row"
                    spacing={2}
                    justifyContent="flex-end"
                    mt={3}
                  >
                    <ActionsLoadingButtons
                      handleCancelButton={handleCancel}
                      cancelButtonText="Cancel"
                      submitButtonText="Save"
                      justifyContent="flex-end"
                    />
                  </StackLayout>
                )}
                {isViewMode && (
                  <StackLayout
                    direction="row"
                    spacing={2}
                    justifyContent="flex-end"
                    mt={3}
                  >
                    <ActionsLoadingButtons
                      handleCancelButton={handleCancel}
                      cancelButtonText="Back"
                      showSubmitButton={false}
                      justifyContent="flex-end"
                    />
                  </StackLayout>
                )}
              </FormProvider>
            </ItemGridLayout>
          </ContainerGridLayout>
        </motion.div>
      </BoxLayout>
    </motion.div>
  );
}
