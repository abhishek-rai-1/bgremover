import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDb } from "./configs/mongodb.js";

// App config
const PORT = process.env.PORT || 5000;
const app = express();

// Initialize middleware
app.use(express.json());
app.use(cors());

// Api routes
app.get("/", (req, res) => res.send("Api working"));

app.listen(PORT, async () => {
  await connectDb();
  console.log(`server is running on port ${PORT}`);
});
