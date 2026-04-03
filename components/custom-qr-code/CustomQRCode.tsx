"use client";

import { BoxLayout } from "../layouts";
import { customQRCodeStyles } from "./CustomQRCode.styles";
import { useCustomQRCode } from "./useCustomQRCode";

export const CustomQRCode = (props: any) => {
  const {
    qrCodeValue,
    errorCorrectionLevel = "M",
    margin = 2,
    scale = 4,
    width = 130,
  } = props;

  const { Canvas, dark, light } = useCustomQRCode(props);

  return (
    <BoxLayout customStyles={customQRCodeStyles.qrCodeBorder}>
      <Canvas
        text={qrCodeValue}
        options={{
          errorCorrectionLevel,
          margin,
          scale,
          width,
          color: {
            dark,
            light,
          },
        }}
      />
    </BoxLayout>
  );
};

export default CustomQRCode;
