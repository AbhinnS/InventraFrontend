import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "../../api/axios";
// ---------- Types ----------

// Shape returned by POST /register (the raw created user document)
export interface RegisteredUser {
  _id: string;
  businessName: string;
  businessId: string;
  email: string;
}

export interface AuthUser {
  _id: string;
  username: string;
}

export interface RegisterPayload {
  businessName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: AuthUser;
}

interface CredentialState {
  user: AuthUser | RegisteredUser | null;
  isAuthenticated: boolean;

  registerLoading: boolean;
  registerError: string | null;

  loginLoading: boolean;
  loginError: string | null;
}

const initialState: CredentialState = {
  user: null,
  isAuthenticated: false,

  registerLoading: false,
  registerError: null,

  loginLoading: false,
  loginError: null,
};

// ---------- Thunks ----------

export const registerUser = createAsyncThunk<RegisteredUser, RegisterPayload>(
    "credential/register",
    async (payload, { rejectWithValue }) => {
      try {
        const res = await api.post<RegisteredUser>(
          "/api/auth/register",
          payload,
          { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
      } catch (err: any) {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error";
        return rejectWithValue(message);
      }
    }
  );

export const loginUser = createAsyncThunk<LoginResponse, LoginPayload>(
    "credential/login",
    async (payload, { rejectWithValue }) => {
      try {
        const res = await api.post<LoginResponse>(
          "/api/auth/login",
          payload,
          { headers: { "Content-Type": "application/json" } } 
        );
        return res.data;
      } catch (err: any) {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error";
        return rejectWithValue(message);
      }
    }
  );

// ---------- Slice ----------

const credentialSlice = createSlice({
  name: "credential",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
    clearRegisterError(state) {
      state.registerError = null;
    },
    clearLoginError(state) {
      state.loginError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // register
      .addCase(registerUser.pending, (state) => {
        state.registerLoading = true;
        state.registerError = null;
      })
      .addCase(
        registerUser.fulfilled,
        (state, action: PayloadAction<RegisteredUser>) => {
          state.registerLoading = false;
          state.user = action.payload;
        }
      )
      .addCase(registerUser.rejected, (state, action) => {
        state.registerLoading = false;
        state.registerError =
          (action.payload as string) ?? "Failed to register";
      })

      // login
      .addCase(loginUser.pending, (state) => {
        state.loginLoading = true;
        state.loginError = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.loginLoading = false;
          state.user = action.payload.user;
          state.isAuthenticated = true;
        }
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loginLoading = false;
        state.loginError = (action.payload as string) ?? "Failed to login";
        state.isAuthenticated = false;
      });
  },
});

export const { logout, clearRegisterError, clearLoginError } =
  credentialSlice.actions;
export default credentialSlice.reducer;