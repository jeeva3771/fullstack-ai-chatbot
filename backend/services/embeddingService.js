const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const generateEmbedding = async (text) => {

    const response = await ai.models.embedContent({
        model: process.env.GEMINI_EMBEDDING_MODEL,
        contents: text
    })
    console.log("Response:", response)

    const embedding = response.embeddings?.[0]?.values;

    if (!Array.isArray(embedding) || !embedding.length) {
        throw new Error("Embedding generation failed");
    }

    return embedding;
};

module.exports = { generateEmbedding };