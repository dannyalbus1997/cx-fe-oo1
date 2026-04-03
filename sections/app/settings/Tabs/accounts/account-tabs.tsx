"use client";
import { useMemo } from "react";
import { Box, CircularProgress, IconButton, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import {
  Document,
  Page,
  pdf,
  StyleSheet,
  Text,
  View,
  Image as PdfImage,
  Font,
} from "@react-pdf/renderer";
import { eurFlag, gbpFlag } from "@root/assets";

import CopyIcon from "@root/assets/common/copy-icon";
import DownloadIconNew from "@root/assets/common/download-icon-new";
import {
  useGetSettingsAccountsQuery,
  type AccountRecord,
} from "@root/services/app/settings/accounts/settings-accounts-api";
import { useSelector } from "@root/store";
import toast from "react-hot-toast";

Font.register({
  family: "Manrope",
  fonts: [
    {
      src: "https://cdn.jsdelivr.net/fontsource/fonts/manrope@latest/latin-400-normal.ttf",
      fontWeight: 400,
    },
    {
      src: "https://cdn.jsdelivr.net/fontsource/fonts/manrope@latest/latin-700-normal.ttf",
      fontWeight: 700,
    },
  ],
});

const CURRENCY_FLAG_MAP: Record<string, { src: string }> = {
  EUR: eurFlag,
  GBP: gbpFlag,
};

function getCurrencyFlag(currencyCode: string) {
  return CURRENCY_FLAG_MAP[currencyCode] ?? eurFlag;
}

function mapAccountRecordToCard(
  record: AccountRecord,
  accountHolderName: string,
  customerAddress: string,
) {
  return {
    id: record.id,
    accountHolderName: accountHolderName,
    customerAddress: customerAddress,
    accountNumber: record.internalAccountId,
    iban: record.iban,
    swiftBic: record.bic,
    bankName: record.serviceProvider?.name ?? "-",
    bankAddress: record.bankAddress ?? "",
    accountCreatedOn: record.createdAt ?? "-",
    currencyCode: record.currencyCode,
    currencyFlag: getCurrencyFlag(record.currencyCode),
    friendlyName: record.friendlyName,
  };
}

const pdfStyles = StyleSheet.create({
  page: {
    padding: 10,
    fontSize: 10,
    fontFamily: "Manrope",
    backgroundColor: "#F5F5F7",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    paddingBottom: 0,
  },
  cardInner: {
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    padding: 24,
  },
  headerRow: {
    flexDirection: "column",
    marginBottom: 16,
    backgroundColor: "#F2F5F9",
    padding: 16,
    borderRadius: 12,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  brandLogo: {
    marginRight: 6,
  },
  brand: {
    fontSize: 14,
    fontWeight: 700,
    color: "#111827",
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 4,
  },
  title: {
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 2,
  },
  dateText: {
    fontSize: 9,
    color: "#070C0A",
  },
  addressBlock: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  addressText: {
    fontSize: 9,
    color: "#070C0A",
    textAlign: "right",
    fontWeight: 400,
  },

  sectionheader: {
    fontSize: 10,
    fontWeight: 600,
    color: "#565656",
    marginBottom: 8,
  },
  sectionCard: {
    marginTop: 8,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: "#F2F5F9",
    borderRadius: 12,
    padding: 10,
  },
  section: {
    marginTop: 8,
    paddingTop: 12,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 550,
    marginBottom: 8,
    color: "#151F29",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  label: {
    fontSize: 9,
    color: "#6B7280",
  },
  value: {
    fontSize: 9,
    color: "#151F29",
    fontWeight: 500,
  },
  paragraph: {
    fontSize: 9,
    color: "#4B5563",
    lineHeight: 1.4,
  },
  footer: {
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 8,
    flexDirection: "column",
    gap: 4,
  },
  footerText: {
    fontSize: 10,
    color: "#070C0A",
    textAlign: "center",
    fontWeight: 400,
  },
  footerText2: {
    fontSize: 8,
    color: "#070C0A",
    textAlign: "center",
    fontWeight: 400,
    marginTop: 8,
  },
});

type AccountVerificationDetails = {
  accountHolderName?: string;
  customerAddress?: string;
  accountNumber?: string;
  currencyCode?: string;
  iban?: string;
  swiftBic?: string;
  bankName?: string;
  bankAddress?: string;
  accountCreatedOn?: string;
};

const generateAccountVerificationPdf: (
  details: AccountVerificationDetails,
) => Promise<void> = async (details) => {
  const {
    accountHolderName,
    customerAddress,
    accountNumber,
    currencyCode,
    iban,
    swiftBic,
    bankName,
    bankAddress,
    accountCreatedOn,
  } = details;

  const doc = (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        <View style={pdfStyles.card}>
          <View style={pdfStyles.cardInner}>
            <View style={pdfStyles.headerRow}>
              <View style={pdfStyles.brandRow}>
                <PdfImage
                  src="/mainLogo.png"
                  style={{ width: 18, height: 18, ...pdfStyles.brandLogo }}
                />
                <Text style={pdfStyles.brand}>Cosmonyx</Text>
              </View>
              <View style={pdfStyles.titleRow}>
                <View>
                  <Text style={pdfStyles.title}>
                    Account Verification Letter
                  </Text>
                  <Text style={pdfStyles.dateText}>December 3, 2025.</Text>
                </View>
                <View style={pdfStyles.addressBlock}>
                  <Text style={pdfStyles.addressText}>
                    Unit 27 Apartment 3A Maple Ridge
                  </Text>
                  <Text style={pdfStyles.addressText}>
                    Street Toronto ON M4B 1G7 Canada
                  </Text>
                </View>
              </View>
            </View>

            <View style={pdfStyles.sectionCard}>
              <Text style={pdfStyles.sectionheader}>Customer Details</Text>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Customer Name</Text>
                <Text style={pdfStyles.value}>{accountHolderName || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Customer Address</Text>
                <Text style={pdfStyles.value}>{customerAddress || "-"}</Text>
              </View>
            </View>

            <View style={pdfStyles.sectionCard}>
              <Text style={pdfStyles.sectionheader}>Account Details</Text>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Account Holder Name</Text>
                <Text style={pdfStyles.value}>{accountHolderName || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Currency</Text>
                <Text style={pdfStyles.value}>{currencyCode || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Account Number</Text>
                <Text style={pdfStyles.value}>{accountNumber || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>IBAN</Text>
                <Text style={pdfStyles.value}>{iban || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>SWIFT/BIC Code</Text>
                <Text style={pdfStyles.value}>{swiftBic || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Bank Name</Text>
                <Text style={pdfStyles.value}>{bankName || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Bank Address</Text>
                <Text style={pdfStyles.value}>{bankAddress || "-"}</Text>
              </View>
              <View style={pdfStyles.row}>
                <Text style={pdfStyles.label}>Account Created on</Text>
                <Text style={pdfStyles.value}>{accountCreatedOn || "-"}</Text>
              </View>
            </View>

            <View style={pdfStyles.section}>
              <Text style={pdfStyles.sectionTitle}>Instructions</Text>
              <Text style={pdfStyles.paragraph}>
                This verification letter is digitally produced and
                electronically verified by Cosmonyx. No physical signature is
                required for its validity.
              </Text>
            </View>

            <View style={pdfStyles.section}>
              <Text>Yours faithfully,</Text>
              <Text>Cosmonyx Team.</Text>
            </View>

            <View style={pdfStyles.footer}>
              <Text style={pdfStyles.footerText}>
                support@cosmonyx.co.uk | www.cosmonyx.co.uk
              </Text>
              <Text style={pdfStyles.footerText2}>
                Cosmonyx, incorporated in UAE (CD1900214), is Registered at 18
                26589, 85A, UAE. The company is duly registered as a Money
                Services Business with FINTRAC under registration number
                M22658799. Cosmonyx assumes no responsibility or liability for
                any errors or omissions in the content
              </Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );

  const blob = await pdf(doc).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `account-verification-${accountNumber || "letter"}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

function AccountTabs() {
  const { data, isLoading, isError } = useGetSettingsAccountsQuery({
    params: {
      limit: 10,
      offset: 0,
      meta: false,
    },
  });
  const user = useSelector((state: any) => state.auth.user);
  const accountHolderName = user?.firstName + " " + user?.lastName;

  const customerAddress =
    [
      user?.company?.addressInformation?.addressOne,
      user?.company?.addressInformation?.addressTwo,
      user?.company?.addressInformation?.city,
      user?.company?.addressInformation?.state,
      user?.company?.addressInformation?.zip,
    ]
      .filter(Boolean)
      .join(" ")
      .trim() || "-";

  const accounts = useMemo(() => {
    const records = data?.data?.records ?? [];
    return records.map((record: AccountRecord) =>
      mapAccountRecordToCard(record, accountHolderName, customerAddress),
    );
  }, [accountHolderName, customerAddress, data?.data?.records]);

  return (
    <Stack direction="column" gap={0.5} px={1} width="100%">
      <Typography variant="xsBold" color="grayscale.800">
        Account Information
      </Typography>
      <Typography variant="textMd" color="grayscale.500" mb={2}>
        View account detail.
      </Typography>
      {isLoading ? (
        <Stack alignItems="center" justifyContent="center" py={4}>
          <CircularProgress />
        </Stack>
      ) : isError ? (
        <Typography variant="textMd" color="error.main">
          Failed to load accounts. Please try again.
        </Typography>
      ) : !accounts.length ? (
        <Typography variant="textMd" color="grayscale.500">
          No accounts found.
        </Typography>
      ) : (
        <Stack direction="row" flexWrap="wrap" gap={2} width="100%">
          {accounts.map((item) => (
            <CommonCardMainComponent key={item.id} {...item} />
          ))}
        </Stack>
      )}
    </Stack>
  );
}

const CommonCardMainComponent = (props: any) => {
  const {
    accountHolderName,
    customerAddress,
    accountNumber,
    iban,
    swiftBic,
    bankName,
    bankAddress,
    accountCreatedOn,
    currencyCode,
    currencyFlag,
    friendlyName,
    downloadBtnProps,
  } = props;

  const handleDownloadClick = () => {
    void generateAccountVerificationPdf({
      accountHolderName,
      customerAddress,
      accountNumber,
      currencyCode,
      iban,
      swiftBic,
      bankName,
      bankAddress,
      accountCreatedOn,
    });
  };

  const handleCopyClick = async () => {
    const text = [
      `Account: ${friendlyName ?? currencyCode ?? "-"}`,
      `Account Number: ${accountNumber ?? "-"}`,
      `IBAN: ${iban ?? "-"}`,
      `Swift / BIC: ${swiftBic ?? "-"}`,
      `Bank: ${bankName ?? "-"}`,
      bankAddress ? `Bank Address: ${bankAddress}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }
  };

  return (
    <Stack
      sx={{
        backgroundColor: "background.paper",
        borderRadius: "16px",
        p: 2,
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
        maxWidth: "449px",
        width: "100%",
      }}
    >
      <Stack direction="column" gap={1.5} width="100%">
        <Stack direction="row" gap={1.5} alignItems="center" width="100%">
          <Box
            sx={{
              backgroundImage: `url(${currencyFlag?.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
            }}
          />
          <Typography variant="xsBold" color="text.primary" fontWeight={700}>
            {currencyCode ?? friendlyName ?? "-"}
          </Typography>
          <Stack
            direction="row"
            gap={1}
            alignItems="center"
            sx={{ ml: "auto" }}
          >
            <IconButton
              sx={{
                borderRadius: 2,
                padding: 1,
                width: "48px",
                height: "48px",
                border: "1px solid",
                borderColor: "grayscale.300",
                p: 2,
              }}
              onClick={handleCopyClick}
              aria-label="Copy account details"
            >
              <CopyIcon />
            </IconButton>
            <IconButton
              sx={{
                borderRadius: 2,
                padding: 1,
                width: "48px",
                height: "48px",
                border: "1px solid",
                borderColor: "grayscale.300",
                p: 2,
              }}
              onClick={handleDownloadClick}
              {...downloadBtnProps}
            >
              <DownloadIconNew />
            </IconButton>
          </Stack>
        </Stack>
        <Stack
          direction="column"
          gap={1}
          alignItems="flex-start"
          p={2}
          sx={{
            border: "1px solid",
            borderColor: "grayscale.300",
            borderRadius: "16px",
          }}
          width="100%"
        >
          <Stack
            direction="row"
            gap={1}
            alignItems="center"
            justifyContent="space-between"
            width="100%"
          >
            <Typography variant="textSm" color="grayscale.400">
              Account Number
            </Typography>
            <Typography variant="textSmMedium" color="grayscale.600">
              {accountNumber ?? "-"}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            gap={1}
            alignItems="center"
            justifyContent="space-between"
            width="100%"
          >
            <Typography variant="textSm" color="grayscale.400">
              Swift / BIC
            </Typography>
            <Typography variant="textSmMedium" color="grayscale.600">
              {swiftBic ?? "-"}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            gap={1}
            alignItems="center"
            justifyContent="space-between"
            width="100%"
          >
            <Typography variant="textSm" color="grayscale.400">
              Bank Address
            </Typography>
            <Typography variant="textSmMedium" color="grayscale.600">
              {bankAddress ?? "-"}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default AccountTabs;
