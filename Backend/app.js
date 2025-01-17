const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const skillRoutes = require("./routes/skill");
const assessmentRoutes = require("./routes/assessment");

const { RedisStore } = require("connect-redis");
const session = require("express-session");
const { createClient } = require("redis");

dotenv.config();

const app = express();

//Initialize client
const client = createClient({
  username: "default",
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST,
    port: 18846,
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
  app.use(express.json());

  // Routes
  app.use("/api/auth", authRoutes); // Authentication Routes
  app.use("/api/skills", skillRoutes); // Skill Routes (newly added)
  app.use("/api/assessments", assessmentRoutes);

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
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();
