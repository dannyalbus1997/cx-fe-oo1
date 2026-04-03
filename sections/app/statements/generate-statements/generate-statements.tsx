"use client";

import { Box, Typography } from "@mui/material";
import { CustomTable } from "@root/components";
import useGenerateStatements from "./use-generate-statements";
import { ExportStatementsActions } from "./export-statements";

const GenerateStatements = () => {
  const { statementData, transactions, columns, formatCurrency, exportStatementData } =
    useGenerateStatements();

  return (
    <Box sx={{ width: "100%", px: { xs: 1, sm: 2 } }}>
      <Box
        sx={{
          mb: { xs: 2, sm: 3, md: 2 },
          mt: { xs: 2, sm: 2, md: "20px" },
        }}
      >
        <Typography variant="xsBold" color="grayscale.800">
          Statement Generated
        </Typography>
        <br />
        <Typography color="grayscale.400" variant="textSm">
          Your statement is ready for download.
        </Typography>
      </Box>

      <Typography
        variant="xlMedium"
        color="text.secondary"
        sx={{
          mb: { xs: 2, sm: 3, md: "20px" },
        }}
      >
        Account Statement - {statementData.period}
      </Typography>

      <Box
        sx={{
          width: { xs: "100%", sm: "100%", md: "100%", lg: "1788px" },
          maxWidth: "100%",
          borderRadius: "16px",
          border: "1px solid #E0E0E0",
          padding: { xs: "12px", sm: "14px", md: "16px" },
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#FFFFFF",
          gap: { xs: "16px", sm: "24px", md: "32px" },
          opacity: 1,
          overflow: "scroll",
          mt: { xs: 1, sm: 2, md: "15px" },
          mx: { xs: "auto", lg: 0 },
          height: "55vh",
        }}
      >
        {/* Summary and Account Details Row */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {/* Summary Section */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="textLgBold" color="grayscale.950">
              Summary
            </Typography>

            <Box
             mt={1}
              sx={{
                borderRadius: "10px",
                border: "1px solid #E0E0E0",
                padding: "0px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  borderBottom: "1px solid #E0E0E0",
                  padding: { xs: "8px", sm: "10px" },
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Period:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {statementData.period}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  borderBottom: "1px solid #E0E0E0",
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Opening Balance:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {formatCurrency(
                    statementData.openingBalance,
                    statementData.currency,
                  )}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  borderBottom: "1px solid #E0E0E0",
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Total Money In:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {formatCurrency(
                    statementData.totalMoneyIn,
                    statementData.currency,
                  )}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  borderBottom: "1px solid #E0E0E0",
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Total Money Out:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {formatCurrency(
                    statementData.totalMoneyOut,
                    statementData.currency,
                  )}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Closing Balance:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {formatCurrency(
                    statementData.closingBalance,
                    statementData.currency,
                  )}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Account Details Section */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="textLgBold" color="grayscale.950">
              Account Details
            </Typography>

            <Box 
            mt={1}
              sx={{
                borderRadius: "10px",
                border: "1px solid #E0E0E0",
                padding: "0px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  borderBottom: "1px solid #E0E0E0",
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Account Number:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {statementData.accountNumber}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  borderBottom: "1px solid #E0E0E0",
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  SWIFT/BIC:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {statementData.swift}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  padding: { xs: "8px", sm: "10px" },
                  gap: { xs: 0.5, sm: 0 },
                }}
              >
                <Typography variant="textMd" color="grayscale.400">
                  Currency:
                </Typography>
                <Typography variant="textMdBold" color="grayscale.400">
                  {statementData.currency}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Transactions Section */}
        <Box sx={{ marginTop: { xs: "10px", sm: "8px", md: "12px" } }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: { xs: 1.5, sm: 2 },
            }}
          >
            <Typography
              sx={{
                
                fontWeight: 700,
                fontSize: { xs: "16px", sm: "17px", md: "18px" },
                lineHeight: "155%",
                letterSpacing: "-0.02em",
                color: "#00020E",
              }}
            >
              Transactions
            </Typography>
          </Box>

          <CustomTable
            columns={columns}
            data={transactions}
            isLoading={false}
            isError={false}
            isSuccess={true}
            isFetching={false}
            isPagination={false}
            tableContainerSX={{
              borderRadius: "10px",
              border: "1px solid #E0E0E0",
              boxShadow: "none",
            }}
          />
        </Box>
      </Box>
      {/* export statement component  */}
      <Box
        sx={{
          mt: { xs: 2, sm: 2, md: 3 },
          width: { xs: "100%", sm: "100%", md: "100%", lg: "1788px" },
          maxWidth: "100%",
          mx: { xs: "auto", lg: 0 },
          px: 0,
        }}
      >
        <ExportStatementsActions exportStatementData={exportStatementData} />
      </Box>
    </Box>
  );
};

export default GenerateStatements;
