import * as Yup from "yup";

export const loginValidation = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Minimum 6 characters"),
});
