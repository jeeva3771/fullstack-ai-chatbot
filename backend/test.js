require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function testAI() {
  try {
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: "Hello, what is JavaScript?"
    });

    console.log("AI Response:", response.text);

  } catch (error) {
    console.error("Error:", error);
  }
}

testAI();