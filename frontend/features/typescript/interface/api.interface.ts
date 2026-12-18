export interface AvailableSlot {
  _id?: string;
  date: string;
  time: string;
}

export interface DoctorSummary {
  _id: string;
  name: string;
  specialization: string;
  fees: number;
}

export interface Doctor extends DoctorSummary {
  availableSlots: AvailableSlot[];
}

export interface Appointment {
  _id: string;
  date: string;
  time: string;
  status: "booked" | "cancelled";
  doctorId?: DoctorSummary;
  doctor?: DoctorSummary;
  patient?: {
    name: string;
    email: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
