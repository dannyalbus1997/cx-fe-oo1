"use client";
import {
  ContainerGridLayout,
  ItemGridLayout,
  RhfDatePicker,
} from "@root/components";

const Monthly = () => {
  return (
    <ContainerGridLayout spacing={2} customStyles={{ mb: "24px" }}>
      <ItemGridLayout xs={12} md={6}>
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
      <ItemGridLayout xs={12} md={6}>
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
    </ContainerGridLayout>
  );
};

export default Monthly;
