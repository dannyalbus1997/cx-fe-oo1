/**
 * Country-wise IBAN format: alpha2 code and expected length (without spaces).
 * Used for IBAN validation in beneficiary/add flow.
 */
export const IBAN_COUNTRY_LENGTH: Record<string, number> = {
  BE: 16, // Belgium - BE71 0961 2345 6769
  BG: 22, // Bulgaria - BG80 BNBG 9661 1020 3456 78
  CY: 28, // Cyprus - CY17 0020 0128 0000 0012 0052 7600
  DE: 22, // Germany - DE89 3704 0044 0532 0130 00
  EE: 20, // Estonia - EE38 2200 2210 2014 5685
  FR: 27, // France - FR14 2004 1010 0505 0001 3M02 606
  GB: 22, // United Kingdom - GB82 WEST 1234 5698 7654 32
  GR: 27, // Greece - GR16 0110 1250 0000 0001 2300 695
  IT: 27, // Italy - IT60 X054 2811 1010 0000 0123 456
  LV: 21, // Latvia - LV80 BANK 0000 4351 9500 1
  LT: 20, // Lithuania - LT12 1000 0111 0100 1000
  LU: 20, // Luxembourg - LU28 0019 4006 4475 0000
  MC: 27, // Monaco - MC58 1122 2000 0101 2345 6789 030
  SK: 24, // Slovakia - SK31 1200 0000 1987 4263 7541
  SI: 19, // Slovenia - SI56 1910 0000 0123 438
};

/** UK IBAN structure: GB + 2 check digits + 4 alpha + 14 digits */
export const IBAN_UK_PATTERN = /^GB\d{2}[A-Z]{4}\d{14}$/;

/**
 * Normalize IBAN: remove spaces and convert to upper case.
 */
export const normalizeIban = (value: string): string =>
  String(value || "").replace(/\s+/g, "").toUpperCase();

/**
 * Validate IBAN by country: length and (for GB) structure.
 * @param raw - IBAN without spaces, upper case
 * @param countryAlpha2 - Alpha2 country code (e.g. "DE", "IT")
 * @returns Error message or null if valid
 */
export const validateIbanByCountry = (
  raw: string,
  countryAlpha2: string
): string | null => {
  if (!/^[A-Z0-9]+$/.test(raw)) {
    return "IBAN must contain only letters and numbers";
  }
  if (raw.length < 15 || raw.length > 34) {
    return "IBAN length must be between 15 and 34 characters";
  }

  const code = countryAlpha2?.toUpperCase() || "";
  const expectedLength = code ? IBAN_COUNTRY_LENGTH[code] : undefined;

  if (expectedLength !== undefined) {
    if (raw.length !== expectedLength) {
      return `IBAN for ${code} must be exactly ${expectedLength} characters (without spaces)`;
    }
    // IBAN must start with country code
    if (!raw.startsWith(code)) {
      return `IBAN must start with country code ${code}`;
    }
    // UK: enforce structure GBnnBBBBSSSSSSAAAAAAAA
    if (code === "GB" && !IBAN_UK_PATTERN.test(raw)) {
      return "UK IBAN must follow: GBnnBBBBSSSSSSAAAAAAAA";
    }
  } else {
    // Unknown country: only generic length
    if (raw.length < 15 || raw.length > 34) {
      return "IBAN length must be between 15 and 34 characters";
    }
  }

  return null;
};
