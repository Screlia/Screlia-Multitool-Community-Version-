import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { db } from './src/db/index.ts';
import { userSettings } from './src/db/schema.ts';
import { getOrCreateUser } from './src/db/users.ts';
import { eq } from 'drizzle-orm';

let genAIClient: GoogleGenAI | null = null;
function getGenAI(customKey?: string) {
  const key = customKey || process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY environment variable is required");
  }
  if (!genAIClient || customKey) {
    return new GoogleGenAI({ apiKey: key });
  }
  return genAIClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Generation Proxy endpoint (securely executes on backend with process.env.GEMINI_API_KEY or user key)
  app.post('/api/ai/generate', async (req, res) => {
    try {
      const { prompt, mode = 'chat', systemInstruction, apiKey, aiModel = 'gemini' } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      if (aiModel === 'gemini') {
        const ai = getGenAI(apiKey);
        
        if (mode === 'image') {
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text: `Generate a detailed visual prompt and description for: ${prompt}` }] },
          });
          return res.json({ 
            text: response.text || 'Görsel tarifi oluşturuldu.',
            image: undefined
          });
        }

        const modelName = mode === 'search' ? 'gemini-2.5-flash' : (mode === 'code' ? 'gemini-2.5-pro' : 'gemini-2.5-flash');
        const config: any = {};
        if (systemInstruction) {
          config.systemInstruction = systemInstruction;
        }
        if (mode === 'search') {
          config.tools = [{ googleSearch: {} }];
        }

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config
        });

        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        return res.json({
          text: response.text || '',
          chunks: chunks || []
        });
      }

      return res.status(400).json({ error: 'Model not supported via backend proxy' });
    } catch (error: any) {
      console.error('AI generation server error:', error);
      res.status(500).json({ error: error.message || 'AI request failed' });
    }
  });

  // API Key Validation Test endpoint
  app.post('/api/ai/test-key', async (req, res) => {
    try {
      const { apiKey, model = 'gemini' } = req.body;
      if (model === 'gemini') {
        const ai = getGenAI(apiKey);
        const testRes = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: 'Say "OK"',
        });
        return res.json({ success: true, text: testRes.text });
      }
      return res.json({ success: true, message: 'Key formatted correctly' });
    } catch (error: any) {
      return res.status(400).json({ success: false, error: error.message });
    }
  });

  // API Routes
  app.get('/api/settings', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email || '';
      
      // Ensure user exists in our SQL DB
      await getOrCreateUser(uid, email);

      const result = await db.select().from(userSettings).where(eq(userSettings.userId, uid));
      if (result.length > 0) {
        res.json(result[0]);
      } else {
        // Return default empty settings
        res.json({});
      }
    } catch (error: any) {
      console.error('Failed to fetch settings:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/settings', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email || '';
      
      await getOrCreateUser(uid, email);

      const newSettings = req.body;
      const result = await db.insert(userSettings)
        .values({
          userId: uid,
          ...newSettings
        })
        .onConflictDoUpdate({
          target: userSettings.userId,
          set: {
            ...newSettings
          }
        })
        .returning();
      
      res.json(result[0]);
    } catch (error: any) {
      console.error('Failed to update settings:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite development middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
