export interface FeePlanCardProps {
  serviceProvider: string;
  currencyCode: string;
  fee: {
    name: string;
    value?: number;
  };
  onChange?: (name: string, value: number) => void;
  disabled?: boolean;
}
