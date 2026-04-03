import React from "react";
import { Box, useTheme } from "@mui/material";
import { CustomTypography } from "@root/components";

interface FiatInfoRowProps {
    label: string;
    value: React.ReactNode;
}

export const FiatInfoRow = ({ label, value }: FiatInfoRowProps) => {
    const theme = useTheme();

    return (
        <Box
            display="flex"
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            flexDirection={{ xs: "column", sm: "row" }}
            py={0.5}
            gap={1}
        >
            <CustomTypography variant="body2" color={theme.palette.grayscale[400]}>
                {label}{": "}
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
