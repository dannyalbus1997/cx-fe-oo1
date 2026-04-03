"use client";

import { useGetTransactionsGraphDataQuery, useGetTransactionsWidgetsDataQuery } from "@root/services/app/transactions/transaction-api";



const useTransactionCrypto = () => {
    const { data: transactionsGraphData } = useGetTransactionsGraphDataQuery("transactions");
    const { data: transactionsWidgetsData } = useGetTransactionsWidgetsDataQuery("transactions");

    return {
        transactionsGraphData,
        transactionsWidgetsData,
    };
};

export default useTransactionCrypto;