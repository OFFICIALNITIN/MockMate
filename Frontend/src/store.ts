import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import roleReducer from "./features/role/roleSlice";
import skillsReducer from "./features/skillsAssessment/skillSlice";
import usersReducer from "./features/user/userSlice";
import roadmapReducer from "./features/roadmap/roadmapSlice";
import interviewReducer from "./features/interview/interviewSlice";
import aiInterviewReducer from "./features/interview/interviewAI";
import interviewRequestsReducer from "./features/peerInterview/interviewRequestsSlice.ts";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import { useDispatch } from "react-redux";
import { persistStore } from "redux-persist";

const rootPersistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "users"],
  version: 1,
};

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["user", "token"],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  roles: roleReducer,
  skills: skillsReducer,
  users: usersReducer,
  roadmap: roadmapReducer,
  interview: interviewReducer,
  aiInterview: aiInterviewReducer,
  interviewRequests: interviewRequestsReducer,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const presistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
