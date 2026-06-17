import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini SDK client helper
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API for story generation
app.post("/api/generate-story", async (req, res) => {
  const { childName, childAge, guardian, sleepWish } = req.body;

  if (!childName || !sleepWish) {
    return res.status(400).json({ error: "Missing required child profile or sleep wish input." });
  }

  try {
    const ai = getGeminiClient();
    
    const prompt = `Write a short, highly soothing, repetitive bedtime story (about 120-180 words) for a child named ${childName} (Age ${childAge}).
The child requested this quiet dream wish: "${sleepWish}".
The story must feature their sleep guardian "${guardian}" guiding them safely.

CRITICAL STORIES GUIDELINES:
1. Extremely slow pacing: Use brief, gentle sentences. Include deep breathing pacing cues in brackets like "[Breathe in slowly... hold... breathe out...]" between paragraphs to help the child sync their breaths, repeating this 3 times during the story.
2. High sleep suggestibility: Focus heavily on feelings of warmth, softness, heavy eyelids, closing eyes, floating on clouds, drifting away, resting sleepy muscles. Do not include any exciting, scary, loud, or fast-paced actions.
3. Repetitive wording: Use peaceful sleep vocabulary repeatedly (e.g. "cozy", "soft", "drift", "pillow", "heavier", "calmer").
4. Structure the output as text. The first line should be a beautiful, short, relaxing title. Followed by a blank line, then the body paragraphs with breathing inline markers.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional, licensed child sleep therapist and creative bedtime fiction writer. You write ultra-calm, hypnotic sleep fables for young children that lower heart rate, reduce screen stimulation, and lead to easy drifting. Never write fast-paced stories.",
        temperature: 0.8,
      }
    });

    const outputText = response.text || "";
    const lines = outputText.split("\n").filter(l => l.trim().length > 0);
    
    // Parse title
    let title = `${childName}'s Starry Sleep Wish`;
    let bodyText = outputText;

    if (lines.length > 0 && lines[0].length < 60 && !lines[0].includes("[")) {
      title = lines[0].replace(/Title:|\*/gi, "").trim();
      bodyText = lines.slice(1).join("\n\n").trim();
    }

    res.json({
      title,
      text: bodyText,
      guardian,
      wish: sleepWish,
      id: "ai_" + Date.now().toString(),
      createdAt: new Date().toLocaleDateString()
    });

  } catch (error: any) {
    console.error("Story generation failed:", error);
    res.status(500).json({ 
      error: "Could not create a celestial story at this moment.",
      details: error.message || error 
    });
  }
});

// Health check API
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Vite Middleware & Static hosting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
