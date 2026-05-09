

const express = require("express");

const apiV1 = require("./v1");
const apiV2 = require("./v2");

const app = express();
const PORT = 3000;

// ✅ CORS simple (solo para el ejercicio)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.use("/api/v1", apiV1);
app.use("/api/v2", apiV2);

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});

