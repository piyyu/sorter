import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

import applicationsRouter from "./routes/applications.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/applications", applicationsRouter);

await mongoose.connect(process.env.MONGODB_URI);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
})