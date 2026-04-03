import { yupResolver } from "@hookform/resolvers/yup";
import { paths } from "@root/path";
import {
  useEmailExistsMutation,
  useGetInviteDetailsQuery,
  useSignUpMutation,
} from "@root/services/auth-api";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as Yup from "yup";

export interface InviteDetailsResponse {
  data: {
    firstName: string;
    lastName: string;
    email: string;
  };
  message: string;
  errors: any;
}

// Create validation schema function that accepts the debounced emailExists mutation trigger
const validationSchema = Yup.object().shape({
  legalName: Yup.string().required("Required"),
  tradingName: Yup.string().optional(),

  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  phone: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  companyWebsiteUrl: Yup.string()
    .trim()
    .url("Invalid URL it should be like https://www.example.com")
    .required("Required"),
  businessRegistrationNumber: Yup.string().required("Required"),
  registeredAddress: Yup.string().required("Required"),
  countryOfIncorporation: Yup.array()
    .of(Yup.mixed())
    .min(1, "Please select at least one country")
    .required("Required"),
  industry: Yup.string().required("Industry is required"),
  annualTurnover: Yup.string().required("Required"),

  annualRevenueTradeAmount: Yup.string().required("Required"),
  averageTradeSize: Yup.string().required("Required"),
  transactionFrequency: Yup.string().required("Required"),
  servicesInterested: Yup.array()
    .of(Yup.string())
    .min(1, "Please select at least one service")
    .required("Required"),
  mainReasonsForService: Yup.array()
    .of(Yup.string())
    .min(1, "Please select at least one reason")
    .required("Required"),

  businessActivitiesDescription: Yup.string().required("Required"),
  sourceOfFunds: Yup.string().required("Required"),
  primaryOperatingCountries: Yup.array()
    .of(Yup.mixed())
    .min(1, "Please select at least one country")
    .required("Required"),
  // cryptoAssetDestinationCountries: Yup.array()
  //   .of(Yup.mixed())
  //   .min(1, "Please select at least one country")
  //   .required("Required"),

  agreeToTerms: Yup.boolean().oneOf([true], "Required").required("Required"),
});

export type SignupFormValues = {
  legalName: string;
  tradingName: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  companyWebsiteUrl: string;
  businessRegistrationNumber: string;
  registeredAddress: string;
  countryOfIncorporation: any[];
  industry: string;
  annualTurnover: string;
  annualRevenueTradeAmount: string;
  averageTradeSize: string;
  transactionFrequency: string;
  servicesInterested: string[];
  mainReasonsForService: string[];
  businessActivitiesDescription: string;
  sourceOfFunds: string;
  primaryOperatingCountries: any[];
  cryptoAssetDestinationCountries: any[];
  agreeToTerms: boolean;
};

export const defaultValues: SignupFormValues = {
  legalName: "",
  tradingName: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  companyWebsiteUrl: "",
  businessRegistrationNumber: "",
  registeredAddress: "",
  countryOfIncorporation: [],
  industry: "",
  annualTurnover: "",
  annualRevenueTradeAmount: "",
  averageTradeSize: "",
  transactionFrequency: "",
  servicesInterested: [],
  mainReasonsForService: [],
  businessActivitiesDescription: "",
  sourceOfFunds: "",
  primaryOperatingCountries: [],
  cryptoAssetDestinationCountries: [],
  agreeToTerms: false,
};

const getFieldsForStep = (step: number): (keyof typeof defaultValues)[] => {
  switch (step) {
    case 0:
      return [
        "legalName",
        "tradingName",
        "firstName",
        "lastName",
        "phone",
        "email",
      ];
    case 1:
      return [
        "companyWebsiteUrl",
        "businessRegistrationNumber",
        "registeredAddress",
        "countryOfIncorporation",
        "industry",
        "annualTurnover",
      ];
    case 2:
      return [
        "annualRevenueTradeAmount",
        "averageTradeSize",
        "transactionFrequency",
        "servicesInterested",
        "mainReasonsForService",
      ];
    case 3:
      return [
        "businessActivitiesDescription",
        "sourceOfFunds",
        "primaryOperatingCountries",
        "cryptoAssetDestinationCountries",
        "agreeToTerms",
      ];

    default:
      return [];
  }
};

