import type { CompanyData } from "../account-information/account-information.interface";
import type { SectionData } from "./signup-questionnaire.interface";

export const getQuestionnaireData = (companyInfo?: CompanyData): SectionData[] => {
    // Convert any value to a displayable string
    const getValue = (value: any, fallback: string = "N/A"): string => {
        if (value == null) return fallback;
        if (typeof value === "string") return value;
        if (Array.isArray(value)) return value.length > 0 ? value.join(", ") : fallback;
        if (typeof value === "number" || typeof value === "boolean") return String(value);
        if (typeof value === "object") return fallback;
        return fallback;
    };

    // Extract and type-cast data sources
    const checklistData = companyInfo?.checklistData as Record<string, any> | null | undefined;
    const businessDetails = companyInfo?.businessDetails as Record<string, any> | string | null | undefined;
    const isBusinessDetailsObject = businessDetails && typeof businessDetails === "object";

    // Get value from businessDetails object property
    const getFromBusinessDetails = (prop: string): string | undefined => {
        if (!isBusinessDetailsObject) return undefined;
        const value = businessDetails[prop];
        return value != null ? getValue(value) : undefined;
    };

    // Get value with fallback priority: checklistData -> businessDetails -> fallback
    const getWithFallback = (key: string, fallback?: string): string => {
        const checklistValue = checklistData?.[key];
        if (checklistValue != null) return getValue(checklistValue);
        
        const businessValue = getFromBusinessDetails(key);
        if (businessValue) return businessValue;
        
        return fallback != null ? getValue(fallback) : "N/A";
    };

    return [
        {
            title: "Business Identity",
            description:
                "Provide your legal business information so we can verify your organisation and set up your account securely.",
            questions: [
                {
                    question: "1. Legal Name",
                    answer: getValue(companyInfo?.name),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "2. Trading Name",
                    answer: getValue(companyInfo?.tradingName),
                    gridSize: { xs: 12, sm: 6 },
                },
            ],
        },
        {
            title: "Contact Information",
            description:
                "Enter the details of the main person we should reach out to for account updates and verification.",
            questions: [
                {
                    question: "3. First Name",
                    answer: getValue(companyInfo?.primaryUser?.firstName),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "4. Last Name",
                    answer: getValue(companyInfo?.primaryUser?.lastName),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "5. Phone Number",
                    answer: getValue(companyInfo?.phone),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "6. Email",
                    answer: getValue(companyInfo?.primaryUser?.email || companyInfo?.email),
                    gridSize: { xs: 12, sm: 6 },
                },
            ],
        },
        {
            title: "Company Details",
            description:
                "Help us understand your organisation better by providing essential information about your business structure.",
            questions: [
                {
                    question: "7. Company website URL",
                    answer: getFromBusinessDetails("companyWebsiteUrl") ?? getValue(companyInfo?.website),
                    gridSize: { xs: 12, sm: 12 },
                },
                {
                    question: "8. What is the business registration number?",
                    answer: getValue(companyInfo?.registrationNumber),
                    gridSize: { xs: 12, sm: 12 },
                },
                {
                    question: "9. What is the official registered address of your entity?",
                    answer: getValue(companyInfo?.registeredAddress),
                    gridSize: { xs: 12, sm: 12 },
                },
                {
                    question: "10. Which country is the business incorporated?",
                    answer: getValue(companyInfo?.registeredCountry),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "11. Which industry is your business in?",
                    answer: getFromBusinessDetails("industry") ?? "N/A",
                    gridSize: { xs: 12, sm: 12 },
                },
                {
                    question: "12. What is your actual/estimated annual turnover?",
                    answer: getWithFallback("annualTurnover"),
                    gridSize: { xs: 12, sm: 6 },
                },
            ],
        },
        {
            title: "Expected Usage",
            description:
                "Tell us about your intended volume, services and financial workflows so we can tailor your experience accordingly.",
            questions: [
                {
                    question:
                        "13. Approximately what amount of your annual revenue do you expect to trade or settle through Cosmonyx services?",
                    answer: getWithFallback("expectedRevenueAmount"),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "14. What is average expected trade size?",
                    answer: getWithFallback("averageTradeSize"),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question:
                        "15. What is the expected frequency of your transactions with Cosmonyx?",
                    answer: getWithFallback("transactionFrequency"),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "16. What type of services are you interested in?",
                    answer: getWithFallback("interestedServices"),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question: "17. What are the main reasons for using our services?",
                    answer: (checklistData?.mainReasons != null ? getValue(checklistData.mainReasons) : getFromBusinessDetails("mainReasonsForUsingServices")) ?? "N/A",
                    gridSize: { xs: 12, sm: 6 },
                },
            ],
        },
        {
            title: "Compliance",
            description:
                "Provide the regulatory details needed to keep your account secure, compliant and aligned with industry standards.",
            questions: [
                {
                    question:
                        "18. Please provide a detailed description of your company's business activities",
                    answer: isBusinessDetailsObject 
                        ? getValue(businessDetails.businessActivitiesDescription)
                        : getValue(businessDetails),
                    gridSize: { xs: 12, sm: 12 },
                },
                {
                    question:
                        "19. What is the source of funds for your transactions with Cosmonyx?",
                    answer: getWithFallback("sourceOfFunds"),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question:
                        "20. Which countries does your business primarily operate in?",
                    answer: getFromBusinessDetails("countriesOfOperation") ?? getValue(companyInfo?.country),
                    gridSize: { xs: 12, sm: 6 },
                },
                {
                    question:
                        "21. Which countries will you be sending your crypto assets to?",
                    answer: (checklistData?.cryptoDestinationCountries != null ? getValue(checklistData.cryptoDestinationCountries) : getFromBusinessDetails("countriesForCryptoAssets")) ?? "N/A",
                    gridSize: { xs: 12, sm: 6 },
                },
            ],
        },
        {
            title: companyInfo?.registeredCountry || "Terms & Conditions",
            description:
                "Confirm your agreement to our terms, policies and data usage guidelines to finalise your account setup.",
            questions: [
                {
                    question: "22. Do you agree to our terms and conditions?",
                    answer: checklistData?.termsAccepted != null ? getValue(checklistData.termsAccepted) : (getFromBusinessDetails("agreeToTerms") ?? "N/A"),
                    gridSize: { xs: 12, sm: 6 },
                },
            ],
        },
    ];
};

