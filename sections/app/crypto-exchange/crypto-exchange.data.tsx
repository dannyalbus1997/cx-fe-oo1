/**
 * don't remove any comment
 */
import {
  BuyCrypto,
  // SellCrypto,
  // CryptoToCrypto,
} from "@root/images";
import type {
  ExchangeOption,
  FiatAccount,
  CryptoWallet,
  PurposeOption,
  UsageOption,
} from "./crypto-exchange.interface";

export const exchangeOptions: ExchangeOption[] = [
  {
    id: "buy",
    title: "Buy Crypto",
    subtitle: "Fiat to Crypto",
    icon: BuyCrypto,
  },
  // {
  //   id: "sell",
  //   title: "Sell Crypto",
  //   subtitle: "Crypto to Fiat",
  //   icon: SellCrypto,
  // },
  // {
  //   id: "crypto-to-crypto",
  //   title: "Crypto to Crypto",
  //   subtitle: "",
  //   icon: CryptoToCrypto,
  // },
];

export const fiatAccountOptions: FiatAccount[] = [
  {
    _id: "1",
    label: "88997712 - UK Faster - GBP",
    accountNumber: "88997712",
    type: "UK Faster",
    currency: "GBP",
    balance: "13,216.0000",
    flag: "🇬🇧",
  },
  {
    _id: "2",
    label: "88997713 - UK Faster - GBP",
    accountNumber: "88997713",
    type: "UK Faster",
    currency: "GBP",
    balance: "25,500.5000",
    flag: "🇬🇧",
  },
  {
    _id: "3",
    label: "88997714 - UK Faster - GBP",
    accountNumber: "88997714",
    type: "UK Faster",
    currency: "GBP",
    balance: "8,750.2500",
    flag: "🇬🇧",
  },
];

export const cryptoWalletOptions: CryptoWallet[] = [
  {
    _id: "1",
    label: "0xd9**7f5 - ERC20 - USDT",
    address: "0xd9**7f5",
    network: "ERC20",
    currency: "USDT",
    balance: "13,216.0000",
    icon: "T",
  },
  {
    _id: "2",
    label: "0xd9**7f5 - ERC20 - USDC",
    address: "0xd9**7f5",
    network: "ERC20",
    currency: "USDC",
    balance: "25,500.5000",
    icon: "$",
  },
  {
    _id: "3",
    label: "TGru**C2K - TRC20 - USDT",
    address: "TGru**C2K",
    network: "TRC20",
    currency: "USDT",
    balance: "8,750.2500",
    icon: "T",
  },
];

// Purpose options for Buy Crypto (Fiat to Crypto)
export const buyPurposeOptions: PurposeOption[] = [
  { _id: "1", label: "Personal Investment / Trading" },
  { _id: "2", label: "Business Payment(Supplier, Vendor, Contractor)" },
  { _id: "3", label: "International Transfer / Remittance" },
  { _id: "4", label: "OTC Trading" },
  { _id: "5", label: "Crypto Savings / Hedging" },
  { _id: "6", label: "DeFi Protocol Participation" },
  { _id: "7", label: "ICO / IDO Participation" },
  { _id: "8", label: "NFT Purchase" },
  { _id: "9", label: "Mining Operations" },
];

// Purpose options for Sell Crypto (Crypto to Fiat)
export const sellPurposeOptions: PurposeOption[] = [
  { _id: "1", label: "Realize gains / Take profit" },
  { _id: "2", label: "Cash out for personal expenses" },
  { _id: "3", label: "Business operational expenses" },
  { _id: "4", label: "Pay bills / Debt repayment" },
  { _id: "5", label: "Fiat savings / Emergency fund" },
  { _id: "6", label: "Regulatory / Tax obligations" },
  { _id: "7", label: "Portfolio Rebalancing" },
  { _id: "8", label: "Exit volatile market" },
  { _id: "9", label: "Property purchase / Major purchase" },
  { _id: "10", label: "Loan repayment" },
  { _id: "11", label: "Investment in traditional assets" },
  { _id: "12", label: "Other" },
];

// Purpose options for Crypto to Crypto
export const cryptoToCryptoPurposeOptions: PurposeOption[] = [
  { _id: "1", label: "Investment" },
  { _id: "2", label: "Trading / Arbitrage" },
  { _id: "3", label: "Hedging" },
  { _id: "4", label: "Staking / Yield" },
  { _id: "5", label: "Sending to Wallet" },
  { _id: "6", label: "Payment / Transfer" },
  { _id: "7", label: "Personal Use" },
  { _id: "8", label: "Other" },
];

// Usage options for Buy Crypto
export const buyUsageOptions: UsageOption[] = [
  { _id: "1", label: "Hold as Long-Term Investment" },
  { _id: "2", label: "Immediate Trading / Arbitrage" },
  { _id: "3", label: "Payment To Supplier / Vendor" },
  { _id: "4", label: "Transfer To Third Party (Family, Partner, Associate)" },
  { _id: "5", label: "Staking or Yield Farming" },
  { _id: "6", label: "DeFi Lending / Borrowing" },
  { _id: "7", label: "NFT Marketplace Activity" },
  { _id: "8", label: "ICO / IDO Subscription" },
];

// Usage options for Sell Crypto
export const sellUsageOptions: UsageOption[] = [
  { _id: "1", label: "Personal expenses / Daily living" },
  { _id: "2", label: "Business operational expenses" },
  { _id: "3", label: "Savings account / Emergency fund" },
  { _id: "4", label: "Investment in traditional assets (stocks, bonds)" },
  { _id: "5", label: "Property purchase / Real estate" },
  { _id: "6", label: "Debt repayment / Loan payment" },
  { _id: "7", label: "Tax payment / Regulatory compliance" },
  { _id: "8", label: "Transfer to another bank account" },
];

// Usage options for Crypto to Crypto
export const cryptoToCryptoUsageOptions: UsageOption[] = [
  { _id: "1", label: "Hold as investment" },
  { _id: "2", label: "Trade on exchange" },
  { _id: "3", label: "Send to another wallet" },
  { _id: "4", label: "Pay to someone" },
  { _id: "5", label: "Stake / Earn rewards" },
  { _id: "6", label: "Gambling / Gaming" },
  { _id: "7", label: "NFTs / Web3 use" },
  { _id: "8", label: "Donate" },
  { _id: "9", label: "Other" },
];

