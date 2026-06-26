import api from "./api";

interface DoctorParams {
  search: string;
  specialty: string;
  page: number;
}

export const getDoctors = async ({ search, specialty, page }: DoctorParams) => {
  const response = await api.get(`/doctors?_page=${page}&_limit=6&q=${search}`);

  let doctors = response.data;

  if (!Array.isArray(doctors)) {
    return [];
  }

  if (specialty) {
    doctors = doctors.filter((doctor: any) => doctor.specialty === specialty);
  }

  return doctors;
};

export const getDoctorById = async (id: string) => {
  const response = await api.get(`/doctors/${id}`);

  return response.data;
};

