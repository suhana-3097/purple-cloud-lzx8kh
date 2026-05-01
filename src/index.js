const mongoose = require("mongoose");
const express = require("express");
const app = express();

// 1. Connection String
const MONGO_URI =
  "mongodb+srv://syedsuhana8632_db_user:Sana%40123@cluster0.qyhcua6.mongodb.net/?appName=Cluster0";

// 2. Database Connection
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ DB Connected Successfully"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

// 3. Basic Route
app.get("/", (req, res) => {
  res.send("Server is running and DB is connected!");
});

// 4. Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server live on port ${PORT}`);
});
