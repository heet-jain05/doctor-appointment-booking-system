export interface Appointment {
  id?: number;
  patientId: number;
  doctorId: number;
  slotId: number;
  reason: string;
  status: string;
  createdAt: string;
}