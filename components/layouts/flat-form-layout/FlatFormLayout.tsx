import { Box } from "@mui/material";
import { FlatFromLayoutPropsI } from "../layouts.interface";

export const FlatFormLayout = (props: FlatFromLayoutPropsI) => {
  const {
    formFieldsList = [],
    disabled,
    children,
    keyField = "_id",
    spacing = 2,
  } = props;

  if (!formFieldsList?.length) return null;

  return (
    <>
      {formFieldsList?.map((form: any) => (
        <Box
          key={form?.[keyField] ?? form?.id}
          sx={{ my: spacing, ...form?.customStyles }}
        >
          <form.component
            {...form?.componentProps}
            size={"small"}
            disabled={form?.componentProps?.disabled || disabled}
          />
        </Box>
      ))}
      {children}
    </>
  );
};

export default FlatFormLayout;
