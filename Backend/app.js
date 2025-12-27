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

const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");

dotenv.config();

const app = express();

//Initialize client
const client = createClient({
  username: "default",
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
});

client.on("error", (err) => {
  /* handle error if needed */
  console.log("Redis connection error:", err);
});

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
      cookie: {
        secure: process.env.NODE_ENV === "production", // Set to true in production
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24, // 1 day
        sameSite: process.env.NODE_ENV === "production" ? 'none' : 'lax',
      },
    })
  );

  // Security and Optimization Middleware
  app.use(helmet());
  app.use(compression());
  app.use(morgan("dev"));

  // CORS Middleware
  const allowedOrigins = [
    "https://mock-mate-topaz.vercel.app",
    "https://localhost:5173",
    "http://localhost:5000",
  ];

  app.use(
    cors({
      origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        console.log("Origin:", origin);
        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        } else {
          return callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
    })
  );
  app.use(express.json());

  // Routes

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
    .then(() => {
      /* MongoDB connected */
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      /* MongoDB connection error */
    });

  // Start Server
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    /* Server running on port */
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
