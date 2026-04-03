import * as Yup from 'yup';

// Primary Contact Form Data Interface
export interface PrimaryContactFormData {
  title: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date | null;
  gender: { _id: string; label: string } | null;
  nationality: { _id: string; label: string } | null;
  addressOne: string;
  addressTwo: string;
  city: string;
  state: string;
  zipPostCode: string;
  residenceCountry: { _id: string; label: string } | null;
}

// Company Information Form Data Interface
export interface CompanyInformationFormData {
  companyName: string;
  incorporatedCountry:
    | { _id?: string; label?: string; name?: string; alpha2?: string; isoCode?: string }
    | null;
  registrationNumber: string;
  registrationDate: Date | null;
  expiryDate: Date | null;
  companyPhoneNumber: string;
  companyEmail: string;
  companyWebsite: string;
  fullLegalAddress: string;
  registeredAddress: string;
  registeredCity: string;
  registeredState: string;
  registeredZipPostCode: string;
  registeredCountry:
    | { _id?: string; label?: string; name?: string; alpha2?: string; isoCode?: string }
    | null;
  industrySectors: string;
  businessDescriptions: string;
  purposeOfAccount: string;
  countryRegulatoryAuthority: { _id: string; label: string } | null;
  regulatoryLicenseNumber: { _id: string; label: string } | null;
  licenseNumber: string;
  regulatoryAuthority: string;
  taxCountry: { _id: string; label: string } | null;
  taxNumber: string;
}

// Validation Schemas
export const primaryContactValidationSchema = Yup.object().shape({
  title: Yup.string().nullable(),
  firstName: Yup.string().nullable(),
  middleName: Yup.string().nullable(),
  lastName: Yup.string().nullable(),
  email: Yup.string().nullable(),
  phoneNumber: Yup.string().nullable(),
  dateOfBirth: Yup.date().nullable(),
  gender: Yup.object().nullable(),
  nationality: Yup.object().nullable(),
  addressOne: Yup.string().nullable(),
  addressTwo: Yup.string().nullable(),
  city: Yup.string().nullable(),
  state: Yup.string().nullable(),
  zipPostCode: Yup.string().nullable(),
  residenceCountry: Yup.object().nullable(),
}) as Yup.ObjectSchema<PrimaryContactFormData>;

export const companyInformationValidationSchema = Yup.object().shape({
  companyName: Yup.string().nullable(),
  incorporatedCountry: Yup.object().nullable(),
  registrationNumber: Yup.string().nullable(),
  registrationDate: Yup.date().nullable(),
  expiryDate: Yup.date().nullable(),
  companyPhoneNumber: Yup.string().nullable(),
  companyEmail: Yup.string().nullable(),
  companyWebsite: Yup.string().nullable(),
  fullLegalAddress: Yup.string().nullable(),
  registeredAddress: Yup.string().nullable(),
  registeredCity: Yup.string().nullable(),
  registeredState: Yup.string().nullable(),
  registeredZipPostCode: Yup.string().nullable(),
  registeredCountry: Yup.object().nullable(),
  industrySectors: Yup.string().nullable(),
  businessDescriptions: Yup.string().nullable(),
  purposeOfAccount: Yup.string().nullable(),
  countryRegulatoryAuthority: Yup.object().nullable(),
  regulatoryLicenseNumber: Yup.object().nullable(),
  licenseNumber: Yup.string().nullable(),
  regulatoryAuthority: Yup.string().nullable(),
  taxCountry: Yup.object().nullable(),
  taxNumber: Yup.string().nullable(),
}) as Yup.ObjectSchema<CompanyInformationFormData>;

// Dropdown Options
export const titleOptions = [
  { _id: '1', label: 'Mr' },
  { _id: '2', label: 'Mrs' },
  { _id: '3', label: 'Ms' },
  { _id: '4', label: 'Dr' },
];

export const genderOptions = [
  { _id: '1', label: 'Male' },
  { _id: '2', label: 'Female' },
  { _id: '3', label: 'Other' },
];

export const nationalityOptions = [
  { _id: '1', label: 'United States' },
  { _id: '2', label: 'UK' },
  { _id: '3', label: 'Canada' },
  { _id: '4', label: 'Australia' },
];

export const countryOptions = [
  { _id: '1', label: 'United States' },
  { _id: '2', label: 'UK' },
  { _id: '3', label: 'Canada' },
  { _id: '4', label: 'Australia' },
];

export const regulatoryAuthorityOptions = [
  { _id: '1', label: 'Authority 1' },
  { _id: '2', label: 'Authority 2' },
  { _id: '3', label: 'Authority 3' },
];


// shareHolders Table Data Interface
export interface BeneficiaryData {
  fullName: string;
  designation: string;
  share: string;
  occupation: string;
  dateOfBirth: string;
  registrationNumber: string;
  email: string;
  phone: string;
  country: string;
  nationality: string;
  address: string;
}

// Mock shareHolders Data
export const shareHoldersData: BeneficiaryData[] = [];

// shareHolders Table Columns
export const shareHoldersColumns = [
  {
    id: 'fullName',
    accessorFn: (row: any) => row.fullName,
    header: 'Full Name/Company Name',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'designation',
    accessorFn: (row: any) => row.designation,
    header: 'Designation',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'share',
    accessorFn: (row: any) => row.share,
    header: 'Share',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'occupation',
    accessorFn: (row: any) => row.occupation,
    header: 'Occupation',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'dateOfBirth',
    accessorFn: (row: any) => row.dateOfBirth,
    header: 'Date of Birth',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'registrationNumber',
    accessorFn: (row: any) => row.registrationNumber,
    header: 'Registration Number',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'email',
    accessorFn: (row: any) => row.email,
    header: 'Email',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'phone',
    accessorFn: (row: any) => row.phone,
    header: 'Phone',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'country',
    accessorFn: (row: any) => row.country,
    header: 'Country',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'nationality',
    accessorFn: (row: any) => row.nationality,
    header: 'Nationality',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'address',
    accessorFn: (row: any) => row.address,
    header: 'Address',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
];
