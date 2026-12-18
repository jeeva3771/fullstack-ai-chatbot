
const Knowledge = require("../models/Knowledge");

const {
    generateEmbedding
} = require("./embeddingService");

// Calculate vector similarity
const cosineSimilarity = (a, b) => {

    if (!a.length || a.length !== b.length) {
        return -1;
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < a.length; i++) {

        dotProduct += a[i] * b[i];

        magnitudeA += a[i] * a[i];

        magnitudeB += b[i] * b[i];
    }

    const denominator =
        Math.sqrt(magnitudeA) *
        Math.sqrt(magnitudeB);

    if (denominator === 0) {
        return -1;
    }

    return dotProduct / denominator;
};

// Retrieve relevant documents
const retrieveContext = async (question) => {

    const documents = await Knowledge.find({
        embeddingModel:
            process.env.GEMINI_EMBEDDING_MODEL
    })
        .select("source content embedding chunkIndex")
        .lean();

    if (!documents.length) {
        return [];
    }

    // Convert question into vector
    const questionEmbedding =
        await generateEmbedding(question);

    // Calculate similarity for every chunk
    const rankedDocuments = documents.map((doc) => ({

        source: doc.source,

        content: doc.content,

        chunkIndex: doc.chunkIndex,

        score: cosineSimilarity(
            questionEmbedding,
            doc.embedding
        )
    }));

    // Sort highest similarity first
    return rankedDocuments
        .filter((doc) => doc.score > 0.5)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
};

module.exports = {
    cosineSimilarity,
    retrieveContext
};
