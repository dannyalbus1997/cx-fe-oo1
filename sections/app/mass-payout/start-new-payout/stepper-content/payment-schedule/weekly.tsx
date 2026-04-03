"use client";
import {
  ContainerGridLayout,
  ItemGridLayout,
  RhfDatePicker,
  SearchableSelect,
} from "@root/components";

const dayOptions = [
  { _id: "1", label: "Monday" },
  { _id: "2", label: "Tuesday" },
  { _id: "3", label: "Wednesday" },
  { _id: "4", label: "Thursday" },
  { _id: "5", label: "Friday" },
  { _id: "6", label: "Saturday" },
  { _id: "7", label: "Sunday" },
];

const Weekly = () => {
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
            size: "small",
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
            size: "small",
          }}
        />
      </ItemGridLayout>
      <ItemGridLayout xs={12} md={4}>
        <SearchableSelect
          name="day"
          label="Select days"
          placeholder="Select days"
          options={dayOptions}
          size="small"
          getOptionLabel={(option) => option?.label}
        />
      </ItemGridLayout>
    </ContainerGridLayout>
  );
};

export default Weekly;
