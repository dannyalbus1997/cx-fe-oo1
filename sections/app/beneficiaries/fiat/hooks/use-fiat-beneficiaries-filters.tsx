 "use client";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLazyGetBeneficiariesQuery, useGetBeneficiariesQuery } from "@root/services/app/beneficiaries/beneficiaries-api";
// import { transformBeneficiaries } from "../../utils/transform-beneficiaries";
import { transformBeneficiaries } from "../utils/transform-fiat-beneficiaries";
import type { GetBeneficiariesResponse } from "../fiat-beneficiaries-interface";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";

export const useBeneficiariesFilters = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoadingFilterOptions, setIsLoadingFilterOptions] = useState(false);
  const [beneficiaryNameOptions, setBeneficiaryNameOptions] = useState<Array<{ _id: string; label: string }>>([]);
  const [currencyOptions, setCurrencyOptions] = useState<Array<{ _id: string; label: string }>>([]);
  const [beneficiaryTypeOptions, setBeneficiaryTypeOptions] = useState<Array<{ _id: string; label: string }>>([]);

  const [pagination, setPagination] = useState({
    limit: 10,
    offset: 0,
  });

  const [searchValue, setSearchValue] = useState("");

  const [filters, setFilters] = useState<{
    beneficiaryId?: string;
    beneficiaryName?: string;
    type?: string;
    currencyCode?: string;
    paymentMethodSlug?: string;
    dateFrom?: string;
    dateTo?: string;
  }>({});

  const [fetchFilterOptions] = useLazyGetBeneficiariesQuery();

  const trimmedSearch = searchValue.trim();
  const trimmedBeneficiaryName = (filters?.beneficiaryName ?? "").trim();

  const searchTerm = (!filters.beneficiaryId || !filters.beneficiaryId.trim())
    ? (trimmedBeneficiaryName || trimmedSearch)
    : trimmedSearch;

  const effectiveLimit = pagination.limit;
  const effectiveOffset = pagination.offset;

  const queryParams: Record<string, any> = {
    limit: effectiveLimit,
    offset: effectiveOffset,
    ...(searchTerm && searchTerm.trim() && { search: searchTerm.trim() }),
    ...(filters.beneficiaryId && filters.beneficiaryId.trim() && { beneficiaryId: filters.beneficiaryId.trim() }),
    ...(filters.type && filters.type.trim() && { type: filters.type.trim().toUpperCase() }),
    ...(filters.currencyCode && filters.currencyCode.trim() && { currencyCode: filters.currencyCode.trim().toUpperCase() }),
    ...(filters.paymentMethodSlug && filters.paymentMethodSlug.trim() && { paymentMethodSlug: filters.paymentMethodSlug.trim() }),
    ...(filters.dateFrom && filters.dateFrom.trim() && { dateFrom: filters.dateFrom.trim() }),
    ...(filters.dateTo && filters.dateTo.trim() && { dateTo: filters.dateTo.trim() }),
  };

  const {
    data: beneficiariesResponse,
    isLoading: isLoadingBeneficiaries,
    isFetching: isFetchingBeneficiaries,
    isError: isErrorBeneficiaries,
    isSuccess: isSuccessBeneficiaries,
    refetch: refetchBeneficiaries,
  } = useGetBeneficiariesQuery(
    { params: queryParams },
    { refetchOnMountOrArgChange: true },
  );

  const transformedBeneficiariesRaw = transformBeneficiaries(beneficiariesResponse as GetBeneficiariesResponse | undefined);
  const transformedBeneficiaries = transformedBeneficiariesRaw;

  const methods = useForm({
    defaultValues: {
      beneficiaryName: null,
      beneficiaryType: null,
      currency: null,
      transferMethod: null,
      dateCreated: null,
    },
  });

  const fetchFilterOptionsFromAPI = async () => {
    setIsLoadingFilterOptions(true);
    try {
      const result = await fetchFilterOptions({
        params: { limit: 1000, offset: 0 },
      }).unwrap();
      const beneficiariesData = result?.data?.records ?? [];

      const beneficiaryOptions: Array<{ _id: string; label: string }> = [];
      const uniqueCurrencies = new Set<string>();
      const uniqueTypes = new Set<string>();

      beneficiariesData.forEach((beneficiary: any) => {
        const beneficiaryId = beneficiary?.id ?? beneficiary?._id ?? beneficiary?.beneficiaryId;
        if (!beneficiaryId) return;
        const beneficiaryType = (beneficiary?.type ?? beneficiary?.beneficiaryType ?? "").toLowerCase();
        const fullName =
          beneficiaryType === "corporate"
            ? beneficiary?.companyName ?? beneficiary?.friendlyName ?? beneficiary?.name ?? beneficiary?.beneficiaryName ?? ""
            : beneficiary?.firstName && beneficiary?.lastName
              ? `${beneficiary.firstName} ${beneficiary.lastName}`.trim()
              : beneficiary?.firstName ?? beneficiary?.lastName ?? beneficiary?.friendlyName ?? beneficiary?.name ?? beneficiary?.beneficiaryName ?? "";
        if (fullName) {
          beneficiaryOptions.push({ _id: String(beneficiaryId), label: fullName });
        }
        const typeRaw = beneficiary?.type ?? beneficiary?.beneficiaryType;
        if (typeRaw) uniqueTypes.add(String(typeRaw).toUpperCase());

        const accounts = beneficiary?.beneficiaryAccounts ?? [];
        accounts.forEach((account: any) => {
          const currencyCode = account?.currencyCode ? String(account.currencyCode).toUpperCase() : "";
          if (currencyCode) {
            uniqueCurrencies.add(currencyCode);
          }
        });
      });

      setBeneficiaryNameOptions(beneficiaryOptions);
      setCurrencyOptions(Array.from(uniqueCurrencies).sort().map((c) => ({ _id: c, label: c })));

      const typeLabel: Record<string, string> = { INDIVIDUAL: "Individual", COMPANY: "Corporate" };
      setBeneficiaryTypeOptions(
        Array.from(uniqueTypes)
          .sort()
          .map((t) => ({ _id: t, label: typeLabel[t] ?? t }))
      );
    } catch {
    } finally {
      setIsLoadingFilterOptions(false);
    }
  };

  // Derive currently selected currency code from the filter form
  const selectedCurrency: any = methods.watch("currency");
  const selectedCurrencyCode = useMemo(() => {
    if (!selectedCurrency) return "";
    if (typeof selectedCurrency === "string") return selectedCurrency.toUpperCase();
    const code = (selectedCurrency as any)?._id ?? (selectedCurrency as any)?.label;
    return code ? String(code).toUpperCase() : "";
  }, [selectedCurrency]);

  const { data: paymentMethodsResponse } = useGetServiceProviderPaymentMethodsQuery(
    { params: { currencyCode: selectedCurrencyCode } },
    { skip: !selectedCurrencyCode }
  );

  const apiTransferMethodOptions = useMemo(
    () =>
      paymentMethodsResponse?.data?.records?.map((pm: any) => ({
        _id: pm.slug || pm.name,
        label: pm.name,
      })) ?? [],
    [paymentMethodsResponse]
  );

  const apiTransferMethodOptionsByCurrency = useMemo(() => {
    const map = new Map<string, Array<{ _id: string; label: string }>>();
    if (selectedCurrencyCode) {
      map.set(selectedCurrencyCode, apiTransferMethodOptions);
    }
    return map;
  }, [selectedCurrencyCode, apiTransferMethodOptions]);

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
    fetchFilterOptionsFromAPI();
  };
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };
  const handleSearchChange = (value: string) => {
    setPagination((prev) => ({
      ...prev,
      offset: 0,
    }));
    setSearchValue(value);
  };
  const handleResetFilter = () => {
    setFilters({});
    setSearchValue("");
    setPagination((prev) => ({
      ...prev,
      offset: 0,
    }));
  };
  const handleApplyFilters = (newFilters: {
    beneficiaryId?: string;
    beneficiaryName?: string;
    type?: string;
    currencyCode?: string;
    transferMethod?: string;
    paymentMethodSlug?: string;
    dateFrom?: string;
    dateTo?: string;
  }) => {
    const finalFilters: typeof filters = {};
    if (newFilters.beneficiaryId?.trim()) finalFilters.beneficiaryId = newFilters.beneficiaryId.trim();
    if (newFilters.beneficiaryName?.trim() && !finalFilters.beneficiaryId) finalFilters.beneficiaryName = newFilters.beneficiaryName.trim();
    if (newFilters.type?.trim()) finalFilters.type = newFilters.type.trim().toUpperCase();
    if (newFilters.currencyCode?.trim()) finalFilters.currencyCode = newFilters.currencyCode.trim().toUpperCase();
    const slug = newFilters.paymentMethodSlug?.trim() ?? newFilters.transferMethod?.trim();
    if (slug) finalFilters.paymentMethodSlug = slug;
    if (newFilters.dateFrom?.trim()) finalFilters.dateFrom = newFilters.dateFrom.trim();
    if (newFilters.dateTo?.trim()) finalFilters.dateTo = newFilters.dateTo.trim();
    setFilters(finalFilters);
    if (finalFilters.beneficiaryId || finalFilters.beneficiaryName) setSearchValue("");
    setPagination((prev) => ({
      ...prev,
      offset: 0,
    }));
  };
  const totalPages = beneficiariesResponse?.data?.meta?.pages || 1;

  const currentPage = Math.floor(pagination.offset / pagination.limit) + 1;

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({
      ...prev,
      offset: (page - 1) * prev.limit,
    }));
  };
  return {
    isDrawerOpen,
    isLoadingFilterOptions,
    beneficiaryNameOptions,
    beneficiaryTypeOptions,
    currencyOptions,
    transferMethodOptions: apiTransferMethodOptions,
    transferMethodOptionsByCurrency: apiTransferMethodOptionsByCurrency,
    methods,
    handleOpenDrawer,
    handleCloseDrawer,
    searchValue,
    transformedBeneficiaries,
    isLoadingBeneficiaries,
    isFetchingBeneficiaries,
    isErrorBeneficiaries,
    isSuccessBeneficiaries,
    refetchBeneficiaries,
    handleSearchChange,
    handleResetFilter,
    handleApplyFilters,
    currentPage,
    totalPages,
    handlePageChange,
    pagination,
    setPagination,
  };
};
