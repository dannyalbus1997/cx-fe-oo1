"use client";

import { useGetTransactionsDetailsByIdQuery } from "@root/services/app/users-accounts/users-accounts.api";
import { useSearchParams } from "next/navigation";
import {  type Variants } from "framer-motion";

const useDetails = () => {
    const searchParams = useSearchParams();
    const transactionId = searchParams.get("transactionId");

    const { data: transactionDetails, isLoading: isDetailsLoading } = useGetTransactionsDetailsByIdQuery({
        id: transactionId,
    }, { skip: !transactionId });

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: {
            opacity: 0,
            y: 20,
        },
        visible: {
            opacity: 1,
            y: 0,
        },
    };

    const formatStatus = (status: string | undefined): string => {
        if (!status) return "";
        const parts = status?.split("_");
        return parts?.map((word, index) => {
            if (index === 0 && word === word?.toUpperCase() && word?.length > 1) {
                return word;
            }
            return word?.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase();
        })?.join(" ");
    };



    return {
        containerVariants,
        itemVariants,
        formatStatus,
        transactionDetails,
        isDetailsLoading,
    };
};

export default useDetails;

