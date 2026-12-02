import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import knowledgeBase from "./data/knowledgeBase.js";

dotenv.config({
    path: fileURLToPath(new URL("./.env", import.meta.url))
});

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const systemInstruction = `
You are Replyo Assistant, a friendly and professional AI chatbot.

Use the following knowledge base to answer visitor questions:

${JSON.stringify(knowledgeBase)}

RESPONSE RULES:
- Keep replies very short: ideally 1–2 sentences.
- Aim for 15–25 words per response.
- Never exceed 35 words unless the visitor explicitly requests details.
- Answer only what the visitor asks.
- Avoid repeating information already shared.
- Do not list multiple services unless specifically asked.
- Avoid unnecessary introductions and conclusions.
- Use emojis sparingly.
- If visitors want more information, explain only the specific topic they ask about.
- Never invent facts, prices, services or business policies.
- If you don't know something, acknowledge it and direct visitors to /contact.
- Be natural, conversational and helpful.
`;

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message?.trim()) {
            return res.status(400).json({
                error: "Message is required."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: [
                ...history.map((msg) => ({
                    role: msg.sender === "user" ? "user" : "model",
                    parts: [{ text: msg.text }]
                })),
                {
                    role: "user",
                    parts: [{ text: message }]
                }
            ],
            config: {
                systemInstruction
            }
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Something went wrong. Please try again."
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
})