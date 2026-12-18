
const Knowledge = require("../models/Knowledge");

const chunkText = require("../utils/chunkText");

const {
    generateEmbedding
} = require("../services/embeddingService");

const {
    retrieveContext
} = require("../services/ragService");

// Add custom document
const addKnowledge = async (req, res) => {

    try {
        const { source, content } = req.body;

        if (
            typeof source !== "string" ||
            !source.trim() ||
            typeof content !== "string" ||
            !content.trim()
        ) {
            return res.status(400).json({
                message: "Source and content are required"
            });
        }

        if (content.length > 20000) {
            return res.status(400).json({
                message: "Document is too large"
            });
        }

        const chunks = chunkText(content);

        const documents = [];

        for (let i = 0; i < chunks.length; i++) {

            const embedding =
                await generateEmbedding(chunks[i]);

            documents.push({
                source: source.trim(),
                content: chunks[i],
                embedding,
                chunkIndex: i,
                embeddingModel:
                    process.env.GEMINI_EMBEDDING_MODEL
            });
        }

        await Knowledge.insertMany(documents);

        return res.status(201).json({
            message: "Knowledge added successfully",
            totalChunks: documents.length
        });

    } catch (error) {

        console.error(error.message);

        return res.status(500).json({
            message: "Failed to add knowledge"
        });
    }
};

// Test semantic search
const searchKnowledge = async (req, res) => {

    try {
        const { question } = req.body;

        if (
            typeof question !== "string" ||
            !question.trim()
        ) {
            return res.status(400).json({
                message: "Question is required"
            });
        }

        const results =
            await retrieveContext(question.trim());

        return res.status(200).json(results);

    } catch (error) {

        console.error(error.message);

        return res.status(500).json({
            message: "Knowledge search failed"
        });
    }
};

module.exports = {
    addKnowledge,
    searchKnowledge
};
