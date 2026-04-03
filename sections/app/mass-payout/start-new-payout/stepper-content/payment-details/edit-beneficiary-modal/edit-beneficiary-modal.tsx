"use client";
import {
  BoxLayout,
  CustomModal,
  FormProvider,
  ContainerGridLayout,
  ItemGridLayout,
} from "@root/components";
import { EDIT_BENEFICIARY_FORM_FIELDS } from "./edit-beneficiary-modal.data";
import { useEditBeneficiaryModal } from "./use-edit-beneficiary-modal";
import type { EditBeneficiaryModalPropsI } from "./edit-beneficiary-modal.interface";

const EditBeneficiaryModal: React.FC<EditBeneficiaryModalPropsI> = (props) => {
  const { open, onClose } = props;
  const { methods, handleSubmit, onSubmit, isUpdatingBeneficiary } = useEditBeneficiaryModal(props);

  return (
    <FormProvider methods={methods}>
      <CustomModal
        open={open}
        onClose={onClose}
        title="Edit Beneficiary"
        maxWidth="sm"
        hideAcceptBtn={false}
        hideCancelBtn={false}
        acceptText="Update"
        rejectText="Cancel"
        onReject={onClose}
        acceptButtonProps={{ color: "primary", type: "submit" }}
        isSubmitButton={true}
        onAccept={handleSubmit(onSubmit)}
        isLoading={isUpdatingBeneficiary}
      >
        <BoxLayout customStyles={{ display: "flex", flexDirection: "column", gap: 2, py: 1 }}>
          <ContainerGridLayout spacing={2}>
            {EDIT_BENEFICIARY_FORM_FIELDS?.map((item) => {
              const gridProps = "xxs" in item.gridSize
                ? { xs: item?.gridSize?.xxs, md: item?.gridSize?.md }
                : item?.gridSize;
              return (
                <ItemGridLayout key={item?.id} {...gridProps}>
                  <item.component {...item?.componentProps} size="small" />
                </ItemGridLayout>
              );
            })}
          </ContainerGridLayout>
        </BoxLayout>
      </CustomModal>
    </FormProvider>
  );
};

export default EditBeneficiaryModal;
