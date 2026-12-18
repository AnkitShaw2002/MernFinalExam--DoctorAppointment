import type { InferType } from "yup";
import type { doctorSchema } from "@/features/validation/doctor.validation";

export type DoctorFormValues = InferType<typeof doctorSchema>;
