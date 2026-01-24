import express from "express";
import cors from "cors";

const app = express();

const corsEnv = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(cors({ origin: corsEnv, credentials: true }));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// Register application routes
import "./index.routes.js";

export default app;
