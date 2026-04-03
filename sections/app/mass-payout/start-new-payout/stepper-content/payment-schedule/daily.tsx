"use client";
import {
  ContainerGridLayout,
  ItemGridLayout,
  RhfDatePicker,
  RHFOnlyTimePicker,
} from "@root/components";

const Daily = () => {
  return (
    <ContainerGridLayout spacing={2} customStyles={{ mb: "24px" }}>
      <ItemGridLayout xs={12} md={4}>
        <RhfDatePicker
          name="startDate"
          label="Start Date"
          required={false}
          other={{
            fullWidth: true,
            placeholder: "Start date",
            size: "medium",
          }}
        />
      </ItemGridLayout>
      <ItemGridLayout xs={12} md={4}>
        <RhfDatePicker
          name="endDate"
          label="End Date"
          required={false}
          other={{
            fullWidth: true,
            placeholder: "End date",
            size: "medium",
          }}
        />
      </ItemGridLayout>
      <ItemGridLayout xs={12} md={4}>
        <RHFOnlyTimePicker
          name="paymentTime"
          label="Time"
          required={false}
        />
      </ItemGridLayout>
    </ContainerGridLayout>
  );
};

export default Daily;

