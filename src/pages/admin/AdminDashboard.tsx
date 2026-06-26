import { useEffect, useState } from "react";

import { useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import { logout } from "../../store/slices/authSlice";

function AdminDashboard() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("summary");

  const [doctors, setDoctors] = useState<any[]>([]);

  const [bookings, setBookings] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorsResponse = await api.get("/doctors");

        setDoctors(doctorsResponse.data);

        const appointmentsResponse = await api.get("/appointments");

        const usersResponse = await api.get("/users");

        const slotsResponse = await api.get("/slots");

        const mergedBookings = appointmentsResponse.data.map(
          (appointment: any) => {
            const patient = usersResponse.data.find(
              (user: any) => String(user.id) === String(appointment.patientId),
            );

            const doctor = doctorsResponse.data.find(
              (doctor: any) =>
                String(doctor.id) === String(appointment.doctorId),
            );

            const slot = slotsResponse.data.find(
              (slot: any) => String(slot.id) === String(appointment.slotId),
            );

            return {
              ...appointment,
              patientName: patient?.name || "N/A",
              doctorName: doctor?.name || "N/A",
              slotTime: slot?.time || "N/A",
            };
          },
        );

        setBookings(mergedBookings);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    dispatch(logout());

    navigate("/login");
  };

  const totalDoctors = doctors.length;

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status !== "cancelled",
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "cancelled",
  ).length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold text-blue-600">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-gray-800">Admin Dashboard</h1>

        <p className="text-gray-500 mt-3 text-lg">
          Manage doctors and bookings
        </p>
      </div>

      <div className="flex gap-4 flex-wrap mb-10">
        <button
          onClick={() => setActiveTab("summary")}
          className={`px-6 py-3 rounded-2xl font-semibold transition ${
            activeTab === "summary"
              ? "bg-blue-600 text-white"
              : "bg-white border border-gray-300"
          }`}
        >
          Summary
        </button>

        <button
          onClick={() => setActiveTab("doctors")}
          className={`px-6 py-3 rounded-2xl font-semibold transition ${
            activeTab === "doctors"
              ? "bg-blue-600 text-white"
              : "bg-white border border-gray-300"
          }`}
        >
          Doctors Data
        </button>

        <button
          onClick={() => setActiveTab("bookings")}
          className={`px-6 py-3 rounded-2xl font-semibold transition ${
            activeTab === "bookings"
              ? "bg-blue-600 text-white"
              : "bg-white border border-gray-300"
          }`}
        >
          Booking Data
        </button>

        <button
          onClick={handleLogout}
          className="px-6 py-3 rounded-2xl font-semibold bg-red-500 hover:bg-red-600 text-white transition"
        >
          Logout
        </button>
      </div>

      {activeTab === "summary" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          <div className="bg-white p-10 rounded-3xl shadow-md">
            <p className="text-gray-500 text-lg">Total Doctors</p>

            <h1 className="text-5xl font-bold text-blue-600 mt-4">
              {totalDoctors}
            </h1>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-md">
            <p className="text-gray-500 text-lg">Total Bookings</p>

            <h1 className="text-5xl font-bold text-green-600 mt-4">
              {totalBookings}
            </h1>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-md">
            <p className="text-gray-500 text-lg">Confirmed</p>

            <h1 className="text-5xl font-bold text-cyan-600 mt-4">
              {confirmedBookings}
            </h1>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-md">
            <p className="text-gray-500 text-lg">Cancelled</p>

            <h1 className="text-5xl font-bold text-red-500 mt-4">
              {cancelledBookings}
            </h1>
          </div>
        </div>
      )}

      {activeTab === "doctors" && (
        <div className="bg-white rounded-3xl shadow-md overflow-hidden">
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800">Doctors Data</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-6 py-4">Name</th>

                  <th className="text-left px-6 py-4">Specialty</th>

                  <th className="text-left px-6 py-4">Experience</th>

                  <th className="text-left px-6 py-4">Fees</th>
                </tr>
              </thead>

              <tbody>
                {doctors.map((doctor) => (
                  <tr
                    key={doctor.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-5">{doctor.name}</td>

                    <td className="px-6 py-5">{doctor.specialty}</td>

                    <td className="px-6 py-5">{doctor.experience} Years</td>

                    <td className="px-6 py-5">₹{doctor.fees}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "bookings" && (
        <div className="bg-white rounded-3xl shadow-md overflow-hidden">
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800">Booking Data</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-6 py-4">Patient</th>

                  <th className="text-left px-6 py-4">Doctor</th>

                  <th className="text-left px-6 py-4">Slot</th>

                  <th className="text-left px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-5">{booking.patientName}</td>

                    <td className="px-6 py-5">{booking.doctorName}</td>

                    <td className="px-6 py-5">{booking.slotTime}</td>

                    <td className="px-6 py-5">
                      <span
                        className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                          booking.status === "cancelled"
                            ? "bg-red-100 text-red-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {booking.status === "cancelled"
                          ? "Cancelled"
                          : "Confirmed"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
