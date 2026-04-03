export interface FeeField {
  label: string;
  name: string;
  value?: number;
}

export interface CommonFeeCardProps {
  title: string;
  fields: FeeField[];
  onChange?: (name: string, value: number) => void;
}
