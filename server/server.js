const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const User = require("./models/User");
const Listing = require("./models/Listing");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/listings", require("./routes/listingRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));

app.get("/", (req, res) => {
  res.send("GharBazar API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`LISTENING ON ${PORT}`);
});
