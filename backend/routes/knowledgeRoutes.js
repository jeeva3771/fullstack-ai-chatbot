const express = require("express");

const {
  addKnowledge,
  searchKnowledge,
} = require("../controllers/knowledgeController");

const router = express.Router();

router.post("/", addKnowledge);

router.post("/search", searchKnowledge);

module.exports = router;
