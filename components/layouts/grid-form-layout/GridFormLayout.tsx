import { ContainerGridLayout } from "../container-grid-layout";
import { ItemGridLayout } from "../item-grid-layout";
import { GridFromLayoutPropsI } from "../layouts.interface";

export const GridFormLayout = (props: GridFromLayoutPropsI) => {
  const {
    formFieldsList = [],
    spacing = 2,
    disabled,
    children,
    sm = 12,
    md = sm,
    lg = md,
    xl = lg,
    keyField = "_id",
  } = props;

  if (!formFieldsList?.length) return null;

  return (
    <ContainerGridLayout spacing={spacing}>
      {formFieldsList?.map((form: any) => (
        <ItemGridLayout
          xs={12}
          sm={form?.sm ?? sm}
          md={form?.md ?? form?.sm ?? md}
          lg={form?.lg ?? form?.md ?? form?.sm ?? lg}
          xl={form?.xl ?? form?.lg ?? form?.md ?? form?.sm ?? xl}
          key={form?.[keyField] ?? form?.id}
          customStyles={form?.gridSx}
        >
          <form.component
            {...form?.componentProps}
            size={"small"}
            disabled={form?.componentProps?.disabled || disabled}
          />
        </ItemGridLayout>
      ))}
      {children}
    </ContainerGridLayout>
  );
};

export default GridFormLayout;
