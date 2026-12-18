import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import AxiosInstance from "@/services/axios/axios";
import { endPoints } from "@/services/endpoints/endPoints";
import type {
  ApiResponse,
  Doctor,
} from "@/features/typescript/interface/api.interface";
import type { DoctorState } from "@/features/typescript/interface/redux.interface";

const initialState: DoctorState = {
  data: [],
  selected: null,
  loading: { get: false, getById: false, create: false },
  error: { get: null, getById: null, create: null },
};

export const getAllDoctors = createAsyncThunk<
  Doctor[],
  { search?: string; specialization?: string } | void,
  { rejectValue: string }
>("doctor/list", async (filters, { rejectWithValue }) => {
  try {
    const params = new URLSearchParams();
    if (filters?.search) params.set("search", filters.search);
    if (filters?.specialization)
      params.set("specialization", filters.specialization);
    return (
      (
        await AxiosInstance.get<ApiResponse<Doctor[]>>(
          `${endPoints.doctors}${params.size ? `?${params}` : ""}`,
        )
      ).data.data || []
    );
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Could not load doctors.",
    );
  }
});

export const getDoctorById = createAsyncThunk<
  Doctor,
  string,
  { rejectValue: string }
>("doctor/byId", async (id, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.get<ApiResponse<Doctor>>(`${endPoints.doctors}/${id}`)
    ).data.data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(err.response?.data?.message || "Doctor not found.");
  }
});

export const createDoctor = createAsyncThunk<
  Doctor,
  Omit<Doctor, "_id">,
  { rejectValue: string }
>("doctor/create", async (body, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.post<ApiResponse<Doctor>>(endPoints.doctors, body)
    ).data.data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Could not create doctor.",
    );
  }
});

const doctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllDoctors.pending, (state) => {
        state.loading.get = true;
        state.error.get = null;
      })
      .addCase(getAllDoctors.fulfilled, (state, action) => {
        state.loading.get = false;
        state.data = action.payload;
      })
      .addCase(getAllDoctors.rejected, (state, action) => {
        state.loading.get = false;
        state.error.get =
          action.payload || action.error.message || "Could not load doctors.";
      })
      .addCase(getDoctorById.pending, (state) => {
        state.loading.getById = true;
        state.error.getById = null;
      })
      .addCase(getDoctorById.fulfilled, (state, action) => {
        state.loading.getById = false;
        state.selected = action.payload;
      })
      .addCase(getDoctorById.rejected, (state, action) => {
        state.loading.getById = false;
        state.error.getById =
          action.payload || action.error.message || "Doctor not found.";
      })
      .addCase(createDoctor.pending, (state) => {
        state.loading.create = true;
        state.error.create = null;
      })
      .addCase(createDoctor.fulfilled, (state, action) => {
        state.loading.create = false;
        state.data = [...state.data, action.payload].sort((left, right) =>
          left.name.localeCompare(right.name),
        );
      })
      .addCase(createDoctor.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create =
          action.payload || action.error.message || "Could not create doctor.";
      });
  },
});

export default doctorSlice.reducer;
