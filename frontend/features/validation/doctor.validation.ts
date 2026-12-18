import * as yup from "yup";

export const doctorSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Doctor name is required")
    .min(3, "Name must be at least 3 characters"),

  specialization: yup.string().trim().required("Specialization is required"),

  fees: yup
    .number()
    .typeError("Fees must be a valid number")
    .required("Consultation fees are required")
    .positive("Fees must be greater than 0"),

  availableSlots: yup
    .array()
    .of(
      yup.object({
        date: yup.string().required("Date is required"),

        time: yup.string().required("Time is required"),
      }),
    )
    .min(1, "Add at least one available slot")
    .required("Available slots are required"),
});
