const API_URLS = {
  development: "http://localhost:3000/api",
  production: "https://api.medicinelab.com",
  staging: "https://staging-api.medicinelab.com",
};

const ENV = (import.meta.env.MODE || "development") as keyof typeof API_URLS;

export const API_BASE_URL = API_URLS[ENV] || API_URLS.development;

export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    register: `${API_BASE_URL}/auth/register`,
    logout: `${API_BASE_URL}/auth/logout`,
  },
  products: {
    list: `${API_BASE_URL}/products`,
    detail: (id: string) => `${API_BASE_URL}/products/${id}`,
  },
  cart: {
    get: `${API_BASE_URL}/cart`,
    add: `${API_BASE_URL}/cart/add`,
    remove: (id: string) => `${API_BASE_URL}/cart/remove/${id}`,
    clear: `${API_BASE_URL}/cart/clear`,
  },
  orders: {
    create: `${API_BASE_URL}/orders`,
    list: `${API_BASE_URL}/orders`,
    detail: (id: string) => `${API_BASE_URL}/orders/${id}`,
  },
};
