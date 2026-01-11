const express = require("express");
const { generatePPT } = require("../controllers/pptController");

const router = express.Router();

// POST route
router.post("/generate", generatePPT);

module.exports = router;
