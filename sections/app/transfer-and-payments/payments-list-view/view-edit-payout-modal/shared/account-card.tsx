
import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { GBP, EUR } from "@root/images";
import { accountCardStyles } from "../styles";

const getFlagFromCurrencyCode = (currencyCode?: string | null): "UK" | "EU" =>
    currencyCode === "EUR" ? "EU" : "UK";

const flagImageStyle = { borderRadius: "50%", minWidth: 32, height: "auto" };

interface AccountCardProps {
    account: {
        accountNumber: string;
        swiftBic?: string;
        flag?: string;
    } | null;
    beneficiaryName?: string;
    currencyCode?: string | null;
}

export const AccountCard: React.FC<AccountCardProps> = ({ account, beneficiaryName, currencyCode }) => {
    const flag = currencyCode ? getFlagFromCurrencyCode(currencyCode) : (account?.flag ?? "UK");
    const flagImage = flag === "UK" ? GBP : EUR;

    const accountNumber = account?.accountNumber?.trim() || "N/A";
    const swiftBic = account?.swiftBic?.trim() || "N/A";

    const wrapSx = { wordBreak: "break-all" as const };

    return (
        <Stack direction="row" spacing={1} alignItems="center" sx={accountCardStyles}>
            <Image src={flagImage} alt={flag} width={32} height={32} style={flagImageStyle} />
            <Box sx={{ minWidth: 0, flex: 1, overflow: "hidden" }}>
                {!account ? (
                    <Typography variant="textSm" color="grayscale.500">N/A</Typography>
                ) : (
                    <>
                        <Typography variant="textSm" color="grayscale.800" sx={wrapSx}>
                            {beneficiaryName || accountNumber}
                        </Typography>
                        {beneficiaryName && (
                            <Typography variant="textXs" color="grayscale.500" component="span" display="block" sx={{ mt: 0.25, ...wrapSx }}>
                                {accountNumber}
                            </Typography>
                        )}
                        <Typography variant="textXs" color="grayscale.500" component="span" display="block" sx={{ mt: 0.25 }}>
                            {swiftBic}
                        </Typography>
                    </>
                )}
            </Box>
        </Stack>
    );
};
