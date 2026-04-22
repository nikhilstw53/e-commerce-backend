require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// DB connect
connectDB();
app.use(cors());


// middleware
app.use(express.json());

// routes
app.use("/api/auth", require("./routes/authRoutes"));

// protected route (your flow)
const auth = require("./middleware/authMiddleware");

app.get("/profile", auth, (req, res) => {
  res.json({
    msg: "Protected route access",
    user: req.user,
  });
});

// start server
app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
);
