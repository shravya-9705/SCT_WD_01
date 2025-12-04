const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); // ✅ Allow frontend to connect
app.use(express.json());

// Example API endpoint
app.get("/api/join", (req, res) => {
  res.json({ message: "Backend is connected successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
