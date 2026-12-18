const mongoose = require("mongoose");

const knowledgeSchema = new mongoose.Schema(
    {
        source: {
            type: String,
            required: true
        },

        content: {
            type: String,
            required: true
        },

        embedding: {
            type: [Number],
            required: true
        },

        chunkIndex: {
            type: Number,
            required: true
        },

        embeddingModel: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Knowledge",
    knowledgeSchema
);