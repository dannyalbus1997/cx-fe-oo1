export interface AccountCard {
  id: string;
  flag: any;
  isSelected?: boolean;
  currencyCode: string;
  internalAccountId: string;
  availableBalance: string;
}

export interface FiatCardsProps {
  isLoading?: boolean;
  selectedCardId?: string;
  accountsData?: AccountCard[];
  onRequestAccountClick?: () => void;
  onCardClick?: (cardId: string) => void;
}

export interface RequestAccountModalPropsI {
  open: boolean;
  onClose: () => void;
  isLoading?: boolean;
}
