import { Link } from "react-router-dom";

import heroImage from "../../assets/images/landing/hero.jpg";

import logoImage from "../../assets/images/logo/logo.png";

function Landing() {
  return (
    <div className="min-h-screen  from-blue-50 via-white to-blue-100">
  
      <nav className="bg-black shadow-md">
        <div className="max-w-8xl mx-5 px-10 flex items-center justify-between">

          <div className="flex items-center gap-1">
            <img
              src={logoImage}
              alt="MediCare"
              className="w-[250] h-17.5 object-contain px-7 mx-4"
            />

            <h1 className="text-5xl font-bold text-white tracking-tight">
              MediCare
            </h1>
          </div>

          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition shadow-sm"
          >
            Login
          </Link>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-blue-600 font-semibold uppercase tracking-wider mb-4">
            Smart Healthcare Platform
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
            Book Doctor Appointments Easily & Quickly
          </h1>

          <p className="text-gray-600 text-lg mt-8 leading-8 max-w-2xl">
            Find experienced doctors, check available slots, manage
            appointments, and experience modern digital healthcare with a
            professional and seamless healthcare platform.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg transition"
            >
              Get Started
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Healthcare"
            className="w-full max-w-2xl h-125 object-cover rounded-[40px] shadow-2xl"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
  
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900">
            Why Choose MediCare?
          </h2>

          <p className="text-gray-600 mt-5 text-xl">
            Modern healthcare experience with seamless appointment management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          <div className="bg-white rounded-3xl p-10 shadow-md hover:shadow-2xl transition duration-300">
            <div className="text-6xl mb-6">👨‍⚕️</div>

            <h3 className="text-3xl font-bold text-gray-800">Expert Doctors</h3>

            <p className="text-gray-600 mt-5 leading-8 text-lg">
              Consult experienced specialists across multiple medical fields
              with trusted healthcare expertise.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-md hover:shadow-2xl transition duration-300">
            <div className="text-6xl mb-6">📅</div>

            <h3 className="text-3xl font-bold text-gray-800">Easy Booking</h3>

            <p className="text-gray-600 mt-5 leading-8 text-lg">
              Book appointments quickly with available slots and instant
              appointment confirmation.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-md hover:shadow-2xl transition duration-300">
            <div className="text-6xl mb-6">🔒</div>

            <h3 className="text-3xl font-bold text-gray-800">Secure Access</h3>

            <p className="text-gray-600 mt-5 leading-8 text-lg">
              Protected authentication and secure appointment management for a
              safe healthcare experience.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
