import express from "express";
import cors from "cors";
import "./index.routes.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import registerRoutes from "./index.routes.js";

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

registerRoutes(app);

app.use(errorHandler);

export default app;
