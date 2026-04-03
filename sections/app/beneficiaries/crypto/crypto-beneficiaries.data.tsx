import type { CryptoBeneficiary } from "./crypto-beneficiary.interface";

export const cryptoBeneficiariesMock: CryptoBeneficiary[] = [
  {
    id: "beneficiary-1",
    name: "Alex James",
    wallets: [
      {
        id: "wallet-1",
        label: "Alex James",
        assetSymbol: "USDT",
        network: "TRC20 (Tron)",
        walletAddress: "FR625178456784654987897628",
        dateAdded: "2024-02-13",
      },
    ],
  },
  {
    id: "beneficiary-2",
    name: "Alex James",
    wallets: [
      {
        id: "wallet-2",
        label: "Alex James",
        assetSymbol: "USDT",
        network: "TRC20 (Tron)",
        walletAddress: "FR625178456784654987897628",
        dateAdded: "2024-02-13",
      },
    ],
  },
];

