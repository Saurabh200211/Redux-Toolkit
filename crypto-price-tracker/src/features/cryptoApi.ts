import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface CryptoResponse {
  [coinId: string]: {
    usd: number;
    usd_24h_change: number;
  };
}

export const cryptoApi = createApi({
  reducerPath: "cryptoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.coingecko.com/api/v3",
  }),
  endpoints: (builder) => ({
    getCryptoPrice: builder.query<
      CryptoResponse,
      { coinId: string; vsCurrency?: string }
    >({
      query: ({ coinId, vsCurrency = "usd" }) =>
        `/simple/price?ids=${coinId}&vs_currencies=${vsCurrency}&include_24hr_change=true`,
    }),
  }),
});

export const {  useGetCryptoPriceQuery } = cryptoApi;

