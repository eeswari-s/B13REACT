import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./UserSlice";


const logger = (store) => (next) => (action) => {
  console.log(" DISPATCH →", action.type);

  next(action);

  console.log(" NEW STATE →", store.getState());
};


console.log(" CONFIGURE STORE CALLED");

const store = configureStore({
  reducer: {
    users: userReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger)
});


store.subscribe(() => {
  console.log("🟡 SUBSCRIBE → STATE CHANGED");
});

console.log("🔴 INITIAL STATE →", store.getState());

export default store;