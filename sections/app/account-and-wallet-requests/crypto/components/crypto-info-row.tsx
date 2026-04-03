"use client";

import { Box, useTheme } from "@mui/material";
import { CustomTypography } from "@root/components";

interface CryptoInfoRowProps {
    label: string;
    value: string | number | React.ReactNode;
}

export const CryptoInfoRow = ({ label, value }: CryptoInfoRowProps) => {
    const theme = useTheme();

    return (
        <Box
            display="flex"
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            flexDirection={{ xs: "column", sm: "row" }}
            py={0.5}
        >
            <CustomTypography variant="body2" color={theme.palette.grayscale[400]}>
                {label}
            </CustomTypography>
            <CustomTypography
                variant="subtitle2"
                fontWeight="500"
                color={theme.palette.grayscale[700]}
                textAlign={{ xs: "left", sm: "right" }}
            >
                {value}
            </CustomTypography>
        </Box>
    );
};
