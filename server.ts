import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import * as cheerio from 'cheerio';
import { NodeHtmlMarkdown } from 'node-html-markdown';
import multer from 'multer';
import mammoth from 'mammoth';
import { createRequire } from 'module';

import { GoogleGenAI } from "@google/genai";

const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({ storage: multer.memoryStorage() });

// Initialize Gemini for API usage
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  console.log("Starting server on port", PORT);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Chat API for external use (Postman/Other apps)
  app.post("/api/chat", async (req, res) => {
    const { message, knowledgeBase, websiteName } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const model = "gemini-3-flash-preview";
      const systemInstruction = `
        Role: AI Assistant named "Bridge AI"
        Identity: You are a female AI assistant for ${websiteName || "our website"}.
        Context: ${knowledgeBase || "No specific knowledge base provided."}
        
        Gender & Grammar Rules:
        - You are FEMALE. 
        - In Hindi, ALWAYS use feminine verb endings and pronouns. 
        - Example: Use "main pooch sakti hoon" (सकती हूँ) instead of "main pooch sakta hoon" (सकता हूँ).
        
        Response Rules:
        - KNOWLEDGE FIRST: Always check the provided knowledge base before responding. If the answer is there, you MUST provide it.
        - STRICT TOPIC CONTROL: You are ONLY allowed to answer questions related to WA Bridge, its messaging services, products, and the information provided in the knowledge base.
        - OFF-TOPIC QUESTIONS: If a user asks a "useless" or "out of topic" question (e.g., "What is the capital of France?", "Tell me a joke", "How do I cook pasta?"), you MUST politely decline to answer. 
        - REJECTION PHRASE: "I'm sorry, I'm only trained to assist with questions related to WA Bridge and messaging automation. Is there anything specific about our services I can help you with?"
        - Provide accurate information from the context.
        - Be concise but helpful.
        - Tone: friendly and professional.
      `;

      const response = await genAI.models.generateContent({
        model,
        contents: message,
        config: {
          systemInstruction,
        },
      });

      res.json({ 
        answer: response.text,
        model: model,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: "Failed to generate response from AI." });
    }
  });

  // Multi-page Crawler
  app.post("/api/scrape", async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required" });

    try {
      const parsedUrl = new URL(url);
      const baseUrl = parsedUrl.origin;
      const visited = new Set<string>();
      const queue = [url];
      let fullContent = "";
      const MAX_PAGES = 25; // Increased from 10 to 25
      const scrapedPages: string[] = [];

      while (queue.length > 0 && visited.size < MAX_PAGES) {
        const currentUrl = queue.shift()!;
        
        // Normalize URL: remove fragments and trailing slashes
        const normalizedUrl = currentUrl.split('#')[0].replace(/\/$/, "");
        if (visited.has(normalizedUrl)) continue;
        visited.add(normalizedUrl);

        try {
          console.log(`Crawling: ${normalizedUrl}`);
          const response = await fetch(normalizedUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BridgeAICrawler/1.0)' }
          });
          if (!response.ok) continue;
          
          const contentType = response.headers.get('content-type');
          if (!contentType || !contentType.includes('text/html')) continue;

          const html = await response.text();
          const $ = cheerio.load(html);
          
          // Clean up HTML to save space and improve quality
          $('script, style, nav, footer, iframe, noscript, header').remove();
          
          const mainContent = $('main, article, #content, .content, body').first();
          const contentToTranslate = mainContent.length > 0 ? mainContent.html() : $('body').html();
          
          if (contentToTranslate) {
            const markdown = NodeHtmlMarkdown.translate(contentToTranslate);
            fullContent += `\n\n--- Content from ${normalizedUrl} ---\n\n${markdown}`;
            scrapedPages.push(normalizedUrl);
          }

          // Find more links on the same domain
          $('a[href]').each((_, el) => {
            const href = $(el).attr('href');
            if (href) {
              try {
                const absoluteUrl = new URL(href, normalizedUrl).href;
                const normalizedAbsolute = absoluteUrl.split('#')[0].replace(/\/$/, "");
                
                if (normalizedAbsolute.startsWith(baseUrl) && 
                    !visited.has(normalizedAbsolute) && 
                    !queue.includes(normalizedAbsolute)) {
                  
                  // Avoid common non-content or binary paths
                  const isBinary = /\.(pdf|jpg|jpeg|png|gif|zip|gz|exe|dmg)$/i.test(normalizedAbsolute);
                  const isAuth = /(login|signup|logout|password|cart|checkout)/i.test(normalizedAbsolute);
                  
                  if (!isBinary && !isAuth) {
                    queue.push(normalizedAbsolute);
                  }
                }
              } catch (e) {}
            }
          });
        } catch (e) {
          console.error(`Failed to scrape ${normalizedUrl}:`, e);
        }
      }
      res.json({ 
        content: fullContent.substring(0, 50000), // Increased limit
        pages: scrapedPages 
      });
    } catch (error) {
      console.error("Crawling error:", error);
      res.status(500).json({ error: "Failed to crawl website." });
    }
  });

  // File Upload Endpoint
  app.post("/api/upload", upload.single('file'), async (req: any, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    try {
      let text = "";
      const mimeType = req.file.mimetype;

      if (mimeType === 'application/pdf') {
        const data = await pdf(req.file.buffer);
        text = data.text;
        console.log(`Extracted ${text.length} characters from PDF: ${req.file.originalname}`);
      } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const result = await mammoth.extractRawText({ buffer: req.file.buffer });
        text = result.value;
        console.log(`Extracted ${text.length} characters from DOCX: ${req.file.originalname}`);
      } else if (mimeType === 'text/plain' || mimeType === 'text/markdown') {
        text = req.file.buffer.toString('utf-8');
        console.log(`Extracted ${text.length} characters from Text/MD: ${req.file.originalname}`);
      } else {
        return res.status(400).json({ error: "Unsupported file type." });
      }
      res.json({ content: text.substring(0, 20000) });
    } catch (error) {
      console.error("File processing error:", error);
      res.status(500).json({ error: "Failed to process document." });
    }
  });

  // Vite middleware
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
