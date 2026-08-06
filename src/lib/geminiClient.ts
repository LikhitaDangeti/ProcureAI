const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface GeminiAgentOutput {
  item: string;
  quantity: number;
  initialBudget: number;
  finalNegotiatedPrice: number;
  savingsAchieved: number;
  vendor: string;
  costCenter: string;
  reasoning: string;
  zopaMin: number;
  zopaMax: number;
}

/**
 * Route request to local Express backend server proxy to bypass CORS blocks
 */
async function callServerProxy(route: string, prompt: string): Promise<string> {
  const response = await fetch(`${BASE_URL}${route}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Server proxy failed to generate response');
  }

  const result = await response.json();
  return result.content;
}

/**
 * Processes a procurement requisition ticket through proxy.
 * Returns structured JSON with ZOPA pricing analysis.
 */
export async function processProcurementWithGemini(ticketText: string, costCenter: string): Promise<GeminiAgentOutput> {
  const prompt = `You are an Autonomous Executive Procurement AI Agent supervising a pipeline of 12 sub-agents.
Parse the following procurement requisition ticket and generate a structured JSON negotiation & compliance analysis:

Ticket Text: "${ticketText}"
Cost Center: "${costCenter}"

Return strictly a valid JSON object matching this schema (no markdown, no backticks, plain JSON):
{
  "item": "Extracted Item Name",
  "quantity": Number,
  "initialBudget": Number,
  "finalNegotiatedPrice": Number,
  "savingsAchieved": Number,
  "vendor": "Best Sourced Supplier Name",
  "costCenter": "${costCenter}",
  "reasoning": "Explain in simple, detailed terms that any layperson can understand: 1. Where the data was gathered (e.g. matching the ticket details against internal supplier rating directories and OFAC risk databases). 2. How the budget was analyzed. 3. How the game-theoretic ZOPA (Zone of Possible Agreement) discount range was calculated to achieve a mutually beneficial negotiated final price (including the exact discount percentage from initial budget). 4. How compliance checks confirm alignment with corporate spending policy and regulatory standards.",
  "zopaMin": Number,
  "zopaMax": Number
}`;

  try {
    const responseText = await callServerProxy('/api/ai/process', prompt);
    const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson);

    return {
      item: parsed.item || 'Procured Workstations & Hardware',
      quantity: Number(parsed.quantity) || 12,
      initialBudget: Number(parsed.initialBudget) || 145000,
      finalNegotiatedPrice: Number(parsed.finalNegotiatedPrice) || 131950,
      savingsAchieved: Number(parsed.savingsAchieved) || 13050,
      vendor: parsed.vendor || 'Apex Hardware Global Solutions',
      costCenter: parsed.costCenter || costCenter,
      reasoning: parsed.reasoning || 'AI game-theoretic ZOPA counter-offer accepted.',
      zopaMin: Number(parsed.zopaMin) || 125000,
      zopaMax: Number(parsed.zopaMax) || 135000,
    };
  } catch (err) {
    console.warn('[AI Client] Proxy call failed, using fallback:', err);
    return createFallbackOutput(ticketText, costCenter);
  }
}

/**
 * Send a free-form chat message to AI via server proxy.
 * This powers the Executive AI Chat page.
 */
export async function chatWithGemini(userMessage: string): Promise<string> {
  const prompt = `You are the Procure AI Executive Coordinator Agent — an autonomous AI procurement assistant.
You supervise 6 Lead Agents and 10 Sub-Agents that handle:
1. Requirement Parsing (Jira/ServiceNow tickets)
2. Vendor Sourcing & Sanctions Screening (OFAC watchlists)
3. Game-Theoretic ZOPA Price Negotiation
4. FCPA/GDPR Compliance & Fraud Detection
5. SHA-256 Cryptographic Audit Trail Compilation
6. Executive Coordination & CFO Human-In-The-Loop Approval

Respond helpfully and concisely to the user's procurement query. If they ask about pricing, give realistic estimates. If they ask about vendors, suggest plausible enterprise suppliers. Always stay in character as a sophisticated AI procurement agent.

User message: "${userMessage}"`;

  try {
    return await callServerProxy('/api/ai/chat', prompt);
  } catch (err: any) {
    console.error('[AI Client Chat] Proxy error:', err);
    const errorMsg = err?.message || String(err);
    return `⚠️ AI Proxy Error: ${errorMsg}. Make sure your Express server is running on port 3001 and API keys are properly set in the root .env file.`;
  }
}

/**
 * Quick connection check — queries backend health status
 */
export async function testGeminiConnection(): Promise<{ connected: boolean; model: string; error?: string }> {
  try {
    const response = await fetch(`${BASE_URL}/api/health`);
    if (!response.ok) throw new Error('Backend offline');
    const result = await response.json();
    
    let activeModel = 'Local Simulation Only';
    if (result.providers.groq) activeModel = 'Llama 3.3 (via Groq LPU)';

    const connected = !!result.providers.groq;

    return { connected, model: activeModel, error: connected ? undefined : 'No active Groq key set in .env' };
  } catch (err: any) {
    return { connected: false, model: 'none', error: 'Express backend server on port 3001 is offline' };
  }
}

function createFallbackOutput(ticketText: string, costCenter: string): GeminiAgentOutput {
  const estimatedBudget = ticketText.includes('185') ? 185000
    : ticketText.includes('250') ? 250000
    : ticketText.includes('95') ? 95000
    : ticketText.includes('240') ? 240000
    : 145000;
  const finalPrice = Math.round(estimatedBudget * 0.91);
  return {
    item: ticketText.substring(0, 60) || 'Enterprise AI Hardware',
    quantity: 12,
    initialBudget: estimatedBudget,
    finalNegotiatedPrice: finalPrice,
    savingsAchieved: estimatedBudget - finalPrice,
    vendor: 'Apex Hardware Global Solutions',
    costCenter,
    reasoning: 'Simulation fallback — ZOPA calculation completed. Add a valid GROQ_API_KEY to the backend .env for live AI responses.',
    zopaMin: Math.round(estimatedBudget * 0.85),
    zopaMax: Math.round(estimatedBudget * 0.93),
  };
}
