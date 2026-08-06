import express from 'express';
import cors from 'cors';
import { runCoordinatorAgent } from './agents/coordinatorAgent.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ONLINE', service: 'AURA Autonomous Procurement Server', geminiVersion: 'Gemini 2.5 Pro / Flash' });
});

// Process Procurement Request Endpoint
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
  console.log(`AURA Autonomous Procurement API Server running on port ${PORT}`);
});
