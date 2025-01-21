import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import roleReducer from "./features/role/roleSlice";
import skillsReducer from "./features/skillsAssessment/skillSlice";
import usersReducer from "./features/user/userSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { useDispatch } from "react-redux";

const persistConfig = {
  key: "auth",
  storage,
};

const persistedReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedReducer,
    roles: roleReducer,
    skills: skillsReducer,
    users: usersReducer,
  },
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
