import axios, { AxiosRequestConfig } from "axios";

export interface FetchResponse<T> {
  count: number;
  next: string | null;
  results: T[];
}

const rawgApiKey = import.meta.env.VITE_RAWG_API_KEY;

if (!rawgApiKey) {
  console.error(
    "Missing VITE_RAWG_API_KEY. Set it in .env (local) or Vercel Environment Variables."
  );
}

const axiosInstance = axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: rawgApiKey,
  },
});

class ClientApi<T> {
  endPoint: string;

  constructor(endPoint: string) {
    this.endPoint = endPoint;
  }

  getAll = (config: AxiosRequestConfig) =>
    axiosInstance
      .get<FetchResponse<T>>(this.endPoint, config)
      .then((res) => res.data);

  get = (id: string | number) =>
    axiosInstance.get<T>(this.endPoint + "/" + id).then((res) => res.data);
}

export default ClientApi;
