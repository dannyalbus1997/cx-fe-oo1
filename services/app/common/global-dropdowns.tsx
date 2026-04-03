
import { API_ENDPOINTS } from '@root/constants/api-endpoints';
import { baseAPI } from '@services/base-api';

const globalDropdownsApi = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getAccountsDropdown: builder.query<
            any[],
            { limit?: number; offset?: number; meta?: boolean }
        >({
            query: ({ limit = 10, offset = 0, meta = true } = {}) => ({
                url: API_ENDPOINTS?.DROPDOWNS?.GET_ACCOUNTS,
                method: 'GET',
                params: { limit, offset, meta },
            }),
            transformResponse: (response: any) => response?.data?.records ?? [],
        }),
        getSendersAccountDropdown: builder.query({
            query: ({ params }: any) => ({
                url: API_ENDPOINTS?.DROPDOWNS?.GET_SENDER_ACCOUNTS,
                method: 'GET',
                params,
            }),
            transformResponse: (response: any) => response?.data?.records,
        }),
        getReceiverAccountsDropdown: builder.query({
            query: ({ params }: any) => ({
                url: API_ENDPOINTS?.DROPDOWNS?.GET_RECEIVERS_ACCOUNTS,
                method: 'GET',
                params,
            }),
            transformResponse: (response: any) => response?.data?.records,
        }),
        getBenificiariesDropdown: builder.query({
            query: ({ params }: any) => ({
                url: API_ENDPOINTS?.DROPDOWNS?.GET_BENEFICIARIES,
                method: 'GET',
                params,
            }),
            transformResponse: (response: any) => response?.data?.records,
        }),
        getPaymentMethodDropdown: builder.query({
            query: ({ params }: any) => ({
                url: API_ENDPOINTS?.DROPDOWNS?.GET_SERVICE_PROVIDER_LIST,
                method: 'GET',
                params,
            }),

            transformResponse: (response: any, meta: any, arg: any) => {
                const data = response?.data || response;
                const { serviceProviderName, currencyCode } = arg?.params || {};

                if (
                    !serviceProviderName ||
                    !currencyCode ||
                    !Array.isArray(data)
                ) {
                    return [];
                }

                const providerName = serviceProviderName.toLowerCase();
                const currency = currencyCode.toUpperCase();

                const provider = data.find(
                    (item: any) =>
                        item?.name?.toLowerCase() === providerName ||
                        item?.code?.toLowerCase() === providerName
                );

                if (!provider?.payments?.length) return [];

                const payment = provider.payments.find(
                    (p: any) => p?.code?.toUpperCase() === currency
                );

                if (!payment?.paymentMethods?.length) return [];

                return payment.paymentMethods.map((method: any) => ({
                    id: method?.id,
                    name: method?.name,
                    value: method?.id,
                    label: method?.name,
                }));
            },
        }),

        getServiceProvidserDropdown: builder.query({
            query: ({ params }: any) => ({
                url: API_ENDPOINTS?.DROPDOWNS?.GET_SERVICE_PROVIDER_LIST,
                method: 'GET',
                params,
            }),

             transformResponse: (response: any) => {
                const data = response?.data || response;

                if (!Array.isArray(data) || data.length === 0) {
                    return [];
                }

                return data.map((provider: any) => {
                    let providerId = provider?.id;
                    const providerCode = provider?.code?.toLowerCase();

                    if (providerCode === 'openpayd') {
                        providerId = 'de48babf-2929-49c1-8d79-7029bde663e1';
                    } else if (providerCode === 'clearjunction') {
                        providerId = 'c0ad390d-72fb-4594-945c-e84d36f97dc5';
                    }

                    return {
                        id: providerId,
                        name: provider?.name,
                        code: provider?.code,
                        value: providerId,
                        label: provider?.name,
                        payments: provider?.payments,
                    };
                });
            },
        }),

        getCurrenciesDropdown: builder.query({
            query: ({ params }: any = {}) => ({
                url: API_ENDPOINTS?.SHARE?.GET_CURRENCIES,
                method: 'GET',
                params,
            }),
            transformResponse: (response: any) => {
                const data = response?.data || [];
                if (!Array.isArray(data) || data.length === 0) {
                    return [];
                }
                return data
                    .filter((currency: any) => currency?.isActive !== false)
                    .map((currency: any) => ({
                        id: currency?.id,
                        _id: currency?.id,
                        code: currency?.code,
                        name: currency?.name,
                        symbol: currency?.symbol,
                        type: currency?.type,
                        label: `${currency?.code} - ${currency?.name}`,
                        value: currency?.code,
                    }));
            },
        }),

        getCountriesDropdown: builder.query({
            query: ({ params }: any = {}) => ({
                url: API_ENDPOINTS?.REFERENCE_DATA?.GET_COUNTRIES ?? API_ENDPOINTS?.SHARE?.GET_COUNTRIES,
                method: 'GET',
                params,
            }),
            transformResponse: (response: any) => {
                const data = response?.data || [];
                if (!Array.isArray(data) || data.length === 0) {
                    return [];
                }
                return data.map((country: any) => ({
                    id: country?.alpha2,
                    _id: country?.alpha2,
                    alpha2: country?.alpha2,
                    alpha3: country?.alpha3,
                    name: country?.name,
                    label: country?.name,
                    value: country?.alpha2,
                    isoCode: country?.alpha2,
                }));
            },
        }),
    }),
});

export const {
    useGetCountriesDropdownQuery,
    useGetAccountsDropdownQuery,
    useLazyGetAccountsDropdownQuery,
    useLazyGetSendersAccountDropdownQuery,
    useLazyGetReceiverAccountsDropdownQuery,
    useLazyGetBenificiariesDropdownQuery,
    useLazyGetPaymentMethodDropdownQuery,
    useLazyGetServiceProvidserDropdownQuery,
    useLazyGetCurrenciesDropdownQuery,
    useLazyGetCountriesDropdownQuery,
} = globalDropdownsApi;
