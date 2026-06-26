import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`${API_BASE}/users`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response.data);
        }
    }
);

export const registerUser = createAsyncThunk(
    'users/registerUser',
    async (userData, { rejectWithValue }) => {
        try {
            const response = await axios.post(`${API_BASE}/register`, userData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || { error: 'Failed to connect to server' });
        }
    }
);

export const scanUser = createAsyncThunk(
    'users/scanUser',
    async (uid, { rejectWithValue }) => {
        try {
            const response = await axios.get(`${API_BASE}/scan/${uid}`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || { error: 'Failed to connect to server' });
        }
    }
);

const initialState = {
    list: [],
    scannedUser: null,
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
    registerStatus: 'idle',
    scanStatus: 'idle'
};

export const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        clearScannedUser: (state) => {
            state.scannedUser = null;
            state.scanStatus = 'idle';
            state.error = null;
        },
        resetRegisterStatus: (state) => {
            state.registerStatus = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Users
            .addCase(fetchUsers.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.error || 'Failed to fetch users';
            })
            // Register User
            .addCase(registerUser.pending, (state) => {
                state.registerStatus = 'loading';
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.registerStatus = 'succeeded';
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.registerStatus = 'failed';
                state.error = action.payload?.error || 'Failed to register';
            })
            // Scan User
            .addCase(scanUser.pending, (state) => {
                state.scanStatus = 'loading';
                state.scannedUser = null;
                state.error = null;
            })
            .addCase(scanUser.fulfilled, (state, action) => {
                state.scanStatus = 'succeeded';
                state.scannedUser = action.payload;
            })
            .addCase(scanUser.rejected, (state, action) => {
                state.scanStatus = 'failed';
                state.error = action.payload?.error || 'Failed to scan card';
            });
    },
});

export const { clearScannedUser, resetRegisterStatus } = userSlice.actions;

export default userSlice.reducer;
