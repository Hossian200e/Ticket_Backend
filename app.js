require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ import route
const loginRoutes = require("./layout/login/loginRouth");

// ✅ use route
app.use("/api", loginRoutes);

app.get("/", (req, res) => {
  res.send("Ticket Backend Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});