"use client";
import { BoxLayout, ContainerGridLayout, ItemGridLayout } from "../../layouts";
import { tableSkeletonStyles } from "./TableSkeleton.styles";
import { CustomSkeleton } from "../custom-skeleton";

export const TableSkeleton = (props: any) => {
  const {
    length = 4,
    sm = 12,
    md = sm,
    lg = md,
    xl = lg,
    isFormLoader = false,
  } = props;

  return (
    <ContainerGridLayout
      customStyles={tableSkeletonStyles.gridContainer}
      spacing={2}
    >
      {Array.from({ length })?.map((item: any, id: any) => (
        <ItemGridLayout
          key={item ?? `skeleton+${id}`}
          sm={sm}
          md={md}
          lg={lg}
          xl={xl}
        >
          {isFormLoader && <CustomSkeleton height={20} width={"30%"} />}
          <BoxLayout customStyles={tableSkeletonStyles.skeletonBorderBox}>
            <CustomSkeleton
              height={md !== 12 && !isFormLoader ? 80 : 30}
              width={"100%"}
            />
          </BoxLayout>
        </ItemGridLayout>
      ))}
    </ContainerGridLayout>
  );
};

export default TableSkeleton;
