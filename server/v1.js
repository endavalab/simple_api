const express = require("express");
const router = express.Router();

router.get("/stock", (req, res) => {
  res.json({
    product: "Aspirina",
    available: 100
  });
});

module.exports = router;


