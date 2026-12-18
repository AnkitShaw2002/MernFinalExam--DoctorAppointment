import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/redux-toolkit/slice/auth.slice";
import doctorReducer from "@/features/redux-toolkit/slice/doctor.slice";
import appointmentReducer from "@/features/redux-toolkit/slice/appointment.slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctor: doctorReducer,
    appointment: appointmentReducer,
  },
});

