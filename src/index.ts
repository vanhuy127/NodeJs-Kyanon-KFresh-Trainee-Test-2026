import cookieParser from "cookie-parser";
import express from "express";
import taskRouter from "./routes/task";

require("dotenv").config();

const cors = require("cors");
const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const PORT = process.env.PORT || 8000;

app.use(express.json());

app.use("/api/v1", taskRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
