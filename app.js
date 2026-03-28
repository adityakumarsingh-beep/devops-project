const express = require("express");

const app = express();
const PORT = 3000;

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.get("/", (req, res) => {
  res.send("🚀 Hello from DevOps CI/CD Pipeline App!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
