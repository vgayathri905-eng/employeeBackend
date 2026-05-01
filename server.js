require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/users", require("./routes/user"));
app.use("/attendance", require("./routes/attendance"));
app.use("/payroll", require("./routes/payroll"));
app.use("/assets", require("./routes/asset"));
app.use("/requests", require("./routes/request"));

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
);