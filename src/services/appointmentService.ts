import api from "./api";

export const createAppointment = async (data: any) => {
  const response = await api.post("/appointments", data);

  return response.data;
};

export const cancelAppointment = async (id: number) => {
  const response = await api.patch(`/appointments/${id}`, {
    status: "cancelled",
  });

  return response.data;
};
