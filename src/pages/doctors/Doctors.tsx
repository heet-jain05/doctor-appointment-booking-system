import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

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

function Doctors() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState<any[]>([]);

  const [filteredDoctors, setFilteredDoctors] = useState<any[]>([]);

  const [slots, setSlots] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [specialty, setSpecialty] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const doctorsPerPage = 6;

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
    const fetchDoctors = async () => {
      try {
        const doctorsResponse = await api.get("/doctors");

        const slotsResponse = await api.get("/slots");

        setDoctors(doctorsResponse.data);

        setFilteredDoctors(doctorsResponse.data);

        setSlots(slotsResponse.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  useEffect(() => {
    let updatedDoctors = doctors;

    if (search) {
      updatedDoctors = updatedDoctors.filter((doctor) =>
        doctor.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (specialty) {
      updatedDoctors = updatedDoctors.filter(
        (doctor) => doctor.specialty === specialty,
      );
    }

    setFilteredDoctors(updatedDoctors);

    setCurrentPage(1);
  }, [search, specialty, doctors]);

  const lastDoctorIndex = currentPage * doctorsPerPage;

  const firstDoctorIndex = lastDoctorIndex - doctorsPerPage;

  const currentDoctors = filteredDoctors.slice(
    firstDoctorIndex,
    lastDoctorIndex,
  );

  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <h1 className="text-3xl font-bold text-blue-600">Loading Doctors...</h1>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-gray-800">Find Your Doctor</h1>

        <p className="text-gray-500 mt-3 text-lg">
          Book appointments with top specialists
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-md mb-10 grid grid-cols-1 md:grid-cols-2 gap-5">
        <input
          type="text"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Specialties</option>

          <option value="Cardiologist">Cardiologist</option>

          <option value="Dermatologist">Dermatologist</option>

          <option value="Neurologist">Neurologist</option>

          <option value="Orthopedic">Orthopedic</option>

          <option value="Pediatrician">Pediatrician</option>

          <option value="Gynecologist">Gynecologist</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentDoctors.map((doctor) => {
          const nextSlot = slots.find(
            (slot) =>
              Number(slot.doctorId) === Number(doctor.id) &&
              slot.available === true,
          );

          return (
            <div
              key={doctor.id}
              className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition"
            >

              <div className="w-full h-72 overflow-hidden bg-gray-100">
                <img
                  src={doctorImages[doctor.id]}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {doctor.name}
                </h2>

                <p className="text-blue-600 font-medium mt-2">
                  {doctor.specialty}
                </p>

                <p className="text-gray-500 mt-3">
                  {doctor.experience} Years Experience
                </p>

                <p className="text-gray-500">₹{doctor.fees} Consultation Fee</p>

                <p className="text-yellow-500 mt-2">⭐ {doctor.rating}</p>

                <div className="mt-4 bg-green-50 border border-green-100 rounded-2xl px-4 py-3">
                  <p className="text-sm text-gray-500">Next Available Slot</p>

                  <h3 className="text-lg font-bold text-green-600 mt-1">
                    {nextSlot ? nextSlot.time : "No Slots Available"}
                  </h3>
                </div>

                <button
                  onClick={() => navigate(`/doctors/${doctor.id}`)}
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
                >
                  View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center gap-4 mt-12">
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
                  : "bg-white border border-gray-300 text-gray-700"
              }`}
            >
              {index + 1}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

export default Doctors;
