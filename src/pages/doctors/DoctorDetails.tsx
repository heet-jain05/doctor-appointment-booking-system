import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../../services/api";

import doc1 from "../../assets/images/doctors/doc1.jpg";
import doc2 from "../../assets/images/doctors/doc2.jpg";
import doc3 from "../../assets/images/doctors/doc3.jpg";
import doc4 from "../../assets/images/doctors/doc4.jpg";
import doc5 from "../../assets/images/doctors/doc5.jpg";
import doc6 from "../../assets/images/doctors/doc6.jpg";
import doc7 from "../../assets/images/doctors/doc7.jpg";
import doc8 from "../../assets/images/doctors/doc8.jpg";
import doc9 from "../../assets/images/doctors/doc9.jpg";
import doc10 from "../../assets/images/doctors/doc10.jpg";
import doc11 from "../../assets/images/doctors/doc11.jpg";
import doc12 from "../../assets/images/doctors/doc12.jpg";

function DoctorDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [doctor, setDoctor] = useState<any>(null);

  const [slots, setSlots] = useState<any[]>([]);

  const [selectedSlot, setSelectedSlot] = useState<any>(null);

  const doctorImages: any = {
    1: doc1,
    2: doc2,
    3: doc3,
    4: doc4,
    5: doc5,
    6: doc6,
    7: doc7,
    8: doc8,
    9: doc9,
    10: doc10,
    11: doc11,
    12: doc12,
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorResponse = await api.get(`/doctors/${id}`);

        setDoctor(doctorResponse.data);

        const slotsResponse = await api.get("/slots");

        const filteredSlots = slotsResponse.data.filter(
          (slot: any) =>
            Number(slot.doctorId) === Number(id) && slot.available === true,
        );

        setSlots(filteredSlots);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [id]);

  if (!doctor) {
    return <h1 className="text-3xl text-center mt-10">Loading...</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={() => navigate("/doctors")}
        className="mb-6 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 px-5 py-3 rounded-xl shadow-sm transition"
      >
        ← Back To Doctors
      </button>

      <div className="bg-white rounded-3xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-2">
  
        <div className="h-full bg-gray-100">
          <img
            src={doctorImages[doctor.id]}
            alt={doctor.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="p-10">
          <h1 className="text-4xl font-bold text-gray-800">{doctor.name}</h1>

          <p className="text-blue-600 text-xl font-semibold mt-3">
            {doctor.specialty}
          </p>

          <p className="text-gray-600 mt-5 leading-8">{doctor.about}</p>

          <div className="mt-8 space-y-3">
            <p className="text-gray-700 text-lg">
              Experience:{" "}
              <span className="font-semibold">{doctor.experience} Years</span>
            </p>

            <p className="text-gray-700 text-lg">
              Consultation Fees:{" "}
              <span className="font-semibold">₹{doctor.fees}</span>
            </p>

            <p className="text-yellow-500 text-lg">⭐ {doctor.rating}</p>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              Available Slots
            </h2>

            {slots.length === 0 ? (
              <p className="text-red-500">No slots available</p>
            ) : (
              <div className="flex flex-wrap gap-4">
                {slots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedSlot(slot)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedSlot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-[90%] max-w-md shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Confirm Booking
            </h2>

            <p className="text-gray-600 leading-7">
              Do you want to book appointment for{" "}
              <span className="font-semibold">{selectedSlot.time}</span>?
            </p>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setSelectedSlot(null)}
                className="flex-1 border border-gray-300 py-3 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  navigate(`/book/${doctor.id}?slotId=${selectedSlot.id}`)
                }
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DoctorDetails;
