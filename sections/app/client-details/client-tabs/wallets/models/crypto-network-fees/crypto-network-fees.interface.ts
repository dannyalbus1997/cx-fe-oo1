export interface CryptoNetworkFeesPropsI {
    open: boolean;
    onClose: () => void;
  }

  export type CryptoNetworkFeesFormValues = {
    feeProfile: { _id: string; label: string } | null;
    usdtFees: boolean;
    usdcFees: boolean;
    // USDT-specific (when usdtFees is true)
    usdtBaseFee: string;
    usdtPercentageFee: string;
    usdtMinimumFee: string;
    usdtMaximumFee: string;
    // USDC-specific (when usdcFees is true)
    usdcBaseFee: string;
    usdcPercentageFee: string;
    usdcMinimumFee: string;
    usdcMaximumFee: string;
  };
  