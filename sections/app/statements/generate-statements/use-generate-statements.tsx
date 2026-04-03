"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type {
  StatementData,
  Transaction,
} from "./generate-statements-interface";
import { useGetStatementQuery } from "@root/services/app/statements/statements";

const useGenerateStatements = () => {
  const searchParams = useSearchParams();

  const account = searchParams.get("account");
  const period = searchParams.get("period");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  // Call backend GET /statement when we have required params
  const { data: statementApiData } = useGetStatementQuery(
    {
      accountId: account ?? "",
      startDate: startDate ?? "",
      endDate: endDate ?? "",
    },
    {
      skip: !account || !startDate || !endDate,
    } as any,
  );

  // Format currency
  const formatCurrency = (amount: number, currency: string = "GBP") => {
    // Validate currency code - must be a non-empty string and valid ISO 4217 code
    const validCurrency = currency && currency.trim() && currency !== "---" 
      ? currency.trim().toUpperCase() 
      : "GBP";
    
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: validCurrency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  // Map API summary + accountDetails to StatementData
  const statementData: StatementData = useMemo(
    () => {
      const apiSummary = (statementApiData as any)?.summary;
      const apiAccountDetails = (statementApiData as any)?.accountDetails;
      const apiPeriod = apiSummary?.period;

      const getPeriodDisplay = (): string => {
        if (apiPeriod?.startDate && apiPeriod?.endDate) {
          const start = new Date(apiPeriod.startDate);
          const end = new Date(apiPeriod.endDate);
          return `${start.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })} to ${end.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}`;
        }
        if (startDate && endDate) {
          const start = new Date(startDate);
          const end = new Date(endDate);
          return `${start.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })} to ${end.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}`;
        }
        if (period) {
          const periodMap: { [key: string]: string } = {
            "current-month": "Current Month",
            "last-month": "Last Month",
            "3-months": "3 Months",
            "6-months": "6 Months",
            "current-year": "Current Year",
          };
          return periodMap[period] || period;
        }
        return "---";
      };

      // Extract currency with proper fallback
      const currencyValue = 
        apiAccountDetails?.currency || 
        account?.split(" - ")[2] || 
        "GBP";
      
      // Ensure currency is valid (not empty or "---")
      const validCurrency = currencyValue && currencyValue.trim() && currencyValue !== "---"
        ? currencyValue.trim().toUpperCase()
        : "GBP";

      return {
        accountNumber:
          apiAccountDetails?.accountNumber ||
          account?.split(" - ")[0] ||
          "",
        swift: apiAccountDetails?.swiftBic || "----",
        currency: validCurrency,
        openingBalance: apiSummary?.openingBalance ?? 0,
        totalMoneyIn: apiSummary?.totalMoneyIn ?? 0,
        totalMoneyOut: apiSummary?.totalMoneyOut ?? 0,
        closingBalance: apiSummary?.closingBalance ?? 0,
        period: getPeriodDisplay(),
      };
    },
    [account, period, startDate, endDate, statementApiData],
  );

  // Map API transactions to table rows
  const transactions: Transaction[] = useMemo(
    () => {
      const apiTransactions = (statementApiData as any)?.transactions ?? [];

      return apiTransactions.map((t: any, index: number) => ({
        created: t.created
          ? new Date(t.created).toLocaleString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })
          : "",
        tranId: t._id ?? `TX-${index + 1}`,
        transferType: t.transferType ?? "",
        description: t.description ?? "",
        moneyIn: t.moneyIn ?? null,
        moneyOut: t.moneyOut ?? null,
        balance: t.balance ?? 0,
      }));
    },
    [statementApiData],
  );

  // Define columns for transactions table
  const columns = useMemo(
    () => [
      {
        id: "created",
        accessorFn: (row: Transaction) => row.created,
        header: "Created",
        cell: (info: any) => info.getValue() as string,
        isSortable: true,
      },
      {
        id: "tranId",
        accessorFn: (row: Transaction) => row.tranId,
        header: "Tran. ID",
        cell: (info: any) => info.getValue() as string,
        isSortable: true,
      },
      {
        id: "transferType",
        accessorFn: (row: Transaction) => row.transferType,
        header: "Transfer Type",
        cell: (info: any) => info.getValue() as string,
        isSortable: true,
      },
      {
        id: "description",
        accessorFn: (row: Transaction) => row.description,
        header: "Description",
        cell: (info: any) => info.getValue() as string,
        isSortable: true,
      },
      {
        id: "moneyIn",
        accessorFn: (row: Transaction) => row.moneyIn,
        header: "Money In",
        cell: (info: any) => {
          const value = info.getValue();
          return value ? formatCurrency(value, statementData.currency) : "";
        },
        isSortable: true,
      },
      {
        id: "moneyOut",
        accessorFn: (row: Transaction) => row.moneyOut,
        header: "Money Out",
        cell: (info: any) => {
          const value = info.getValue();
          return value
            ? `-${formatCurrency(value, statementData.currency)}`
            : "";
        },
        isSortable: true,
      },
      {
        id: "balance",
        accessorFn: (row: Transaction) => row.balance,
        header: "Balance",
        cell: (info: any) =>
          formatCurrency(info.getValue() as number, statementData.currency),
        isSortable: true,
      },
    ],
    [statementData.currency],
  );

  // Transform data for export functions (PDF, Excel, CSV)
  const exportStatementData = useMemo(() => {
    const apiSummary = (statementApiData as any)?.summary;
    const apiAccountDetails = (statementApiData as any)?.accountDetails;
    const apiPeriod = apiSummary?.period;

    // Get period dates
    const getPeriodDates = () => {
      if (apiPeriod?.startDate && apiPeriod?.endDate) {
        const start = new Date(apiPeriod.startDate);
        const end = new Date(apiPeriod.endDate);
        return {
          from: start.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          to: end.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        };
      }
      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        return {
          from: start.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          to: end.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        };
      }
      return { from: "---", to: "---" };
    };

    // Extract currency
    const currencyValue =
      apiAccountDetails?.currency ||
      account?.split(" - ")[2] ||
      "GBP";
    const validCurrency =
      currencyValue && currencyValue.trim() && currencyValue !== "---"
        ? currencyValue.trim().toUpperCase()
        : "GBP";

    // Extract company name from account string (format: "accountNumber - friendlyName - currency")
    const companyName =
      account?.split(" - ")[1] ||
      apiAccountDetails?.companyName ||
      apiAccountDetails?.friendlyName ||
      "---";

    // Transform transactions for export
    const apiTransactions = (statementApiData as any)?.transactions ?? [];
    const exportTransactions = apiTransactions.map((t: any, index: number) => {
      const createdDate = t.created
        ? new Date(t.created).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        : "";

      return {
        created: createdDate,
        tranId: t._id ?? `TX-${index + 1}`,
        transferType: t.transferType ?? "",
        description: t.description ?? "",
        moneyIn: t.moneyIn
          ? formatCurrency(t.moneyIn, validCurrency)
          : formatCurrency(0, validCurrency),
        moneyOut: t.moneyOut
          ? `-${formatCurrency(t.moneyOut, validCurrency)}`
          : formatCurrency(0, validCurrency),
        balance: formatCurrency(t.balance ?? 0, validCurrency),
      };
    });

    return {
      period: getPeriodDates(),
      openingBalance: formatCurrency(
        apiSummary?.openingBalance ?? 0,
        validCurrency,
      ),
      totalMoneyIn: formatCurrency(
        apiSummary?.totalMoneyIn ?? 0,
        validCurrency,
      ),
      totalMoneyOut: formatCurrency(
        apiSummary?.totalMoneyOut ?? 0,
        validCurrency,
      ),
      closingBalance: formatCurrency(
        apiSummary?.closingBalance ?? 0,
        validCurrency,
      ),
      accountNumber:
        apiAccountDetails?.accountNumber ||
        account?.split(" - ")[0] ||
        "",
      swiftBic: apiAccountDetails?.swiftBic || "----",
      currency: validCurrency,
      companyName: companyName,
      transactions: exportTransactions,
    };
  }, [
    account,
    startDate,
    endDate,
    statementApiData,
    formatCurrency,
  ]);

  return {
    account,
    period,
    startDate,
    endDate,
    statementData,
    transactions,
    columns,
    formatCurrency,
    exportStatementData,
  };
};

export default useGenerateStatements;
