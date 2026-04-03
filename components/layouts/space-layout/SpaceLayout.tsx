import { BoxLayout } from "../box-layout";

export const SpaceLayout = (props: any) => {
  const { children, bottom = 0, top = 0, left = 0, right = 0 } = props;

  return (
    <BoxLayout
      customStyles={{
        marginBottom: bottom,
        marginTop: top,
        marginLeft: left,
        marginRight: right,
      }}
    >
      {children}
    </BoxLayout>
  );
};

export default SpaceLayout;
