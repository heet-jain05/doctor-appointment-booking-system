import { useState } from "react";
import { formatDate } from "../../utils/formatDate";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";

import StatusBadge from "../common/StatusBadge";

import Modal from "../common/Modal";

import { cancelAppointment } from "../../services/appointmentService";

import { updateSlotAvailability } from "../../services/slotService";

import { getDoctorById } from "../../services/doctorService";

interface Props {
  appointment: any;
}

function AppointmentCard({ appointment }: Props) {
  const [openModal, setOpenModal] = useState(false);

  const queryClient = useQueryClient();

  const { data: doctor } = useQuery({
    queryKey: ["doctor", appointment.doctorId],

    queryFn: () => getDoctorById(appointment.doctorId.toString()),
  });

  const mutation = useMutation({
    mutationFn: cancelAppointment,

    onSuccess: async () => {
      await updateSlotAvailability(appointment.slotId, true);

      toast.success("Appointment cancelled successfully");

      queryClient.invalidateQueries({
        queryKey: ["appointments"],
      });

      queryClient.invalidateQueries({
        queryKey: ["slots"],
      });

      setOpenModal(false);
    },

    onError: () => {
      toast.error("Failed to cancel appointment");
    },
  });

  const handleCancel = () => {
    mutation.mutate(appointment.id);
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 hover:shadow-xl transition duration-300">
        <div className="space-y-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {doctor?.name || "Doctor"}
            </h2>

            <p className="text-blue-600 font-medium mt-1">
              {doctor?.specialty}
            </p>
          </div>

          <div className="space-y-2 text-gray-600">
            <p>
              Consultation Reason:
              <span className="ml-2 text-gray-800 font-medium">
                {appointment.reason}
              </span>
            </p>

            <p>
              Appointment Date:
              <span className="ml-2 text-gray-800 font-medium">
                {formatDate(appointment.createdAt)}
              </span>
            </p>
          </div>

          <StatusBadge status={appointment.status} />
        </div>

        {appointment.status === "booked" && (
          <button
            onClick={() => setOpenModal(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl transition duration-200 shadow-md"
          >
            Cancel Appointment
          </button>
        )}
      </div>

      <Modal
        isOpen={openModal}
        title="Cancel Appointment"
        message="Are you sure you want to cancel this appointment?"
        onClose={() => setOpenModal(false)}
        onConfirm={handleCancel}
        loading={mutation.isPending}
      />
    </>
  );
}

export default AppointmentCard;
