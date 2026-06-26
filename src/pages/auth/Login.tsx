
import { useState } from "react";

import { useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import { useFormik } from "formik";

import toast from "react-hot-toast";

import api from "../../services/api";

import { login } from "../../store/slices/authSlice";

import { loginValidation } from "../../validations/loginValidation";

function Login() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: loginValidation,

    onSubmit: async (values) => {
      try {
        setLoading(true);

        const response = await api.get("/users");

        const user = response.data.find(
          (user: any) =>
            user.email === values.email && user.password === values.password,
        );

        if (!user) {
          toast.error("Invalid credentials");

          return;
        }

        dispatch(
          login({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          }),
        );

        toast.success("Login successful");

        if (user.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/doctors");
        }
      } catch (error) {
        console.log(error);

        toast.error("Login failed");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center from-blue-50 via-white to-blue-100 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-blue-600">
          Medicare
        </h1>

        <form onSubmit={formik.handleSubmit} className="mt-10 space-y-6">
          <div>
            <label className="block mb-2 font-medium">Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition duration-200 font-semibold shadow-md"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
