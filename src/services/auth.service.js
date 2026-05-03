import api from "./api";

export const loginRequest = async (email, password) => {
  const response = await api.post("/auth/login", {
    email,
    password
  });

  return response.data;
};

export const verifyOtpRequest = async (email, otp) => {
  const response = await api.post("/auth/verify-otp", {
    email,
    otp
  });

  return response.data;
};
``