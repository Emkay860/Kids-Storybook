import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Ensure user-agent is recorded for AI Studio Build telemetry
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ GEMINI_API_KEY is not defined. Features running on Gemini API will fail until configured.");
    }
    geminiClient = new GoogleGenAI({
      apiKey: apiKey || "MISSING_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return geminiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // API HEALTH CHECK
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // GENERATE STORIES ENDPOINT
  app.post("/api/stories/generate", async (req, res) => {
    try {
      const { protagonistName, protagonistType, protagonistAttribute, genre, theme, ageGroup, tone } = req.body;
      
      const client = getGeminiClient();
      if (!process.env.GEMINI_API_KEY) {
        return res.status(400).json({ 
          error: "API Key Missing", 
          message: "Please configure your GEMINI_API_KEY in the AI Studio Settings secret menu." 
        });
      }

      const prompt = `Write a magical, high-quality, engaging child-friendly story.
Here are the details for the story:
- Protagonist Name: ${protagonistName || "Pip"}
- Protagonist Type: ${protagonistType || "Squirrel"}
- Protagonist Attribute/Personality: ${protagonistAttribute || "always eager to find shiny things"}
- Genre/Setting: ${genre || "Magic Forest"}
- Theme or Moral: ${theme || "learning to share with friends"}
- Target Age Group: ${ageGroup || "preschool"} (Adjust vocabulary level: 'toddler' is 2-4 years, very short simple words; 'preschool' is 5-7 years, playful and rhythmic; 'school_age' is 8-10 years, exciting with rich explorer verbs)
- Tone: ${tone || "whimsical"}

Requirements:
1. The story MUST be exactly 4 to 6 pages long.
2. Each page should contain 2-4 sentences (about 20 to 50 words) perfectly suited to be read aloud to children.
3. The story must capture a complete narrative plot (Beginning: introducing the hero, Middle: embarking on a friendly mission, Climax: a small challenge or puzzle, End: a warm, satisfying happy resolution with a kid-friendly moral lesson).
4. For each page, provide a detailed 'illustrationPrompt' designed for an AI image generator. The prompt should specify a kid-friendly visual style matching ${tone} and describe the scene in descriptive detail (e.g. "Warm pastel vector style, Pip the happy tiny red squirrel wearing a tiny blue scarf, holding a shining golden acorn, cheering under a tall oak tree, fantasy background, child book art"). Keep styles consistent across the prompts! Do NOT include text on images.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a professional children's book writer, visualizer, and storyteller. You create engaging, highly moral, imaginative stories that are age-appropriate and wonderful to read aloud.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { 
                type: Type.STRING, 
                description: "The title of the children's book." 
              },
              summary: { 
                type: Type.STRING, 
                description: "A short, cheerful summary of the book (1-2 sentences)." 
              },
              pages: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    pageNumber: { 
                      type: Type.INTEGER, 
                      description: "The sequential page number starting from 1." 
                    },
                    text: { 
                      type: Type.STRING, 
                      description: "The storytelling text for this page. (20-50 words)" 
                    },
                    illustrationPrompt: { 
                      type: Type.STRING, 
                      description: "A highly descriptive, rich text-to-image prompt to visualize this page. Must contain consistent style, settings, colors, and characters appropriate for kids' books." 
                    }
                  },
                  required: ["pageNumber", "text", "illustrationPrompt"]
                }
              }
            },
            required: ["title", "summary", "pages"]
          }
        }
      });

      const responseText = response.text || "{}";
      const storyData = JSON.parse(responseText.trim());
      res.json(storyData);
    } catch (error: any) {
      console.error("Story generation failed:", error);
      res.status(500).json({ error: "Story generation failed", details: error.message });
    }
  });

  // GENERATE ILLUSTRATION/IMAGE ENDPOINT
  app.post("/api/stories/illustration", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(400).json({ 
          error: "API Key Missing", 
          message: "Please configure your GEMINI_API_KEY in the Settings > Secrets view." 
        });
      }

      const client = getGeminiClient();

      try {
        // Attempt high-quality image generation using Imagen 4
        const imgResponse = await client.models.generateImages({
          model: 'imagen-4.0-generate-001',
          prompt: `${prompt}, colorful digital illustration, beautiful storybook style for children, high quality, soft focus, charming details`,
          config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '4:3', // Children's book landscape layout
          },
        });

        if (imgResponse.generatedImages && imgResponse.generatedImages[0]) {
          const base64Bytes = imgResponse.generatedImages[0].image.imageBytes;
          const imageUrl = `data:image/jpeg;base64,${base64Bytes}`;
          return res.json({ imageUrl });
        }
      } catch (imagenError: any) {
        console.warn("Imagen generation failed, falling back to gemini-2.5-flash-image:", imagenError.message);
        
        try {
          // Fallback to gemini-2.5-flash-image which supports content output
          const fallbackResp = await client.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
              parts: [
                { text: `Detailed children's book drawing illustration: ${prompt}. Keep it colorful, artistic, whimsical, beautiful child illustration style, no text on image.` }
              ]
            },
            config: {
              imageConfig: {
                aspectRatio: "4:3",
                imageSize: "1K"
              }
            }
          });

          // Look for inlineData inside candidates
          if (fallbackResp.candidates && fallbackResp.candidates[0]?.content?.parts) {
            for (const part of fallbackResp.candidates[0].content.parts) {
              if (part.inlineData) {
                const base64Bytes = part.inlineData.data;
                const imageUrl = `data:image/png;base64,${base64Bytes}`;
                return res.json({ imageUrl });
              }
            }
          }
        } catch (geminiImgError: any) {
          console.error("All AI image generation models failed:", geminiImgError);
        }
      }

      // If all AI generation models error (e.g. quota limit, safety limits, missing subscription),
      // we generate a beautiful, responsive cartoon placeholder using clean SVG code on the frontend
      // or return a structured message to fetch a themed royalty-free placeholder.
      // Returning null triggers the elegant frontend cartoon engine.
      return res.json({ imageUrl: null, fallbackReason: "generation_error" });

    } catch (error: any) {
      console.error("Illustration endpoint error:", error);
      res.status(500).json({ error: "Failed to generate illustration", details: error.message });
    }
  });

  // GENERATE TTS AUDIO NARRATION ENDPOINT (PREMIUM AUDIO)
  app.post("/api/stories/tts", async (req, res) => {
    try {
      const { text, voiceName } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required for TTS narration" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(400).json({ error: "API Key Missing" });
      }

      const client = getGeminiClient();

      try {
        const response = await client.models.generateContent({
          model: "gemini-3.1-flash-tts-preview",
          contents: [{ parts: [{ text: `Perform as a warm, highly expressive human children's book narrator reading this story page. Speak with natural child-friendly voice inflections, breathing pauses, beautiful storytelling cadences, and emotional warmth. Do NOT sound like a flat robot or digital simulator. Speak clearly, kindly, and with loving expression. Here is the story text to read: ${text}` }] }],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voiceName || 'Aoede' }, // Aoede, Puck, Charon, Kore, Fenrir, Zephyr
              }
            }
          }
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          return res.json({ audio: base64Audio, format: "pcm/24000" });
        }
      } catch (ttsErr: any) {
        console.warn("Server tts model failed or model unavailable, telling browser to use client-side SpeechSynthesis API:", ttsErr.message);
      }

      // Return a indicator so client can seamlessly fall back to browser Web Speech API
      res.json({ audio: null, useBrowserFallback: true });

    } catch (error: any) {
      console.error("TTS Endpoint error:", error);
      res.status(500).json({ error: "Failed to generate AI Voice", details: error.message });
    }
  });

  // Vite integration / Static file serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Unhandled server boot error:", err);
});
