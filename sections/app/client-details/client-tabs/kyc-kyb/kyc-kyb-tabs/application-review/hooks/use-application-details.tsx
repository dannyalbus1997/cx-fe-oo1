"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { PrimaryContactFormData } from "../data/application-details.data";
import {
  companyInformationValidationSchema,
  primaryContactValidationSchema,
  nationalityOptions,
  genderOptions,
  countryOptions,
  regulatoryAuthorityOptions,
} from "../data/application-details.data";
import {
  useGetCompanyByIdQuery,
  useUpdateCompanyDetailsMutation,
} from "@root/services/app/accounts-api/accounts-api";
import {
  useGetUserByIdQuery,
  useUpdatePrimaryContactMutation,
} from "@root/services/users-api";
import toast from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import { useGetCountriesDropdownQuery } from "@root/services/app/common/global-dropdowns";

// ───────────────────────── helpers ─────────────────────────
 
const removeEmpty = (obj: any): any => {
  if (!obj || typeof obj !== "object") return obj;
  const result: any = {};
  Object.entries(obj).forEach(([key, value]) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nested = removeEmpty(value);
      if (nested && Object.keys(nested).length > 0) {
        result[key] = nested;
      }
    } else if (value !== "" && value !== null && value !== undefined) {
      result[key] = value;
    }
  });
  return result;
};

