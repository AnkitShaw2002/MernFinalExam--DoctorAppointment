import * as yup from "yup";

export const appointmentSchema = yup.object({
  date: yup.string().required("Appointment date is required"),

  time: yup.string().required("Appointment time is required"),

  doctorId: yup.string().required("Please select a doctor"),
});
