require("dotenv").config();

const {
    generateEmbedding
} = require("./services/embeddingService");

const testEmbedding = async () => {
    try {
        const result = await generateEmbedding(
            "React is a JavaScript library"
        );

        console.log("Vector Length:", result.length);

        console.log(
            "First 10 Values:",
            result.slice(0, 10)
        );

    } catch (error) {
        console.error(error.message);
    }
};

testEmbedding();