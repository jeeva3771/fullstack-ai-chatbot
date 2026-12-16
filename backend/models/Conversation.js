const mongoose = require("mongoose");

const messagesSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const conversationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "New chat",
    },
    messages: {
      type: [messagesSchema],
      default: [],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("conversation", conversationSchema);
