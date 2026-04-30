import api from "./axios";

// 1. Tell TypeScript what the login data looks like
interface LoginCredentials {
  email: string;
  password: string;
}

// 2. Tell TypeScript what the register data looks like
interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

export const authService = {
  // Use 'LoginCredentials' instead of 'any'
  login: async (credentials: LoginCredentials) => {
    const response = await api.post("/auth/login", credentials);
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
    }
    return response.data;
  },

  // Use 'RegisterData' instead of 'any'
  register: async (userData: RegisterData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },
};
