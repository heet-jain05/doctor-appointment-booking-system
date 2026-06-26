import * as Yup from "yup";

export const bookingValidation = Yup.object({
  reason: Yup.string()
    .required("Reason is required")
    .min(5, "Minimum 5 characters"),
});
