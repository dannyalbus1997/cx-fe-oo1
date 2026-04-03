import { BoxLayout, ItemGridLayout } from "../../layouts";
import { CustomSkeleton } from "../custom-skeleton";
import { itemSkeletonStyles } from "./ItemSkeleton.styles";

export const ItemSkeleton = (props: any) => {
  const {
    length = 4,
    sm = 6,
    md = 6,
    lg = 4,
    xl = 3,
    showSecondSkeleton = true,
    firstSkeleton,
    secondSkeleton,
  } = props;

  return (
    <>
      {Array.from({ length })?.map((item: any, id: number) => (
        <ItemGridLayout
          md={md}
          sm={sm}
          lg={lg}
          xl={xl}
          key={item ?? `skeleton+${id}`}
        >
          <BoxLayout customStyles={itemSkeletonStyles.skeletonBorderBox}>
            <CustomSkeleton
              width={firstSkeleton?.width}
              height={firstSkeleton?.height}
            />
            <br />
            {showSecondSkeleton && (
              <CustomSkeleton
                width={secondSkeleton?.width}
                height={secondSkeleton?.height}
              />
            )}
          </BoxLayout>
        </ItemGridLayout>
      ))}
    </>
  );
};

export default ItemSkeleton;
