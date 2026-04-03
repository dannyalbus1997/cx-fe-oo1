export const INVOICE_TYPE_OPTIONS = ["Onboarding Fee", "Monthly Fee"];

export const PARTNER_BANK_OPTIONS = ["Clear Junction", "Fuse", "Clear Bank"];

export const CURRENCY_OPTIONS = ["GBP", "USD", "EUR", "AED"];

// Mock client data - in real app, this would come from API
export interface ClientOption {
  id: string;
  fullName: string;
  email: string;
  accountType: string;
  country: string;
  address: string;
}

export const MOCK_CLIENTS: ClientOption[] = [
  {
    id: "1",
    fullName: "James Smith",
    email: "jamessmith@gmail.com",
    accountType: "Cooperate",
    country: "Canada",
    address: "Unit 27 Apartment 3A Maple Ridge Street Toronto ON M4B 1G7",
  },
  {
    id: "2",
    fullName: "Rainer Yaeger",
    email: "raineryaeger@gmail.com",
    accountType: "Individual",
    country: "United States",
    address: "123 Main Street New York NY 10001",
  },
  {
    id: "3",
    fullName: "Emma Watson",
    email: "emmawatson@gmail.com",
    accountType: "Cooperate",
    country: "United Kingdom",
    address: "456 Oxford Street London W1D 1BS",
  },
  {
    id: "4",
    fullName: "Oliver Queen",
    email: "oliverqueen@gmail.com",
    accountType: "Individual",
    country: "United States",
    address: "789 Starling City Starling 12345",
  },
];

export const MOCK_CLIENT_DATA: Record<
  string,
  {
    fullName: string;
    email: string;
    accountType: string;
    country: string;
    address: string;
  }
> = {
  "jamessmith@gmail.com": {
    fullName: "James Smith",
    email: "jamessmith@gmail.com",
    accountType: "Cooperate",
    country: "Canada",
    address: "Unit 27 Apartment 3A Maple Ridge Street Toronto ON M4B 1G7",
  },
  "raineryaeger@gmail.com": {
    fullName: "Rainer Yaeger",
    email: "raineryaeger@gmail.com",
    accountType: "Individual",
    country: "United States",
    address: "123 Main Street New York NY 10001",
  },
  "emmawatson@gmail.com": {
    fullName: "Emma Watson",
    email: "emmawatson@gmail.com",
    accountType: "Cooperate",
    country: "United Kingdom",
    address: "456 Oxford Street London W1D 1BS",
  },
  "oliverqueen@gmail.com": {
    fullName: "Oliver Queen",
    email: "oliverqueen@gmail.com",
    accountType: "Individual",
    country: "United States",
    address: "789 Starling City Starling 12345",
  },
};
