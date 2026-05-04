import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectToMongoDB } from "./config/db.js";
import studentsRouter from "./routes/studentsRoute.js";
import courseRouter from "./routes/courseRoute.js";

const app = express();
const port = process.env.PORT || 3000;

// Connect to MongoDB
connectToMongoDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static('public'));

// Routes
app.get("/", (req, res) => {
  res.send("Server is running ...");
});

app.use("/api/students", studentsRouter);
app.use("/api/courses", courseRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});