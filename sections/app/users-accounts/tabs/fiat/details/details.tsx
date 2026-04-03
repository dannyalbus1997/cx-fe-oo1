"use client";
import { motion } from "framer-motion";
import { ContainerGridLayout, CustomTypography, ItemGridLayout, ChipStatus } from "@root/components";
import { extractShortId } from "@root/utils/helper/strings";
import TransactionComments from "./transaction-comments";
import { TransactionDetails } from "./transaction-details";
import TransactionDocuments from "./transaction-documents";
import useDetails from "./use-details";


const Details = () => {
    const { transactionDetails, isDetailsLoading, containerVariants, itemVariants, formatStatus } = useDetails();

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <ContainerGridLayout spacing={2} customStyles={{ mt: 2 }}>
                    <ItemGridLayout xs={12}>
                        <CustomTypography variant={"xlBold"}>
                            {extractShortId(transactionDetails?.data?.transactionId)}
                        </CustomTypography>
                        <ChipStatus
                            label={formatStatus(transactionDetails?.data?.status)}
                            type="warning"
                            isCapital={false}
                        />
                    </ItemGridLayout>
                    <ItemGridLayout xs={12} sm={12} md={6}>
                        <TransactionDetails
                            transactionDetails={transactionDetails}
                            isLoading={isDetailsLoading}
                        />
                    </ItemGridLayout>
                    <ItemGridLayout xs={12} sm={12} md={6}>
                        <TransactionComments />
                        <TransactionDocuments />
                    </ItemGridLayout>
                </ContainerGridLayout>
            </motion.div>
        </motion.div>
    );
};

export default Details;
