import api from "./api";

export const updateSlotAvailability = async (
  slotId: number,
  available: boolean,
) => {
  const slotResponse = await api.get(`/slots/${slotId}`);

  const slot = slotResponse.data;

  const response = await api.put(`/slots/${slotId}`, {
    ...slot,
    available,
  });

  return response.data;
};
