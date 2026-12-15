const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
const careerPrompt = require("./prompts/careerPrompt");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})


app.post("/api/chat", async (req, res) => { 
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Message is required.."
            })
        }

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL,
            contents: message,
            config: {
                systemInstruction: careerPrompt,
                temperature: 0.5,
                maxOutputTokens: 2048
            }
        })

        return res.status(200).json({
            reply: response.text
        })

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "AI response failed."
        })
    }
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});