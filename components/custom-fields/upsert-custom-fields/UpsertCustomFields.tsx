import { ApiRequestFlow } from "../../api-request-flow";
import { CustomModal } from "../../custom-modal";
import { GridFormLayout } from "../../layouts";
import { FormProvider } from "../../rhf";
import { useUpsertCustomFields } from "./useUpsertCustomFields";

export const UpsertCustomFields = (props: any) => {
  const { isPortalOpen, apiCallInProgress } = props;

  const {
    methods,
    customFieldsFormFields,
    handleSubmit,
    onSubmit,
    closePortal,
    isLoading,
    isFetching,
    isError,
    refetch,
    fieldId,
  } = useUpsertCustomFields(props);

  return (
    <CustomModal
      title={`${fieldId ? "Edit" : "Create"} Custom Field`}
      open={isPortalOpen?.isOpen}
      onClose={closePortal}
      acceptText={fieldId ? "Update" : "Create"}
      onAccept={handleSubmit(onSubmit)}
      isLoading={apiCallInProgress}
      isSubmitButton
    >
      <ApiRequestFlow
        showLoader={isLoading}
        isRefetching={isFetching}
        hasError={isError}
        errorButtonClick={refetch}
        isFormLoader
      >
        <FormProvider methods={methods}>
          <GridFormLayout formFieldsList={customFieldsFormFields} />
        </FormProvider>
      </ApiRequestFlow>
    </CustomModal>
  );
};

export default UpsertCustomFields;
