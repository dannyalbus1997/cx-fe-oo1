"use client";

import { useGetTransactionsGraphDataQuery, useGetTransactionsWidgetsDataQuery } from "@root/services/app/transactions/transaction-api";



const useTransaction = () => {
    const { data: transactionsGraphData } = useGetTransactionsGraphDataQuery("transactions");
    const { data: transactionsWidgetsData } = useGetTransactionsWidgetsDataQuery("transactions");

    return {
        transactionsGraphData,
        transactionsWidgetsData,
    };
};

export default useTransaction;