export const useSignup = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const inviteToken = searchParams.get("inviteToken");
const isInviteSignup = Boolean(inviteToken);
  // Fetch invite details when inviteToken is present in URL
  const { data: inviteData } = useGetInviteDetailsQuery(inviteToken!, {
    skip: !inviteToken,
  });
  // API mutation hooks
  const [signUp, { isLoading, error }] = useSignUpMutation();
  const [checkEmailExists, { isLoading: isEmailExistsLoading }] =
    useEmailExistsMutation();

  /* ---------------- EMAIL CHECK (STEP 0 ONLY) ---------------- */

  // Store all form values in a ref to preserve them across unmounts
  const formValuesRef = useRef<SignupFormValues>(defaultValues);

  const methods = useForm<SignupFormValues>({
    resolver: yupResolver(validationSchema) as any,
    defaultValues,
    mode: "onChange",
    shouldUnregister: false,
    shouldFocusError: false,
  });

  const { handleSubmit, trigger, getValues, setValue, watch, setError, reset } =
    methods;

  const validateEmailUniqueness = useCallback(async () => {
    const email = getValues("email");
    if (!email) return true;

    try {
      const res = await checkEmailExists({ email }).unwrap();
      if (res?.data?.exists) {
        setError("email", { message: "Email already exists" });
        return false;
      }
      return true;
    } catch {
      return true;
    }
  }, [checkEmailExists, getValues, setError]);

  // Helper function to preserve all form values
  const preserveAllValues = () => {
    const currentValues = getValues();
    formValuesRef.current = {
      ...formValuesRef.current,
      ...(currentValues as Partial<SignupFormValues>),
    };

    (Object.keys(defaultValues) as Array<keyof SignupFormValues>).forEach(
      (field) => {
        const value = currentValues[field];
        setValue(field, value !== undefined ? value : defaultValues[field], {
          shouldDirty: false,
          shouldValidate: false,
        });
      },
    );
  };

  // Helper function to restore preserved values
  const restorePreservedValues = useCallback(() => {
    (Object.keys(defaultValues) as Array<keyof SignupFormValues>).forEach(
      (field) => {
        const preservedValue = formValuesRef.current[field];
        if (preservedValue !== undefined) {
          setValue(field, preservedValue, {
            shouldDirty: false,
            shouldValidate: false,
          });
        }
      },
    );
  }, [setValue]);

  // Watch form values and update ref when any field changes
  useEffect(() => {
    const subscription = watch((value) => {
      if (value) {
        formValuesRef.current = {
          ...formValuesRef.current,
          ...(value as Partial<SignupFormValues>),
        };
      }
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Restore preserved values when step changes
  useEffect(() => {
    restorePreservedValues();
  }, [activeStep, restorePreservedValues]);

  // Prefill form with invite data when available
  useEffect(() => {
    if (inviteData?.data) {
      const { firstName, lastName, email } = inviteData.data;
      const currentValues = getValues();
      const newValues = {
        ...currentValues,
        firstName: firstName || currentValues.firstName,
        lastName: lastName || currentValues.lastName,
        email: email || currentValues.email,
      };

      reset(newValues, {
        keepDefaultValues: true,
        keepDirty: true,
      });

      formValuesRef.current = { ...formValuesRef.current, ...newValues };
    }
  }, [inviteData, reset, getValues]);

  const handleNext = async () => {
    const fieldsToValidate = getFieldsForStep(activeStep);
    const isValid = await trigger(fieldsToValidate);
    // Email check ONLY on step 0
    if (activeStep === 0) {
      const emailValid = await validateEmailUniqueness();
      if (!emailValid) return;
    }
    if (isValid) {
      preserveAllValues();
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    preserveAllValues();
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const onSubmit = async (data: SignupFormValues) => {
    const completeData: SignupFormValues = { ...data };

    // Helper function to extract country name from country object
    const getCountryName = (country: any): string => {
      if (!country) return "";
      if (typeof country === "string") return country;
      return country?.name || "";
    };

    // Helper function to convert array of values to array of strings
    // For strings: returns array of strings as-is
    // For country objects: extracts country names
    const toArray = (value: any): string[] => {
      if (!value) return [];
      if (Array.isArray(value)) {
        return value.map((item) =>
          typeof item === "string" ? item : getCountryName(item),
        );
      }
      // Fallback for single values (shouldn't happen with multi-select, but just in case)
      if (typeof value === "object") {
        return [getCountryName(value)];
      }
      return [String(value)];
    };

    // Prepare payload according to the required structure
    const payload = {
      companyName: completeData.legalName || "",
      tradingName: completeData.tradingName || "",
      firstName: completeData.firstName || "",
      lastName: completeData.lastName || "",
      phone: completeData.phone || "",
      email: completeData.email || "",
      registrationNumber: completeData.businessRegistrationNumber || "",
      businessDetails: {
        industry: completeData.industry || "",
        annualTurnover: completeData.annualTurnover || "",
        expectedRevenueAmount: completeData.annualRevenueTradeAmount || "",
        averageTradeSize: completeData.averageTradeSize || "",
        transactionFrequency: completeData.transactionFrequency || "",
        interestedServices: toArray(completeData.servicesInterested),
        mainReasonsForUsingServices: toArray(
          completeData.mainReasonsForService,
        ),
        businessActivitiesDescription:
          completeData.businessActivitiesDescription || "",
        sourceOfFunds: completeData.sourceOfFunds || "",
        countriesOfOperation: toArray(completeData.primaryOperatingCountries),
        countriesForCryptoAssets: toArray(
          completeData.cryptoAssetDestinationCountries,
        ),
        agreeToTerms: completeData.agreeToTerms || false,
      },
      address: completeData.registeredAddress || "",
      country: completeData.countryOfIncorporation?.length
        ? getCountryName(completeData.countryOfIncorporation[0])
        : "",
      website: completeData.companyWebsiteUrl || "",
    };

    try {
      await signUp(payload).unwrap();
      setIsSubmitted(true);
      toast.success("Signup form submitted successfully");
      toast.success("Please check your email for verification");
      setTimeout(() => {
        router.push(`${paths.auth.checkYourEmail}?email=${completeData.email}`);
      }, 3000);
    } catch (err: any) {
      toast.error(
        err?.data?.message || err?.message || "Failed to submit signup form",
      );
      router.push(paths.auth.signup);
    }
  };

  return {
    methods,
    activeStep,
    isSubmitted,
    isLoading,
    isEmailExistsLoading,
    error,
    isInviteSignup,
    handleNext,
    handleBack,
    onSubmit: handleSubmit(onSubmit),
  };
};
