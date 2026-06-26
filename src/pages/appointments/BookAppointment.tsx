import { useFormik } from "formik";

import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import { useSelector } from "react-redux";

import toast from "react-hot-toast";

import api from "../../services/api";

import { bookingValidation } from "../../validations/bookingValidation";

import type { RootState } from "../../store/store";

function BookAppointment() {
  const { doctorId } = useParams();

  const [searchParams] = useSearchParams();

  const slotId = searchParams.get("slotId");

  const navigate = useNavigate();

  const { user } = useSelector((state: RootState) => state.auth);

  const formik = useFormik({
    initialValues: {
      reason: "",
    },

    validationSchema: bookingValidation,

    onSubmit: async (values) => {
      try {
        if (!slotId) {
          toast.error("Invalid slot");

          return;
        }

        await api.post("/appointments", {
          patientId: user?.id,

          doctorId: Number(doctorId),

          slotId: Number(slotId),

          reason: values.reason,

          status: "booked",

          createdAt: new Date().toISOString(),
        });

        const slotResponse = await api.get(`/slots/${slotId}`);

        const slot = slotResponse.data;

        await api.put(`/slots/${slotId}`, {
          ...slot,
          available: false,
        });

        toast.success("Appointment booked successfully");

        navigate("/appointments");
      } catch (error) {
        console.log(error);

        toast.error("Booking failed");
      }
    },
  });

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">
          Book Appointment
        </h1>

        <p className="text-gray-500 mb-8">Fill appointment details below</p>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
        
          <div>
            <label className="block mb-2 font-medium">Reason</label>

            <textarea
              name="reason"
              rows={5}
              placeholder="Describe your problem"
              value={formik.values.reason}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {formik.touched.reason && formik.errors.reason && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.reason}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition duration-200 font-semibold shadow-md"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
