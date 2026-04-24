import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    console.log(" THUNK → API CALL START");

    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();

    console.log(" THUNK → API SUCCESS");

    return data;
  }
);

const UserSlice = createSlice({
  name: "users",

  initialState: {
    users: [],
    loading: false
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        console.log(" REDUCER → PENDING");
        state.loading = true;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        console.log(" REDUCER → SUCCESS");
        state.loading = false;
        state.users = action.payload;
      })

      .addCase(fetchUsers.rejected, (state) => {
        console.log("REDUCER → ERROR");
        state.loading = false;
      });
  }
});

export default UserSlice.reducer;