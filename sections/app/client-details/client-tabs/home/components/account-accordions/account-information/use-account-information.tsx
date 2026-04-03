import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Country } from "country-state-city";
import type { CompanyData } from "./account-information.interface";

export const useAccountInformation = (companyInfo?: CompanyData) => {
  const accountInfoMethods = useForm({
    defaultValues: {
      email: "",
      countryCode: "",
      phoneNumber: "",
      firstName: "",
      lastName: "",
      address: "",
      zipCode: "",
      country: null,
    },
  });

  const { reset } = accountInfoMethods;

  useEffect(() => {
    if (companyInfo) {
      let countryObject = null;
      if (companyInfo.country) {
        const allCountries = Country.getAllCountries();
        countryObject = allCountries.find(
          (c) => c.name.toLowerCase() === companyInfo.country?.toLowerCase()
        ) || null;
      }

      reset({
        email: companyInfo.email || "",
        countryCode: "",
        phoneNumber: companyInfo.phone || "",
        firstName: companyInfo.primaryUser?.firstName || "",
        lastName: companyInfo.primaryUser?.lastName || "",
        address: companyInfo.address || "",
        zipCode: companyInfo.zip || "",
        country: countryObject as any,
      });
    }
  }, [companyInfo, reset]);

  return {
    accountInfoMethods,
  };
};

