import { baseAPI } from "../../base-api";

// Interface for payment method
export interface PaymentMethod {
  id: string;
  name: string;
  slug?: string;
}

// Interface for payment methods by currency
export interface PaymentMethodsByCurrency {
  code: string;
  paymentMethods: PaymentMethod[];
}

// Interface for service provider response
export interface ServiceProvider {
  id: any;
  name: string;
  code: string;
  payments: PaymentMethodsByCurrency[];
}

// Interface for service provider list response
export interface ServiceProviderListResponse {
  data: ServiceProvider[];
  message: string;
  errors: any;
}

export interface ServiceProviderPaymentMethodsResponse {
  data: {
    records: PaymentMethod[];
  };
  message: string;
  errors: any;
}

export const serviceProviderAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getServiceProviderList: builder.query<ServiceProviderListResponse, void>({
      query: () => ({
        url: "service-provider/list",
        method: "GET",
      }),
    }),

    getServiceProviderPaymentMethods: builder.query<
      ServiceProviderPaymentMethodsResponse,
      { params: { currencyCode: string } }
    >({
      query: ({ params }) => ({
        url: "service-provider/payment-methods",
        method: "GET",
        params,
      }),
    }),
  }),
});

export const {
  useGetServiceProviderListQuery,
  useLazyGetServiceProviderListQuery,
  useGetServiceProviderPaymentMethodsQuery,
} = serviceProviderAPI;

