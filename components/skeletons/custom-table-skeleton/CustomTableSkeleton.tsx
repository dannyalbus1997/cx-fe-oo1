import { Stack } from "@mui/material";
import { CustomSkeleton } from "../custom-skeleton";

export const CustomTableSkeleton = (props: any) => {
  const { length = 4 } = props;

  return (
    <Stack spacing={2} width="100%">
      {Array.from({ length })?.map((item: any, id: any) => (
        <CustomSkeleton
          sx={{
            backgroundColor: "grayscale.400",
          }}
          key={item ?? `skeleton+${id}`}
          width="100%"
        />
      ))}
    </Stack>
  );
};

export default CustomTableSkeleton;
