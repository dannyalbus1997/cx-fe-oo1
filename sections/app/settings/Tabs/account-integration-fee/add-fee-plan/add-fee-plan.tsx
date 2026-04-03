"use client";
import {
  BoxLayout,
  StackLayout,
  FeePlanCard,
  FormProvider,
  RHFTextField,
  ItemGridLayout,
  CustomTypography,
  ContainerGridLayout,
  ActionsLoadingButtons,
  CommonCircularProgress,
  CustomSkeleton,
} from "@root/components";
import { useAddFeePlan } from "./use-add-fee-plan";
import type { AddFeePlanProps } from "../account-integration-fees.interface";
import { motion } from "framer-motion";

export default function AddFeeProfile(props?: AddFeePlanProps) {
  const {
    mode,
    methods,
    onSubmit,
    feeValues,
    isViewMode,
    handleCancel,
    itemVariants,
    handleSubmit,
    handleFeeChange,
    containerVariants,
    isLoadingFeePlan,
    isSubmitting,
    serviceProviderCurrencyListFlat,
    isLoadingServiceProviderCurrencyList,
  } = useAddFeePlan(props);

  if (isLoadingFeePlan) {
    return (
      <BoxLayout
        customStyles={{
          p: 4,
          bgcolor: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 200,
        }}
        borderRadius={2}
      >
        <CommonCircularProgress size={40} />
      </BoxLayout>
    );
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <BoxLayout customStyles={{ p: 2, bgcolor: "white" }} borderRadius={2}>
        <motion.div variants={itemVariants}>
          <ContainerGridLayout spacing={0} customStyles={{ width: "100%" }}>
            <ItemGridLayout xs={12} md={4}>
              <StackLayout direction="column" spacing={1}>
                <CustomTypography
                  variant="textLgMedium"
                  sx={{ color: "primary.light" }}
                >
                  {mode === "add"
                    ? "Add  Fee Plan"
                    : mode === "edit"
                      ? "Edit Fee Plan"
                      : "View Fee Plan"}
                </CustomTypography>

                <CustomTypography
                  variant="textXs"
                  sx={{ color: "grayscale.500" }}
                >
                  Configure fees for different transaction types.
                </CustomTypography>
              </StackLayout>
            </ItemGridLayout>
            <ItemGridLayout xs={12} md={8}>
              <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
                <ContainerGridLayout spacing={2}>
                  <ItemGridLayout xs={12}>
                    <RHFTextField
                      name="feePlanName"
                      label="Fee Plan Name"
                      required
                      placeholder="Enter fee plan name"
                      disabled={isViewMode}
                      size="small"
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={12} container spacing={1}>
                    {isLoadingServiceProviderCurrencyList ? (
                      <>
                      {
                        Array.from({ length: 4 }).map((item: any, index: number) => (
                          <ItemGridLayout xs={12} md={6} key={`card-skeleton-${index}`}>
                            <BoxLayout
                              sx={{
                                padding: "20px",
                                borderRadius: "16px",
                                border: "1px solid",
                                borderColor: "grayscale.300",
                                backgroundColor: "common.white",
                                boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
                              }}
                            >
                              <StackLayout spacing={2}>
                                <CustomSkeleton width="100%" height={20} />
                                <CustomSkeleton width="100%" height={20} />
                                <CustomSkeleton width="60%" height={40} />
                              </StackLayout>
                            </BoxLayout>
                          </ItemGridLayout>
                        ))}
                      </>
                  
                    ) : (
                      <>
                        {serviceProviderCurrencyListFlat?.map(
                          (item: any, index: number) => (
                            <ItemGridLayout
                              xs={12}
                              md={6}
                              key={`${item.id}_${item.currencyCode}_${index}`}
                            >
                              <FeePlanCard
                                serviceProvider={item.name}
                                currencyCode={item.currencyCode}
                                fee={{
                                  ...item.fee,
                                  value:
                                    feeValues?.[item.fee.name] ??
                                    item.fee?.value ??
                                    0,
                                }}
                                onChange={handleFeeChange}
                                disabled={isViewMode}
                              />
                            </ItemGridLayout>
                          ),
                        )}
                      </>
                    )}
                  </ItemGridLayout>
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
                      showSubmitLoader={isSubmitting}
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
