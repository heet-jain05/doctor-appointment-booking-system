import { useEffect, useState } from "react";

import { useSelector } from "react-redux";

import toast from "react-hot-toast";

import api from "../../services/api";

import type { RootState } from "../../store/store";

function MyAppointments() {
  const { user } = useSelector((state: RootState) => state.auth);

  const [appointments, setAppointments] = useState<any[]>([]);

  const [filteredAppointments, setFilteredAppointments] = useState<any[]>([]);

  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);

  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const appointmentsPerPage = 4;

  const handleCancelAppointment = async (
    appointmentId: number,
    slotId: number,
  ) => {
    try {
      const appointmentResponse = await api.get(
        `/appointments/${appointmentId}`,
      );

      const appointment = appointmentResponse.data;

      await api.put(`/appointments/${appointmentId}`, {
        ...appointment,
        status: "cancelled",
      });

      const slotResponse = await api.get(`/slots/${slotId}`);

      const slot = slotResponse.data;

      await api.put(`/slots/${slotId}`, {
        ...slot,
        available: true,
      });

      const updatedAppointments = appointments.map((appointment) =>
        appointment.id === appointmentId
          ? {
              ...appointment,
              status: "cancelled",
            }
          : appointment,
      );

      setAppointments(updatedAppointments);

      toast.success("Appointment cancelled");
    } catch (error) {
      console.log(error);

      toast.error("Cancellation failed");
    }
  };

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const appointmentsResponse = await api.get("/appointments");

        const doctorsResponse = await api.get("/doctors");

        const slotsResponse = await api.get("/slots");

        const userAppointments = appointmentsResponse.data.filter(
          (appointment: any) =>
            Number(appointment.patientId) === Number(user?.id),
        );

        const updatedAppointments = userAppointments.map((appointment: any) => {
          const doctor = doctorsResponse.data.find(
            (doctor: any) => Number(doctor.id) === Number(appointment.doctorId),
          );

          const slot = slotsResponse.data.find(
            (slot: any) => Number(slot.id) === Number(appointment.slotId),
          );

          return {
            ...appointment,
            doctor,
            slot,
          };
        });

        setAppointments(updatedAppointments);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user]);

  useEffect(() => {
    if (statusFilter === "all") {
      setFilteredAppointments(appointments);
    } else {
      setFilteredAppointments(
        appointments.filter(
          (appointment) => appointment.status === statusFilter,
        ),
      );
    }

    setCurrentPage(1);
  }, [appointments, statusFilter]);

 
  const lastAppointmentIndex = currentPage * appointmentsPerPage;

  const firstAppointmentIndex = lastAppointmentIndex - appointmentsPerPage;

  const currentAppointments = filteredAppointments.slice(
    firstAppointmentIndex,
    lastAppointmentIndex,
  );

  const totalPages = Math.ceil(
    filteredAppointments.length / appointmentsPerPage,
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <h1 className="text-3xl font-bold text-blue-600">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="pb-16">
  
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-gray-800">My Appointments</h1>

        <p className="text-gray-500 mt-3 text-lg">
          View and manage your appointments
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setStatusFilter("all")}
          className={`px-5 py-3 rounded-xl font-semibold transition ${
            statusFilter === "all"
              ? "bg-blue-600 text-white"
              : "bg-white border border-gray-300 text-gray-700"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setStatusFilter("booked")}
          className={`px-5 py-3 rounded-xl font-semibold transition ${
            statusFilter === "booked"
              ? "bg-green-600 text-white"
              : "bg-white border border-gray-300 text-gray-700"
          }`}
        >
          Confirmed
        </button>

        <button
          onClick={() => setStatusFilter("cancelled")}
          className={`px-5 py-3 rounded-xl font-semibold transition ${
            statusFilter === "cancelled"
              ? "bg-red-500 text-white"
              : "bg-white border border-gray-300 text-gray-700"
          }`}
        >
          Cancelled
        </button>
      </div>

      {filteredAppointments.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-md p-16 text-center">
          <h2 className="text-4xl font-bold text-gray-800">
            No Appointments Found
          </h2>

          <p className="text-gray-500 mt-4">
            No appointments available for this filter.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {currentAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition"
              >
            
                <div className="h-2 bg-blue-600" />
                <div className="p-8">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800">
                        {appointment.doctor?.name}
                      </h2>

                      <p className="text-blue-600 font-semibold mt-2 text-lg">
                        {appointment.doctor?.specialty}
                      </p>
                    </div>

                    <div
                      className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                        appointment.status === "cancelled"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {appointment.status === "cancelled"
                        ? "Cancelled"
                        : "Confirmed"}
                    </div>
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="bg-gray-50 rounded-2xl px-5 py-4">
                      <p className="text-sm text-gray-500">Appointment Slot</p>

                      <h3 className="text-xl font-bold text-gray-800 mt-1">
                        {appointment.slot?.time}
                      </h3>
                    </div>

                    <div className="bg-gray-50 rounded-2xl px-5 py-4">
                      <p className="text-sm text-gray-500">Reason</p>

                      <p className="text-gray-700 mt-2 leading-7">
                        {appointment.reason}
                      </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">
                      <p className="text-sm text-gray-500 mb-4">
                        Booking Details
                      </p>

                      <div className="flex justify-between items-center">

                        <div>
                          <p className="text-sm text-gray-500">Date</p>

                          <h3 className="text-lg font-bold text-gray-800 mt-1">
                            {new Date(appointment.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </h3>
                        </div>

                        <div className="h-10 w-px bg-gray-300" />

                        <div>
                          <p className="text-sm text-gray-500">Time</p>

                          <h3 className="text-lg font-bold text-gray-800 mt-1">
                            {new Date(appointment.createdAt).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  {appointment.status !== "cancelled" && (
                    <button
                      onClick={() => setSelectedAppointment(appointment)}
                      className="w-full mt-8 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-semibold transition"
                    >
                      Cancel Appointment
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-14">
            {Array.from(
              {
                length: totalPages,
              },
              (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-12 h-12 rounded-xl font-semibold transition ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {index + 1}
                </button>
              ),
            )}
          </div>
        </>
      )}

      {selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl p-10 w-full max-w-md shadow-2xl">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Cancel Appointment?
            </h2>

            <p className="text-gray-600 leading-8 text-lg">
              Are you sure you want to cancel this appointment?
            </p>

            <div className="flex gap-4 mt-10">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="flex-1 border border-gray-300 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition"
              >
                No
              </button>

              <button
                onClick={() => {
                  handleCancelAppointment(
                    selectedAppointment.id,
                    selectedAppointment.slotId,
                  );

                  setSelectedAppointment(null);
                }}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-semibold transition"
              >
                Yes Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyAppointments;
