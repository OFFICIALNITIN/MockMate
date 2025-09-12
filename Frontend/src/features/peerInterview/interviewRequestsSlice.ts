import api from "@/lib/axios";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

type Request = {
  from: string;
  to: string;
  skillId: string;
  status: "pending" | "accepted" | "declined";
  sessionId?: string;
};

type Peer = {
  _id: string;
  username: string;
  level: string;
  skillScore: number;
  profileImage?: string;
  skills?: Array<{
    skill: string;
    score: number;
  }>;
};

interface InterviewRequestState {
  role: "interviewer" | "interviewee" | undefined;
  receivedRequests: Request[];
  sentRequests: Request[];
  Peers: Peer[];
  isLoading: boolean;
}

const initialState: InterviewRequestState = {
  role: undefined,
  receivedRequests: [],
  sentRequests: [],
  Peers: [],
  isLoading: false,
};

export const findPeers = createAsyncThunk(
  "findPeers/fetchPeers",
  async ({ userId, skillId }: { userId: string; skillId: string }) => {
    const res = await api.post("/api/interview/find-peer", { userId, skillId });
    return res.data;
  }
);

const interviewRequestsSlice = createSlice({
  name: "interviewRequests",
  initialState,
  reducers: {
    sendRequest(
      state,
      action: PayloadAction<{ from: string; to: string; skillId: string }>
    ) {
      const newRequest: Request = { ...action.payload, status: "pending" };
      state.sentRequests.push(newRequest);
    },

    receiveRequest(
      state,
      action: PayloadAction<{ from: string; to: string; skillId: string }>
    ) {
      const newRequest: Request = { ...action.payload, status: "pending" };
      state.receivedRequests.push(newRequest);
    },

    acceptRequest(
      state,
      action: PayloadAction<{
        from: string;
        to: string;
        skillId: string;
        sessionId: string;
      }>
    ) {
      const { from, to, sessionId } = action.payload;

      const req = state.receivedRequests.find(
        (r) => r.from === from && r.to === to && r.status === "pending"
      );
      if (req) {
        req.status = "accepted";
        req.sessionId = sessionId;
      }

      state.sentRequests.push({
        from,
        to,
        skillId: action.payload.skillId,
        status: "accepted",
        sessionId,
      });
    },

    declineRequest(
      state,
      action: PayloadAction<{ from: string; to: string; skillId: string }>
    ) {
      const { from, to } = action.payload;
      const req = state.receivedRequests.find(
        (r) => r.from === from && r.to === to && r.status === "pending"
      );
      if (req) req.status = "declined";
    },

    clearRequests(state) {
      state.receivedRequests = [];
      state.sentRequests = [];
    },

    addRole(
      state,
      action: PayloadAction<{ role: "interviewer" | "interviewee" }>
    ) {
      state.role = action.payload.role;
    },
  },

  extraReducers(builder) {
    builder

      .addCase(findPeers.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(findPeers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.Peers = action.payload.peers || [];
      })

      .addCase(findPeers.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const {
  sendRequest,
  receiveRequest,
  acceptRequest,
  declineRequest,
  clearRequests,
  addRole,
} = interviewRequestsSlice.actions;

export default interviewRequestsSlice.reducer;
