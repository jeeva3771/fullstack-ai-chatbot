const express = require("express");

const {
  sendMessage,
  getConversations,
  getConversationById,
} = require("../controllers/chatController");

const router = express.Router();

router.post("/", sendMessage);

router.get("/conversations", getConversations);

router.get("/conversations/:id", getConversationById);

module.exports = router;