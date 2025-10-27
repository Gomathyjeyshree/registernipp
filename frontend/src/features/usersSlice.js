import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:8000/api/users.php';

// ---------------------- ASYNC THUNKS ----------------------

// Fetch all users
export const fetchUsers = createAsyncThunk('users/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch(API);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch users');
    return data.users || [];
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

// Fetch single user by ID
export const fetchUser = createAsyncThunk('users/fetchUser', async (id, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API}?id=${id}`);
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.message || 'User not found');
    return data.user;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

// Create a new user
export const createUser = createAsyncThunk('users/createUser', async (payload, { rejectWithValue }) => {
  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.errors || { general: data.message || 'Error' });
    return data;
  } catch (error) {
    return rejectWithValue({ general: 'Network Error' });
  }
});

// Update an existing user
export const updateUser = createAsyncThunk('users/updateUser', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API}?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.errors || { general: data.message || 'Error' });
    return { id, ...payload, message: data.message };
  } catch (error) {
    return rejectWithValue({ general: 'Network Error' });
  }
});

// Delete a user
export const deleteUser = createAsyncThunk('users/deleteUser', async (id, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API}?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) return rejectWithValue({ general: data.message || 'Error deleting user' });
    return { id, message: data.message };
  } catch (error) {
    return rejectWithValue({ general: 'Network Error' });
  }
});

// ---------------------- SLICE ----------------------
const slice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    selectedUser: null,
    loading: false,
    errors: null,
    success: null
  },
  reducers: {
    clearMessages(state) {
      state.errors = null;
      state.success = null;
    },
    clearSelectedUser(state) {
      state.selectedUser = null;
    }
  },
  extraReducers: builder => {
    builder
      // FETCH ALL USERS
      .addCase(fetchUsers.pending, s => { s.loading = true; s.errors = null; })
      .addCase(fetchUsers.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchUsers.rejected, (s, a) => { s.loading = false; s.errors = a.payload; })

      // FETCH SINGLE USER
      .addCase(fetchUser.pending, s => { s.loading = true; s.errors = null; })
      .addCase(fetchUser.fulfilled, (s, a) => { s.loading = false; s.selectedUser = a.payload; })
      .addCase(fetchUser.rejected, (s, a) => { s.loading = false; s.errors = a.payload; })

      // CREATE USER
      .addCase(createUser.pending, s => { s.loading = true; s.errors = null; s.success = null; })
      .addCase(createUser.fulfilled, (s, a) => { s.loading = false; s.success = a.payload.message || 'User registered'; })
      .addCase(createUser.rejected, (s, a) => { s.loading = false; s.errors = a.payload || { general: 'Registration failed' }; })

      // UPDATE USER
      .addCase(updateUser.pending, s => { s.loading = true; s.errors = null; s.success = null; })
      .addCase(updateUser.fulfilled, (s, a) => {
        s.loading = false;
        s.success = a.message;
        // Update user in list
        const index = s.list.findIndex(u => u.id === a.id);
        if (index !== -1) s.list[index] = { ...s.list[index], ...a };
      })
      .addCase(updateUser.rejected, (s, a) => { s.loading = false; s.errors = a.payload || { general: 'Update failed' }; })

      // DELETE USER
      .addCase(deleteUser.pending, s => { s.loading = true; s.errors = null; s.success = null; })
      .addCase(deleteUser.fulfilled, (s, a) => {
        s.loading = false;
        s.success = a.message;
        s.list = s.list.filter(u => u.id !== a.id);
      })
      .addCase(deleteUser.rejected, (s, a) => { s.loading = false; s.errors = a.payload || { general: 'Delete failed' }; });
  }
});

export const { clearMessages, clearSelectedUser } = slice.actions;
export default slice.reducer;
