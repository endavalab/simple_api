const express = require("express");
const router = express.Router();

router.get("/stock", (req, res) => {
  res.json({
    product: "Aspirina",
    available: 100,
    reserved: 12,
    warehouse: "Central"
  });
});

module.exports = router;

