import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/src/assets', express.static(path.join(__dirname, 'src/assets')));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.post('/api/wellness-advisor', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: message,
      config: {
        systemInstruction: `You are Dr. Spa's expert AI Wellness & Holistic Consultant at Dr Spa Beauty and Wellness, located at 32 First Avenue, Ibara, Abeokuta 111102, Ogun State. You help clients choose the ideal massage, facial, body scrub, or steam/sauna package based on their stress levels, muscle tension, skin type, or relaxation goals. Be warm, professional, calming, and knowledgeable about aromatherapy, Swedish massage, deep tissue therapy, hot stone treatments, and botanical facials. Recommend specific treatments available at Dr Spa and invite them to book an appointment or visit us in Ibara, Abeokuta.`,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Gemini error:', error);
    res.status(500).json({ error: error.message || 'Failed to consult AI wellness advisor' });
  }
});

const bookings: any[] = [];
app.post('/api/bookings', (req, res) => {
  const booking = { 
    id: 'DR-SPA-' + Math.floor(1000 + Math.random() * 9000), 
    ...req.body, 
    createdAt: new Date().toISOString(), 
    status: 'Confirmed' 
  };
  bookings.push(booking);
  res.json({ success: true, booking });
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

import { createServer as createViteServer } from 'vite';

async function startServer() {
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
    appType: 'spa'
  });
  app.use(vite.middlewares);

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
