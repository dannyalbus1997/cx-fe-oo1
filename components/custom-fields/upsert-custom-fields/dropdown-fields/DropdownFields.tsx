"use client";
import {
  BoxLayout,
  ContainerGridLayout,
  ItemGridLayout,
  SpaceLayout,
} from "../../../layouts";
import { RHFTextField } from "../../../rhf";
import { Button } from "../../../buttons";
import { useDropdownFields } from "./useDropdownFields";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { CustomTypography } from "../../../custom-typography";
import { dropdownFieldsStyles } from "./DropdownFields.styles";

export const DropdownFields = (props: any) => {
  const { name } = props;
  const { fields, appendField, removeField, errorMessage } =
    useDropdownFields(props);

  return (
    <>
      {fields?.map((field: any, index: number) => (
        <SpaceLayout key={field?.id} top={1} bottom={1}>
          <ContainerGridLayout spacing={1}>
            <ItemGridLayout sm={index === 0 ? 12 : 11}>
              <RHFTextField
                name={`${name}.${index}.options`}
                placeholder="Dropdown Option"
                size="small"
              />
            </ItemGridLayout>
            {index !== 0 && (
              <ItemGridLayout sm={1}>
                <Button
                  size="small"
                  onClick={() => removeField(index)}
                  variant="outlined"
                  color="inherit"
                  sx={dropdownFieldsStyles?.buttonStyles}
                >
                  <RemoveCircleIcon />
                </Button>
              </ItemGridLayout>
            )}
          </ContainerGridLayout>
        </SpaceLayout>
      ))}
      {errorMessage && (
        <CustomTypography color="error.main" variant="subtitle2">
          {errorMessage}
        </CustomTypography>
      )}
      <SpaceLayout top={1}>
        <BoxLayout customStyles={dropdownFieldsStyles?.alignRight}>
          <Button
            size="small"
            onClick={appendField}
            variant="outlined"
            color="primary"
            sx={dropdownFieldsStyles?.buttonStyles}
          >
            <AddCircleIcon />
          </Button>
        </BoxLayout>
      </SpaceLayout>
    </>
  );
};

export default DropdownFields;
