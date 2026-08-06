import { runParserAgent } from './parserAgent.js';
import { runSourcingAgent } from './sourcingAgent.js';
import { runNegotiationAgent } from './negotiationAgent.js';
import { runComplianceAgent } from './complianceAgent.js';
import { runAuditAgent } from './auditAgent.js';

export async function runCoordinatorAgent(procurementRequest) {
  const startTime = Date.now();
  const groqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '';

  let groqAiReasoning = '';
  if (groqKey) {
    try {
      console.log('[Coordinator Agent] Running live Llama 3.3 summary via Groq...');
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{
            role: 'user',
            content: `Act as Executive Coordinator AI Agent supervising a 12-agent procurement pipeline. Summarize ZOPA counter-offer and compliance checks for ticket: "${procurementRequest.ticketText}".`
          }],
        }),
      });
      const data = await response.json();
      groqAiReasoning = data.choices?.[0]?.message?.content || 'Llama 3.3 live API processing complete.';
    } catch (e) {
      console.warn('[Coordinator Agent] Groq API call failed:', e.message);
      groqAiReasoning = 'Llama 3.3 simulation mode active.';
    }
  } else {
    groqAiReasoning = 'Llama 3.3 simulation mode active.';
  }

  // 1. Run Requirement Parser Agent
  const parserResult = await runParserAgent(procurementRequest.ticketText);

  // 2. Run Vendor Sourcing Agent
  const sourcingResult = await runSourcingAgent(parserResult.parsedOutput);

  // 3. Run Negotiation Agent
  const negotiationResult = await runNegotiationAgent(sourcingResult.selectedVendors, parserResult.parsedOutput.budget);

  // 4. Run Compliance Agent
  const complianceResult = await runComplianceAgent(negotiationResult);

  // 5. Run Audit Compiler Agent
  const auditResult = await runAuditAgent({ parserResult, sourcingResult, negotiationResult, complianceResult });

  const executionTimeMs = Date.now() - startTime;

  return {
    coordinatorAgentId: 'AGENT_6_EXECUTIVE_COORDINATOR',
    coordinatorName: 'Executive Coordinator Agent',
    geminiModel: 'llama-3.3-70b-versatile',
    geminiReasoning: groqAiReasoning,
    workflowStatus: 'AWAITING_CFO_HITL_APPROVAL',
    executionTimeMs,
    summary: {
      item: parserResult.parsedOutput.item,
      quantity: parserResult.parsedOutput.quantity,
      initialBudget: parserResult.parsedOutput.budget,
      finalNegotiatedPrice: negotiationResult.negotiatedPrice,
      savingsAchieved: negotiationResult.savingsAmount,
      vendor: negotiationResult.primaryVendor,
      costCenter: procurementRequest.costCenter || parserResult.parsedOutput.costCenter,
      cryptoHash: auditResult.cryptographicHash,
      hitlTokenRequired: true,
      hitlTokenId: `HITL-CFO-TOKEN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    },
    pipelineResults: {
      agent1: parserResult,
      agent2: sourcingResult,
      agent3: negotiationResult,
      agent4: complianceResult,
      agent5: auditResult,
    },
  };
}
