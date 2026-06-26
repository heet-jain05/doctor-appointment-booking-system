import { Link } from "react-router-dom";

import type { Doctor } from "../../types/doctor.types";

interface Props {
  doctor: Doctor;
}

function DoctorCard({ doctor }: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800">{doctor.name}</h2>

        <p className="text-blue-600 font-semibold mt-2">{doctor.specialty}</p>

        <div className="mt-5 space-y-2 text-gray-600">
          <p>
            Experience:
            <span className="font-semibold ml-2 text-gray-800">
              {doctor.experienceYears} Years
            </span>
          </p>

          <p>
            Consultation Fee:
            <span className="font-semibold ml-2 text-gray-800">
              ₹{doctor.fee}
            </span>
          </p>
        </div>

        <Link
          to={`/doctors/${doctor.id}`}
          className="mt-6 block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl transition duration-200 font-semibold shadow-md"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;
