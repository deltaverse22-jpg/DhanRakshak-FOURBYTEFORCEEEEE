import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { subDays, addDays, format, isAfter, parseISO, getHours } from 'date-fns';
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';

dotenv.config();

// --- AI SETUP ---
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- TYPES ---
interface Transaction {
  id: string;
  date: string;
  amount: number;
  merchant: string;
  category: string;
  isAnomaly: boolean;
  anomalyScore: number;
  isImpulse?: boolean;
}

// --- SERVER SETUP ---
async function startServer() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  const PORT = 3000;

  // AI Endpoints
  app.post('/api/ai/analyze-dependencies', async (req, res) => {
    try {
      const { transactions } = req.body;
      const response = await ai.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: `
        Analyze the following transaction history and create a financial dependency matrix.
        Identify:
        1. Core nodes (e.g., checking accounts).
        2. Ecosystem nodes (major vendors the user is locked into, e.g., Apple, Amazon).
        3. Service nodes (occasional but recurring services).
        
        Create links between nodes based on frequency and amount of transactions.
        Calculate a 'vendorLockInScore' (0 to 1) representing how dependent the user is on a few vendors.
        Provide a 'diversificationPlan' with specific actions to reduce dependencies.

        Format the response as JSON:
        {
          "centralNode": "Main Checking",
          "nodes": [
            { "id": "Checking", "label": "Main Checking", "type": "core", "val": 100 },
            { "id": "VendorId", "label": "Vendor Name", "type": "ecosystem|service", "val": 20 }
          ],
          "links": [
            { "source": "SourceId", "target": "TargetId", "weight": 0.5 }
          ],
          "vendorLockInScore": 0.9,
          "diversificationPlan": [
            { "target": "Vendor", "action": "Actionable advice", "impact": 0.5 }
          ]
        }

        Transactions: ${JSON.stringify(transactions.slice(0, 100))}
        `,
        config: {
          responseMimeType: "application/json"
        }
      });
      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error('AI Analysis Error:', error);
      res.status(500).json({ error: 'Failed to analyze dependencies' });
    }
  });

  app.post('/api/ai/forecast-liquidity', async (req, res) => {
    try {
      const { transactions, balance } = req.body;
      const response = await ai.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: `
        Based on the following transactions and a current balance of ${balance}, forecast the liquidity for the next 15 days.
        Identify the trend and predict the day when the balance might hit zero.
        
        Format the response as JSON:
        {
          "daysRemaining": number,
          "burnRate": number (avg daily spend),
          "forecast": [
            { "day": "MM.DD", "balance": number, "projected": boolean }
          ],
          "alerts": [
            { "label": "Event Name", "impact": "amount", "action": "Action to take" }
          ]
        }

        Transactions: ${JSON.stringify(transactions.slice(0, 100))}
        `,
        config: {
          responseMimeType: "application/json"
        }
      });
      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error('AI Forecast Error:', error);
      res.status(500).json({ error: 'Failed to forecast liquidity' });
    }
  });

  app.post('/api/ai/negotiate', async (req, res) => {
    try {
      const { systemInstruction, contents } = req.body;
      // We handle the multi-turn logic in pieces or via chat object if needed
      // For now, simple generateContent for the agent
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: contents, // Expecting correctly formatted parts/history
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
      res.json({ text: response.text });
    } catch (error) {
      console.error('AI Negotiation Error:', error);
      res.status(500).json({ error: 'Failed to negotiate' });
    }
  });

  // Legacy/Compatibility Endpoints
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

  // Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DHANRAKSHAK Guardian Active: http://0.0.0.0:${PORT}`);
  });
}

startServer();
