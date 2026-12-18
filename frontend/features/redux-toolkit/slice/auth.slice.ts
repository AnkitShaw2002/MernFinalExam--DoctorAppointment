import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { deleteCookie, setCookie } from "cookies-next/client";
import AxiosInstance from "@/services/axios/axios";
import { endPoints } from "@/services/endpoints/endPoints";
import type { AuthResponse } from "@/features/typescript/interface/auth.interface";
import type { AuthState } from "@/features/typescript/interface/redux.interface";
import {
  LoginType,
  RegisterResult,
  RegisterType,
  VerifyEmailType,
} from "@/features/typescript/type/auth.type";

const roleCookieOptions = {
  maxAge: 30 * 24 * 60 * 60,
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export const login = createAsyncThunk<
  AuthResponse,
  { data: LoginType },
  { rejectValue: string }
>("auth/login", async ({ data }, { rejectWithValue }) => {
  try {
    const response = (
      await AxiosInstance.post<AuthResponse>(endPoints.auth.login, data)
    ).data;
    setCookie("role", response.data.role, roleCookieOptions);
    return response;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(err.response?.data?.message || "Login failed.");
  }
});

export const registerThunk = createAsyncThunk<
  AuthResponse<RegisterResult>,
  { data: RegisterType },
  { rejectValue: string }
>("auth/register", async ({ data }, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.post<AuthResponse<RegisterResult>>(
        endPoints.auth.register,
        data,
      )
    ).data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Registration failed.",
    );
  }
});

export const verifyEmail = createAsyncThunk<
  AuthResponse<null>,
  { data: VerifyEmailType },
  { rejectValue: string }
>("auth/verify-email", async ({ data }, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.post<AuthResponse<null>>(
        endPoints.auth.verifyEmail,
        data,
      )
    ).data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Email verification failed.",
    );
  }
});

export const resendVerificationCode = createAsyncThunk<
  AuthResponse<{ emailSent: boolean }>,
  { email: string },
  { rejectValue: string }
>("auth/resend-verification", async ({ email }, { rejectWithValue }) => {
  try {
    return (
      await AxiosInstance.post<AuthResponse<{ emailSent: boolean }>>(
        endPoints.auth.resendVerification,
        { email },
      )
    ).data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(
      err.response?.data?.message || "Could not resend the verification code.",
    );
  }
});

export const logoutthunk = createAsyncThunk<
  AuthResponse<null>,
  void,
  { rejectValue: string }
>("auth/logout", async (_, { rejectWithValue }) => {
  try {
    const response = (
      await AxiosInstance.post<AuthResponse<null>>(endPoints.auth.logout)
    ).data;
    deleteCookie("role", { path: "/" });
    return response;
  } catch (error) {
    deleteCookie("role", { path: "/" });
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(err.response?.data?.message || "Logout failed.");
  }
});

const initialState: AuthState = {
  loading: { login: false, register: false, verifyEmail: false, logout: false },
  error: { login: null, register: null, logout: null, verifyEmail: null },
  user: null,
  role: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuth(state) {
      state.user = null;
      state.role = null;
      state.error = {
        login: null,
        register: null,
        logout: null,
        verifyEmail: null,
      };
    },
  },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (state) => {
        state.loading.login = true;
        state.error.login = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading.login = false;
        state.user = action.payload.data;
        state.role = action.payload.data.role;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading.login = false;
        state.error.login =
          action.payload || action.error.message || "Sign in failed.";
      })
      .addCase(registerThunk.pending, (state) => {
        state.loading.register = true;
        state.error.register = null;
      })
      .addCase(registerThunk.fulfilled, (state) => {
        state.loading.register = false;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading.register = false;
        state.error.register =
          action.payload || action.error.message || "Registration failed.";
      })
      .addCase(verifyEmail.pending, (state) => {
        state.loading.verifyEmail = true;
        state.error.verifyEmail = null;
      })
      .addCase(verifyEmail.fulfilled, (state) => {
        state.loading.verifyEmail = false;
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.loading.verifyEmail = false;
        state.error.verifyEmail =
          action.payload || action.error.message || "Verification failed.";
      })
      .addCase(logoutthunk.pending, (state) => {
        state.loading.logout = true;
        state.error.logout = null;
      })
      .addCase(logoutthunk.fulfilled, (state) => {
        state.loading.logout = false;
        state.user = null;
        state.role = null;
      })
      .addCase(logoutthunk.rejected, (state, action) => {
        state.loading.logout = false;
        state.user = null;
        state.role = null;
        state.error.logout =
          action.payload || action.error.message || "Sign out failed.";
      });
  },
});

export const { clearAuth } = authSlice.actions;
export default authSlice.reducer;
