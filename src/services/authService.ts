import api from "./api";

export const loginUser = async (email: string, password: string) => {
  const response = await api.get(`/users?email=${email}&password=${password}`);

  return response.data;
};
