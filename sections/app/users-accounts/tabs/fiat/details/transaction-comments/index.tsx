"use client";

import { Box, Typography } from "@mui/material";
import { BasicCard } from "@root/components";


const TransactionComments = () => {

    return (
        <BasicCard customStyles={{ height: "auto" }}>
            <Typography variant="textLgMedium" fontWeight={800}>Comments</Typography>
            <Box
                sx={{
                    mt: 2,
                    p: 1.25,
                    border: "1px solid",
                    borderRadius: "10px",
                    borderColor: "grayscale.300",
                    backgroundColor: "grayscale.100",
                    minHeight: "150px",
                }}
            >
                <Typography variant="textSmMedium">Your transaction is on hold. Kindly upload the required documents.</Typography>
            </Box>
        </BasicCard>
    );
};

export default TransactionComments;
