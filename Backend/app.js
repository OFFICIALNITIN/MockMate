const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const roleRoutes = require("./routes/role");
const assessmentRoutes = require("./routes/assessment");
const uploadRoute = require("./routes/upload.js");
const roadmapRoutes = require("./routes/roadmaps");
const userRoutes = require("./routes/users.js");
const skillsRoutes = require("./routes/skills.js");
const interviewRoutes = require("./routes/interview");
const meetingRoutes = require("./routes/meetingRoute.js");

const { RedisStore } = require("connect-redis");
const session = require("express-session");
const { createClient } = require("redis");
const { ExpressPeerServer } = require("peer");
const cors = require("cors");

dotenv.config();

const app = express();
const server = require("http").createServer(app);

const peerServer = ExpressPeerServer(server, {
  debug: true,
  path: "/",
});

//Initialize client
const client = createClient({
  username: "default",
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST,
    port: 11354,
  },
});

client.on("error", (err) => console.log("Redis Client Error", err));

async function startServer() {
  // Connect to Redis
  await client.connect();

  // Setup session store with Redis
  const redisStore = new RedisStore({
    client: client,
    prefix: "my-app:",
  });

  app.use(
    session({
      store: redisStore,
      resave: false,
      saveUninitialized: false,
      secret: process.env.SESSION_SECRET,
    })
  );

  // Middleware
  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    })
  );
  app.use(express.json());

  // Routes
  app.use("/peerjs", peerServer);
  app.use("/api/auth", authRoutes); // Authentication Routes
  app.use("/api/roles", roleRoutes);
  app.use("/api/assessments", assessmentRoutes);
  app.use("/api/upload", uploadRoute);
  app.use("/api/roadmap", roadmapRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/skills", skillsRoutes);
  app.use("/api/interview", interviewRoutes);
  app.use("/api/meeting", meetingRoutes);

  // Test Route
  app.get("/", (req, res) => {
    res.send("MockMate Backend is Running!");
  });

  // Connect to MongoDB
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected..."))
    .catch((err) => console.log("MongoDB connection error:", err));

  // Start Server
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();
