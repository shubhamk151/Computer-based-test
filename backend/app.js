import express from "express";
import cors from "cors";
import helmet from "helmet";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

import errorMiddleware from "./middlewares/error.middleware.js";

import studentRoutes from "./modules/users/user.route.js";
import { examRouter as examRoutes } from "./modules/exams/index.js";

const app = express();
app.use(cookieParser(process.env.COOKIE_SECRET || "default_secret"));

app.use(express.json({ limit: "50mb" }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(helmet());
app.use(bodyParser.json());

// routes
app.use("/api/v1/users", studentRoutes);
app.use("/api/v1/exams", examRoutes);
app.get("/", (req, res) => {
  res.json({ message: "Hello from the server!" });
});

app.use(errorMiddleware);

export default app;
