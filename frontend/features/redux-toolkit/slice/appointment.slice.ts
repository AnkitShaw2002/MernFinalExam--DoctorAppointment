import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import AxiosInstance from "@/services/axios/axios";
import { endPoints } from "@/services/endpoints/endPoints";
import type {
  ApiResponse,
  Appointment,
} from "@/features/typescript/interface/api.interface";
import type { AppointmentState } from "@/features/typescript/interface/redux.interface";
import type { CreateBooking } from "@/features/typescript/type/appointment.type";

const initialState: AppointmentState = {
  mine: [],
  all: [],
  loading: { mine: false, all: false, create: false, cancel: null },
  error: { mine: null, all: null, create: null },
};

export const createAppointment = createAsyncThunk<
  Appointment,
  CreateBooking,
  { rejectValue: string }
>("appointment/create", async (body, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.post<ApiResponse<Appointment>>(
        endPoints.appointments,
        body,
      )
    ).data.data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Appointment booking failed.",
    );
  }
});

export const getMyAppointments = createAsyncThunk<
  Appointment[],
  void,
  { rejectValue: string }
>("appointment/mine", async (_, { rejectWithValue }) => {
  try {
    return (
      (
        await AxiosInstance.get<ApiResponse<Appointment[]>>(
          endPoints.myAppointments,
        )
      ).data.data || []
    );
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Could not load your appointments.",
    );
  }
});

export const getAllAppointments = createAsyncThunk<
  Appointment[],
  void,
  { rejectValue: string }
>("appointment/all", async (_, { rejectWithValue }) => {
  try {
    return (
      (
        await AxiosInstance.get<ApiResponse<Appointment[]>>(
          endPoints.allAppointments,
        )
      ).data.data || []
    );
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Could not load all appointments.",
    );
  }
});

export const cancelAppointment = createAsyncThunk<
  Appointment,
  string,
  { rejectValue: string }
>("appointment/cancel", async (id, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.patch<ApiResponse<Appointment>>(
        `${endPoints.appointments}/${id}/cancel`,
      )
    ).data.data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Appointment cancellation failed.",
    );
  }
});

const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(createAppointment.pending, (state) => {
        state.loading.create = true;
        state.error.create = null;
      })
      .addCase(createAppointment.fulfilled, (state, action) => {
        state.loading.create = false;
        state.mine = [action.payload, ...state.mine];
      })
      .addCase(createAppointment.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create =
          action.payload || action.error.message || "Booking failed.";
      })
      .addCase(getMyAppointments.pending, (state) => {
        state.loading.mine = true;
        state.error.mine = null;
      })
      .addCase(getMyAppointments.fulfilled, (state, action) => {
        state.loading.mine = false;
        state.mine = action.payload;
      })
      .addCase(getMyAppointments.rejected, (state, action) => {
        state.loading.mine = false;
        state.error.mine =
          action.payload ||
          action.error.message ||
          "Could not load appointments.";
      })
      .addCase(getAllAppointments.pending, (state) => {
        state.loading.all = true;
        state.error.all = null;
      })
      .addCase(getAllAppointments.fulfilled, (state, action) => {
        state.loading.all = false;
        state.all = action.payload;
      })
      .addCase(getAllAppointments.rejected, (state, action) => {
        state.loading.all = false;
        state.error.all =
          action.payload ||
          action.error.message ||
          "Could not load appointments.";
      })
      .addCase(cancelAppointment.pending, (state, action) => {
        state.loading.cancel = action.meta.arg;
      })
      .addCase(cancelAppointment.fulfilled, (state, action) => {
        state.loading.cancel = null;
        state.mine = state.mine.map((item) =>
          item._id === action.payload._id
            ? { ...item, status: "cancelled" }
            : item,
        );
      })
      .addCase(cancelAppointment.rejected, (state, action) => {
        state.loading.cancel = null;
        state.error.mine =
          action.payload || action.error.message || "Cancellation failed.";
      });
  },
});

export default appointmentSlice.reducer;
