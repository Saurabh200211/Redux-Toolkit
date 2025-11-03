import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export interface Repo {
id:number;
username:string;
descriptions:string;
}

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.github.com/users/" }),
  endpoints: (builder) => ({
    getUserRepos: builder.query<Repo[], string>({
      query: (username) => `/${username}/repos`,
    }),
  }),
});

export const { useGetUserReposQuery } = userApi;

