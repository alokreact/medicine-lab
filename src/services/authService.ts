import axiosInstance from "./axiosInstance";

export const authService = {
  register: async (data: { name: string; email: string; phone: string; password: string }) => {
    const response = await axiosInstance.post("/auth-service/v1/register", data);
    return response.data;
  },

  login: async (data: { email: string; password: string }) => {
    const response = await axiosInstance.post("/auth-service/v1/login", data);
    return response.data;
  },

  logout: async () => {
    const response = await axiosInstance.post("/auth-service/v1/logout");
    return response.data;
  },
};