const toDateOrNull = (
  value: string | Date | null | undefined,
): Date | null => {
  if (value == null) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

type CountryOptionItem = {
  id?: string;
  _id?: string;
  alpha2?: string;
  alpha3?: string;
  name?: string;
  label?: string;
  value?: string;
  isoCode?: string;
};

const getCountryOptionFromCode = (
  code?: string,
  countries: CountryOptionItem[] = [],
): CountryOptionItem | null => {
  if (!code) return null;
  const normalized = code.trim().toUpperCase();

  const found = countries.find(
    (country) =>
      country?.alpha3?.toUpperCase() === normalized ||
      country?.alpha2?.toUpperCase() === normalized ||
      country?.value?.toUpperCase() === normalized ||
      country?._id?.toUpperCase() === normalized ||
      country?.name?.toUpperCase() === normalized ||
      country?.label?.toUpperCase() === normalized,
  );

  if (found) {
    return {
      _id: found._id ?? normalized,
      id: found.id ?? found._id ?? normalized,
      alpha2: found.alpha2 ?? normalized,
      isoCode: found.isoCode ?? normalized,
      value: found.value ?? normalized,
      label: found.label ?? found.name ?? normalized,
      name: found.name ?? found.label ?? normalized,
      alpha3: found.alpha3,
    };
  }

  return {
    _id: normalized,
    id: normalized,
    alpha2: normalized,
    alpha3 : normalized,
    isoCode: normalized,
    value: normalized,
    label: normalized,
    name: normalized,
  };
};

const toCountryOption = (value: string | undefined, countries: CountryOptionItem[] = []) =>
  getCountryOptionFromCode(value, countries);

const toIncorporatedCountryOption = (
  value: string | undefined,
  countries: CountryOptionItem[] = [],
) => getCountryOptionFromCode(value, countries);

const toRegulatoryOption = (value: string | undefined) =>
  value
    ? regulatoryAuthorityOptions.find((o) => o.label === value) ?? {
        _id: value,
        label: value,
      }
    : null;

// ───────────────────────── main hook ─────────────────────────

export const useApplicationDetails = (sumsubData: any, sumsubRunKey?: number) => {
  const [isPrimaryContactEditMode, setIsPrimaryContactEditMode] =
    useState(false);
  const [isCompanyInformationEditMode, setIsCompanyInformationEditMode] =
    useState(false);
  const [ignoreExistingSumsubForCompany, setIgnoreExistingSumsubForCompany] =
    useState(true);

  const companyInformationSumsubData = sumsubData?.data;

  const searchParams = useSearchParams();
  const clientId = searchParams.get("clientId");

  const { data: companyDetails } = useGetCompanyByIdQuery(clientId as string);
  const companyInfo = companyDetails?.data;

  const { data: userData } = useGetUserByIdQuery(
    companyDetails?.data?.primaryUser?.id as string,
    {
      skip: !companyDetails?.data?.primaryUser?.id,
    },
  );

  const [updateCompanyDetailsMutation] = useUpdateCompanyDetailsMutation();

  const [
    updatePrimaryContactMutation,
    { isLoading: isPrimaryContactSubmitLoading },
  ] = useUpdatePrimaryContactMutation();

  const { data: countryOptionsData } = useGetCountriesDropdownQuery({});

  // Primary Contact Form
  const primaryContactMethods = useForm<PrimaryContactFormData>({
    resolver: yupResolver(primaryContactValidationSchema),
    defaultValues: {
      title: "",
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      dateOfBirth: null,
      gender: null,
      nationality: null,
      addressOne: "",
      addressTwo: "",
      city: "",
      state: "",
      zipPostCode: "",
      residenceCountry: null,
    },
  });

  useEffect(() => {
    const userDataObj = userData?.data || userData;
    if (!userDataObj?.id) return;

    const data = userDataObj;

    const nationalityValue = data?.nationality;
    const nationalityOption =
      nationalityOptions.find((opt) => opt.label === nationalityValue) ||
      (nationalityValue
        ? { _id: nationalityValue, label: nationalityValue }
        : null);

    const countryValue = data?.addressInformation?.residenceCountry;
    const residenceCountryOption =
      getCountryOptionFromCode(countryValue, countryOptionsData ?? []) ||
      countryOptions.find((opt) => opt.label === countryValue) ||
      (countryValue ? { _id: countryValue, label: countryValue } : null);

    const genderValue = data?.gender;
    const genderOption =
      genderOptions.find((opt) => opt.label === genderValue) ||
      (genderValue ? { _id: genderValue, label: genderValue } : null);

    primaryContactMethods.reset({
      ...primaryContactMethods.getValues(),
      title: data.title || "",
      firstName: data.firstName || "",
      middleName: data.middleName || "",
      lastName: data.lastName || "",
      email: data.email || "",
      phoneNumber: data.phone || "",
      dateOfBirth: data.dateOfBirth || null,
      gender: genderOption,
      nationality: nationalityOption,
      addressOne: data?.addressInformation?.addressOne || "",
      addressTwo: data?.addressInformation?.addressTwo || "",
      city: data?.addressInformation?.city || "",
      state: data?.addressInformation?.state || "",
      zipPostCode: data?.addressInformation?.zip || "",
      residenceCountry: residenceCountryOption,
    });
  }, [userData, primaryContactMethods, companyDetails, countryOptionsData]);



  
  // Company Information Form
  const companyInformationMethods = useForm<any>({
    resolver: yupResolver(companyInformationValidationSchema),
    defaultValues: {
      companyName: "",
      incorporatedCountry: null,
      registrationNumber: "",
      registrationDate: null,
      expiryDate: null,
      phone: "",
      email: "", 
      website: "",
      fullLegalAddress: "",
      registeredAddress: "",
      registeredCity: "",
      registeredState: "",
      registeredZipPostCode: "",
      registeredCountry: null,
      industrySectors: "",
      businessDescriptions: "",
      purposeOfAccount: "",
      countryRegulatoryAuthority: null,
      regulatoryLicenseNumber: null,
      licenseNumber: "",
      regulatoryAuthority: "",
      taxCountry: null,
      taxNumber: "",
    },
  });

  const lastAppliedSumsubRunKeyRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    // parent ne "Get Sumsub Data" se naya run trigger kiya ho to,
    // Sumsub override dobara allow karo (sirf tab jab runKey > 0 ho)
    if (
      typeof sumsubRunKey === "number" &&
      sumsubRunKey > 0 &&
      sumsubRunKey !== lastAppliedSumsubRunKeyRef.current
    ) {
      lastAppliedSumsubRunKeyRef.current = sumsubRunKey;
      setIgnoreExistingSumsubForCompany(false);
    }

    // 1) SOURCE: backend companyInfo
    const apiCompanyFromBackend = companyInfo ?? {};

    // 2) SOURCE: Sumsub → same shape as companyInfo
    const effectiveSumsubSource = ignoreExistingSumsubForCompany
      ? null
      : companyInformationSumsubData;

    const rawApiCompanyFromSumsub = effectiveSumsubSource
      ? {
          name: effectiveSumsubSource?.fixedInfo?.companyInfo?.companyName,
          country: effectiveSumsubSource.fixedInfo?.companyInfo?.country,
          registeredCountry: effectiveSumsubSource.fixedInfo?.companyInfo?.address?.country,
          email: effectiveSumsubSource?.fixedInfo?.companyInfo?.email,
          phone: effectiveSumsubSource?.fixedInfo?.companyInfo?.phone,
          registrationNumber:
            effectiveSumsubSource?.fixedInfo?.companyInfo?.registrationNumber,
          registrationDate:
            effectiveSumsubSource?.fixedInfo?.companyInfo?.incorporatedOn ??
            effectiveSumsubSource?.registrationDate,
          expiryDate:
            effectiveSumsubSource?.fixedInfo?.companyInfo?.expiryDate ??
            effectiveSumsubSource?.expiryDate,
          website: effectiveSumsubSource?.fixedInfo?.companyInfo?.website,
          address: effectiveSumsubSource?.fixedInfo?.companyInfo?.legalAddress,
          registeredAddress:
            effectiveSumsubSource?.fixedInfo?.companyInfo?.postalAddress,
          city: effectiveSumsubSource?.fixedInfo?.companyInfo?.address?.town,
          state: effectiveSumsubSource?.fixedInfo?.companyInfo?.address?.state,
          zip: effectiveSumsubSource?.fixedInfo?.companyInfo?.address?.postCode,
          taxCountry: effectiveSumsubSource?.fixedInfo?.companyInfo?.country,
          taxNumber: effectiveSumsubSource?.fixedInfo?.companyInfo?.taxId,
          businessDetails: {
            industry: effectiveSumsubSource.industrySectors,
            businessDescriptions: effectiveSumsubSource.businessDescriptions,
            purposeOfAccount: effectiveSumsubSource.purposeOfAccount,
          },
          regulatoryDetails: {
            countryRegulatoryAuthority:
              effectiveSumsubSource.countryRegulatoryAuthority,
            regulatoryLicenseNumber:
              effectiveSumsubSource.regulatoryLicenseNumber,
            licenseNumber: effectiveSumsubSource.licenseNumber,
            regulatoryAuthority:
              effectiveSumsubSource.regulatoryAuthority,
          },
        }
      : {};

    const apiCompanyFromSumsub = removeEmpty(rawApiCompanyFromSumsub);

    // 3) MERGE: backend base, Sumsub overrides when present
    const hasSumsubData =
      apiCompanyFromSumsub && Object.keys(apiCompanyFromSumsub).length > 0;
    const hasBackendData =
      apiCompanyFromBackend && Object.keys(apiCompanyFromBackend).length > 0;

    // dono empty → kuch mat karo
    if (!hasSumsubData && !hasBackendData) return;

    const apiCompany = {
      ...(apiCompanyFromBackend || {}),
      ...(hasSumsubData ? apiCompanyFromSumsub : {}),
      businessDetails: {
        ...(apiCompanyFromBackend?.businessDetails || {}),
        ...(hasSumsubData ? apiCompanyFromSumsub.businessDetails || {} : {}),
      },
      regulatoryDetails: {
        ...(apiCompanyFromBackend?.regulatoryDetails || {}),
        ...(hasSumsubData ? apiCompanyFromSumsub.regulatoryDetails || {} : {}),
      },
    };

    // 4) dropdown options
    const taxCountryOption = toCountryOption(apiCompany.taxCountry, countryOptionsData ?? []);
    const countryRegulatoryAuthorityOption = toRegulatoryOption(
      apiCompany.regulatoryDetails?.countryRegulatoryAuthority
    );
    const regulatoryLicenseNumberOption = toRegulatoryOption(
      apiCompany.regulatoryDetails?.regulatoryLicenseNumber
    );

    // 5) final values
    const nextValues = {
      ...companyInformationMethods.getValues(),
      companyName: apiCompany.name ?? "",
      incorporatedCountry: toIncorporatedCountryOption(apiCompany.country, countryOptionsData ?? []),
      email: apiCompany.email ?? "",
      phone: apiCompany.phone ?? "",
      registrationNumber: apiCompany.registrationNumber ?? "",
      registrationDate: toDateOrNull(apiCompany.registrationDate) ?? null,
      expiryDate: toDateOrNull(apiCompany.expiryDate) ?? null,
      companyPhoneNumber: apiCompany.phone ?? "",
      website: apiCompany.website ?? "",
      fullLegalAddress: apiCompany.address ?? "",
      registeredAddress: apiCompany.registeredAddress ?? "",
      registeredCity: apiCompany.city ?? "",
      registeredState: apiCompany.state ?? "",
      registeredZipPostCode: apiCompany.zip != null ? String(apiCompany.zip) : "",
      registeredCountry: toIncorporatedCountryOption(apiCompany.registeredCountry, countryOptionsData ?? []),
      taxCountry: taxCountryOption,
      taxNumber: apiCompany.taxNumber ?? "",
      industrySectors: apiCompany.businessDetails?.industry ?? "",
      businessDescriptions: apiCompany.businessDetails?.businessDescriptions ?? "",
      purposeOfAccount: apiCompany.businessDetails?.purposeOfAccount ?? "",
      countryRegulatoryAuthority: countryRegulatoryAuthorityOption,
      regulatoryLicenseNumber: regulatoryLicenseNumberOption,
      licenseNumber: apiCompany.regulatoryDetails?.licenseNumber ?? "",
      regulatoryAuthority: apiCompany.regulatoryDetails?.regulatoryAuthority ?? "",
    };

    // ─── 6) APPLY: form ko reset karke company info se fill karo ─────────────
    companyInformationMethods.reset(nextValues);
  }, [
    companyInfo,
    companyInformationSumsubData,
    companyInformationMethods,
    countryOptionsData,
    ignoreExistingSumsubForCompany,
    sumsubRunKey,
  ]);

  const handlePrimaryContactSubmit = async (data: any) => {
    try {
      const payload = {
        id: companyDetails?.data?.primaryUser?.id,
        title: data.title,
        firstName: data.firstName,
        middleName: data.middleName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phoneNumber,
        dateOfBirth: data.dateOfBirth,
        gender: data?.gender?.label,
        nationality: data?.nationality?.label,
        addressInformation: {
          addressOne: data.addressOne,
          addressTwo: data.addressTwo,
          city: data.city,
          state: data.state,
          zip: data.zipPostCode,
          residenceCountry: data?.residenceCountry?.label,
        },
      };
      const response = await updatePrimaryContactMutation(payload).unwrap();
      toast.success(
        response?.data?.message || "Primary contact updated successfully"
      );
      setIsPrimaryContactEditMode(false);
    } catch (error) {
      toast.error(
        (error as any)?.data?.message ?? "Failed to update primary contact"
      );
    }
  };

  const handleCompanyInformationSubmit = async (data: any) => {
    try {
      const payload = {
        id: companyDetails?.data?.id,
        companyName: data.companyName,
        email: data.email,
        phone: data.phone,
        incorporatedCountry:
          data?.incorporatedCountry?.alpha3 || data?.incorporatedCountry?.alpha2,
        registrationNumber: data.registrationNumber,
        registrationDate: data.registrationDate,
        expiryDate: data.expiryDate,
        website: data.website,
        fullLegalAddress: data.fullLegalAddress,
        registeredAddress: data.registeredAddress,
        registeredCity: data.registeredCity,
        registeredState: data.registeredState,
        zip: data.registeredZipPostCode,
        registeredCountry:
          data?.registeredCountry?.alpha3 || data?.registeredCountry?.alpha2,
        businessDetails: {
          industry: data.industrySectors, 
          businessDescriptions: data.businessDescriptions,
          purposeOfAccount: data.purposeOfAccount,
        },
        regulatoryDetails: {
          countryRegulatoryAuthority: data?.countryRegulatoryAuthority?.label || data?.countryRegulatoryAuthority,
          regulatoryLicenseNumber: data?.regulatoryLicenseNumber?.label || data?.regulatoryLicenseNumber,
          licenseNumber: data.licenseNumber,
          regulatoryAuthority: data.regulatoryAuthority,
        },
        taxCountry:
          data?.taxCountry?.alpha3 || data?.taxCountry?.alpha2,
        taxNumber: data.taxNumber,
      };
      const response = await updateCompanyDetailsMutation(payload).unwrap();
      toast.success(
        response?.data?.message || response?.message || "Company information updated successfully"
      );
      // Abhi user ne manual edit save kiya hai, is snapshot ke liye backend ko prefer karo
      setIgnoreExistingSumsubForCompany(true);
      setIsCompanyInformationEditMode(false);
    } catch (error) {
      toast.error(
        (error as any)?.data?.message || 
        (error as any)?.message || 
        "Failed to update company information"
      );
    }
  };

  const handlePrimaryContactCancel = () => {
    primaryContactMethods.reset();
    setIsPrimaryContactEditMode(false);
  };

  const handleCompanyInformationCancel = () => {
    companyInformationMethods.reset();
    setIsCompanyInformationEditMode(false);
  };

  const handlePrimaryContactEdit = () => {
    setIsPrimaryContactEditMode(true);
  };

  const handleCompanyInformationEdit = () => {
    setIsCompanyInformationEditMode(true);
  };

  return {
    primaryContactMethods,
    companyInformationMethods,
    handlePrimaryContactSubmit,
    handleCompanyInformationSubmit,
    handlePrimaryContactCancel,
    handleCompanyInformationCancel,
    isPrimaryContactEditMode,
    isCompanyInformationEditMode,
    isPrimaryContactSubmitLoading,
    handlePrimaryContactEdit,
    handleCompanyInformationEdit,
  };
};
