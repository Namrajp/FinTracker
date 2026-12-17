import express from "express";
import userRouter from "./routers/userRouter.js";

const app = express();
const PORT = process.env.PORT || 5500;

// Connect DB
import { conMongoDB } from "./config/mongodbConfig.js";
conMongoDB();
// Middlewares
app.use(express.json());

// API endpoints
app.use("/api/v1/users", userRouter);

app.get("/", (req, res) => {
  res.json({
    message: "We are Live",
  });
  console.log("We are Live!");
});

app.listen(PORT, (error) => {
  error
    ? console.log(error.message)
    : console.log(` Server is Running at http://localhost:${PORT}`);
});
