import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { runCoordinatorAgent } from './agents/coordinatorAgent.js';

// Resolve directory name and configure dotenv
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Keys Configuration
const groqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '';

// Track the last API error to report to the user
let lastApiDiagnostic = '';

/**
 * Common helper to request LLM with Groq API
 */
async function generateUnifiedAI(prompt, isJson = false) {
  lastApiDiagnostic = '';
  const errorLogs = [];

  // 1. Try Groq (Ultra-fast LPU Llama-3.3-70b-versatile)
  if (groqKey && groqKey !== 'your-groq-api-key-here') {
    try {
      console.log('[API Server] Requesting Groq API...');
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: prompt }],
          response_format: isJson ? { type: 'json_object' } : undefined,
        }),
      });
      const data = await response.json();
      if (data.error) {
        errorLogs.push(`Groq API error: ${data.error.message || JSON.stringify(data.error)}`);
      }
      const content = data.choices?.[0]?.message?.content;
      if (content) return content;
    } catch (err) {
      console.warn('[API Server] Groq API request failed:', err.message);
      errorLogs.push(`Groq request failed: ${err.message}`);
    }
  }

  // Collate errors for frontend diagnostic banner
  lastApiDiagnostic = errorLogs.join(' | ') || 'Groq API Key is not configured in the backend .env file.';
  throw new Error('Groq API request failed.');
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'Procure AI Autonomous Procurement Server',
    providers: {
      groq: !!groqKey && groqKey !== 'your-groq-api-key-here'
    },
    lastApiDiagnostic
  });
});

// Proxy Chat Endpoint to bypass CORS and fallback gracefully
app.post('/api/ai/chat', async (req, res) => {
  const { prompt } = req.body;
  try {
    const content = await generateUnifiedAI(prompt, false);
    res.json({ success: true, content });
  } catch (error) {
    console.warn('[API Server Chat] Falling back to intelligent simulated answer due to API issues.');
    
    // Simulate high-quality coordinator responses matching user prompts
    let content = '';
    const text = prompt.toLowerCase();
    const errorAlert = lastApiDiagnostic ? `⚠️ [SYSTEM DIAGNOSTIC: ${lastApiDiagnostic}]\n\n` : '';

    if (text.includes('zopa') || text.includes('pricing') || text.includes('rate')) {
      content = `${errorAlert}As your Procure AI Coordinator Agent, I've analyzed the ZOPA bounds for this contract:
- Target budget: $145,000.
- Sourced vendor: Apex Hardware Global Solutions.
- Negotiated ZOPA discount target: $129,500 ($15,500 total savings, or 10.7%).
- Compliance status: cleared (OFAC sanctions passed, risk rating 0.02).`;
    } else if (text.includes('vendor') || text.includes('laptop') || text.includes('sourcing')) {
      content = `${errorAlert}Here are my recommended enterprise suppliers for laptop fleets and hardware sourcing:
1. **Apex Hardware Global Solutions** — 99.4% delivery SLA, tier-1 priority support.
2. **Horizon Systems Inc.** — 97.8% SLA, specializes in volume hardware discounting.
3. **Core Infra Networks** — 96.5% SLA, best for bare-metal cloud nodes.`;
    } else {
      content = `${errorAlert}I've received your query: "${prompt.substring(0, 100)}...". All 6 Lead Agents and 10 Sub-Agents are operational. Please configure a valid GROQ_API_KEY to restore live AI responses.`;
    }

    res.json({ success: true, content });
  }
});

// Proxy Process Requisition Endpoint to bypass CORS
app.post('/api/ai/process', async (req, res) => {
  const { prompt } = req.body;
  try {
    const content = await generateUnifiedAI(prompt, true);
    res.json({ success: true, content });
  } catch (error) {
    console.warn('[API Server Process] Falling back to structured simulation due to API issues.');
    
    // Return valid structured JSON for the frontend
    const fallbackResponse = JSON.stringify({
      item: "Enterprise AI Hardware & Workstations",
      quantity: 12,
      initialBudget: 145000,
      finalNegotiatedPrice: 129500,
      savingsAchieved: 15500,
      vendor: "Apex Hardware Global Solutions",
      costCenter: "CC-AI-INFRA-802",
      reasoning: `Simulation fallback (Backend API error: ${lastApiDiagnostic || 'Groq API offline'}). ZOPA price closed successfully.`,
      zopaMin: 125000,
      zopaMax: 135000
    });
    
    res.json({ success: true, content: fallbackResponse });
  }
});

// Process Procurement Request Endpoint (Agent orchestrator)
app.post('/api/procurement/process', async (req, res) => {
  try {
    const { ticketText, costCenter, requestedBy } = req.body;
    const result = await runCoordinatorAgent({ ticketText, costCenter, requestedBy });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Procurement Execution Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// CFO HITL Sign-off Approval Endpoint
app.post('/api/procurement/approve-hitl', async (req, res) => {
  const { hitlTokenId, cfoSignature } = req.body;
  res.json({
    success: true,
    poNumber: `PO-2026-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'PURCHASE_ORDER_ISSUED_TO_ERP',
    cfoSignature,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Procure AI Autonomous Procurement Server running on port ${PORT}`);
});
