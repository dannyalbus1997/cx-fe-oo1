"use client";

import React, { useState } from "react";
import { Typography, Box } from "@mui/material";
import {
  CommonTextField,
  DateRangePickerField,
  DocumentUploadIcon,
  MultiSelectCheckboxField,
  RadioGroupField,
  SingleRadioButton,
  SingleSearchableSelectField,
  TextEditorField,
  UploadSingleFileField,
  SwitchField,
} from "@root/components";

export default function CustomFieldsPage() {
  const [selectedValues, setSelectedValues] = useState<
    (string | boolean | number)[]
  >([]);
  const [selectedRadioValue, setSelectedRadioValue] = useState<string>("");
  const [switchValue, setSwitchValue] = useState<boolean>(false);
  const [textEditorValue, setTextEditorValue] = useState<string>("");
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="textMd" sx={{ mt: 2, color: "text.secondary" }}>
        custom Fields
      </Typography>
      <Box sx={{ mt: 4 }}></Box>

      <CommonTextField name={"name"} placeholder={"Input field"} />
      <Box sx={{ mt: 4 }}></Box>

      <DateRangePickerField
        name="filterDate"
        label=""
        size="small"
        fullWidth={false}
        selectionRange={{
          startDate: new Date(),
          endDate: new Date(),
          key: "selection",
        }}
        placeholder="Select Date Range"
      />

      <Box sx={{ mt: 4 }}></Box>

      <MultiSelectCheckboxField
        name={"checkboxField"}
        label={"MultiSelectCheckboxField"}
        options={[
          {
            label: "Option 1",
            value: "option1",
          },
          {
            label: "Option 2",
            value: "option2",
          },
        ]}
        value={selectedValues}
        onChangeHandler={(newValues) => setSelectedValues(newValues)}
      />

      <Box sx={{ mt: 4 }}></Box>

      <RadioGroupField
        name="radioGroupField"
        options={[
          {
            label: "Option 3",
            value: "option3",
          },
          {
            label: "Option 4",
            value: "option4",
          },
        ]}
        value={selectedValues}
        onChange={(e: any, newValue: any) => {
          setSelectedValues(newValue);
        }}
      />

      <Box sx={{ mt: 4 }}></Box>

      <SingleRadioButton
        name="singleRadioButton"
        label="SingleRadioButton"
        value={selectedRadioValue[0] === "option3"}
        onChangeHandler={(newValue: any) => {
          setSelectedRadioValue(newValue);
        }}
      />

      <Box sx={{ mt: 4 }}></Box>

      <SingleSearchableSelectField
        name={"globalResponses"}
        label="SingleSearchableSelectField"
        options={[{ title: "Option 1" }, { title: "Option 2" }]}
        getOptionLabel={(option: any) => option?.title}
        // onChangeHandler={(e: any, newValue: any) => {
        //   console.log(newValue);
        // }}
        placeholder={"Enter Value"}
        size="small"
      />

      <Box sx={{ mt: 4 }}></Box>
      <SwitchField
        name="switchField"
        label="SwitchField"
        checked={switchValue}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setSwitchValue(event.target.checked);
        }}
      />

      <Box sx={{ mt: 4 }}></Box>
      <TextEditorField
        value={textEditorValue}
        onChange={(newValue: string) => {
          setTextEditorValue(newValue);
        }}
      />

      <Box sx={{ mt: 4 }}></Box>
      <UploadSingleFileField
        accept={{ "application/pdf": [] }}
        name="documents"
        dragText="Drag & drop files or Browse"
        buttonVariant
        dragTextVariant="subtitle1"
        dragTextColor="grey.600"
        // onChangeHandler={(file: File) => {
        //   console.log(file);
        // }}
        upLoadFileIcon={
          <DocumentUploadIcon
            width={"40px"}
            height={"40px"}
            iconColor="primary.lighter"
          />
        }
      />
    </Box>
  );
}
