import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE,
});

export const createAuthApi = (getTokens, setTokens, logout) => {
  const instance = axios.create({ baseURL: API_BASE });

  instance.interceptors.request.use((config) => {
    const tokens = getTokens();
    if (tokens?.accessToken) {
      config.headers.Authorization = `Bearer ${tokens.accessToken}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const original = error.config;
      const status = error.response?.status;
      if (status === 401 && !original._retry) {
        original._retry = true;
        try {
          const tokens = getTokens();
          if (!tokens?.refreshToken) throw new Error("No refresh token");
          const { data } = await api.post("/auth/refresh-token", {
            refreshToken: tokens.refreshToken,
          });
          setTokens(data);
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return instance(original);
        } catch (refreshError) {
          logout();
          return Promise.reject(refreshError);
        }
      }
      return Promise.reject(error);
    }
  );

  return instance;
};
