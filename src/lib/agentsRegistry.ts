import { LeadAgentInfo } from '@/types';

export const AGENTS_REGISTRY: LeadAgentInfo[] = [
  {
    id: 'AGENT_1',
    name: '1. REQUIREMENT PARSER AGENT',
    fileRef: '/server/agents/parserAgent.js',
    geminiModel: 'llama-3.3-70b-versatile',
    description: 'Ingests raw unstructured ticket text (Jira/ServiceNow), extracts technical specifications, verifies cost-center budget allocations, and validates schema constraints.',
    subAgents: [
      {
        id: 'SUB_1A',
        name: 'SUB-AGENT 1A: Specification Extractor Sub-Agent',
        description: 'Ingests raw ticket text (Jira/ServiceNow) and parses technical specs, quantity, and budget.',
        status: 'IDLE',
      },
      {
        id: 'SUB_1B',
        name: 'SUB-AGENT 1B: Budget & Deadline Validator Sub-Agent',
        description: 'Evaluates ticket urgency, checks department cost-center balances in DB, and enforces Zod schema outputs.',
        status: 'IDLE',
      },
    ],
  },
  {
    id: 'AGENT_2',
    name: '2. VENDOR SOURCING AGENT',
    fileRef: '/server/agents/sourcingAgent.js',
    geminiModel: 'llama-3.3-70b-versatile',
    description: 'Queries internal PostgreSQL supplier ratings, checks SLA compliance, and cross-screens vendor tax IDs against global watchlists.',
    subAgents: [
      {
        id: 'SUB_2A',
        name: 'SUB-AGENT 2A: Vendor Historical Profiler Sub-Agent',
        description: 'Queries internal PostgreSQL DB for past supplier performance ratings, delivery SLA compliance, and historical prices.',
        status: 'IDLE',
      },
      {
        id: 'SUB_2B',
        name: 'SUB-AGENT 2B: Risk & Sanctions Screening Sub-Agent',
        description: 'Cross-checks vendor tax IDs, corporate ownership, and global watchlists to ensure vendor legitimacy before outreach.',
        status: 'IDLE',
      },
    ],
  },
  {
    id: 'AGENT_3',
    name: '3. NEGOTIATION AGENT',
    fileRef: '/server/agents/negotiationAgent.js',
    geminiModel: 'llama-3.3-70b-versatile',
    description: 'Executes game-theoretic ZOPA counter-offer calculations and drafts multi-turn supplier negotiation email exchanges.',
    subAgents: [
      {
        id: 'SUB_3A',
        name: 'SUB-AGENT 3A: Game-Theoretic Strategy Sub-Agent',
        description: 'Calculates ZOPA (Zone of Possible Agreement), target discount thresholds, and optimal counter-offer price bounds.',
        status: 'IDLE',
      },
      {
        id: 'SUB_3B',
        name: 'SUB-AGENT 3B: Email Communication Sub-Agent',
        description: 'Drafts professional multi-turn negotiation emails to suppliers via Nodemailer/SendGrid simulation endpoints.',
        status: 'IDLE',
      },
    ],
  },
  {
    id: 'AGENT_4',
    name: '4. TRANSACTION SCANNING & POLICY AGENT',
    fileRef: '/server/agents/complianceAgent.js',
    geminiModel: 'llama-3.3-70b-versatile',
    description: 'Scans deal transactions for duplicate invoice risks, split-purchasing tricks, FCPA anti-bribery regulations, and GDPR data terms.',
    subAgents: [
      {
        id: 'SUB_4A',
        name: 'SUB-AGENT 4A: Fraud & Anomaly Detector Sub-Agent',
        description: 'Scans deals for duplicate invoice risks, split-purchasing evasion tricks, and sudden bank routing modifications.',
        status: 'IDLE',
      },
      {
        id: 'SUB_4B',
        name: 'SUB-AGENT 4B: Regulatory & Corporate Policy Sub-Agent',
        description: 'Validates terms against FCPA anti-bribery regulations, GDPR data terms, and internal spending approval hierarchies.',
        status: 'IDLE',
      },
    ],
  },
  {
    id: 'AGENT_5',
    name: '5. EVIDENCE & AUDIT COMPILER AGENT',
    fileRef: '/server/agents/auditAgent.js',
    geminiModel: 'llama-3.3-70b-versatile',
    description: 'Collates prompt logs, email transcripts, and policy badges into an immutable SHA-256 cryptographic audit hash dossier.',
    subAgents: [
      {
        id: 'SUB_5A',
        name: 'SUB-AGENT 5A: Lineage & Transcript Builder Sub-Agent',
        description: 'Collates initial tickets, prompt logs, email negotiation chains, and policy validation pass/fail badges.',
        status: 'IDLE',
      },
      {
        id: 'SUB_5B',
        name: 'SUB-AGENT 5B: Cryptographic Proof & PDF Generator Sub-Agent',
        description: 'Computes SHA-256 verification hashes for the execution trail and compiles an auditor-ready PDF dossier.',
        status: 'IDLE',
      },
    ],
  },
  {
    id: 'AGENT_6',
    name: '6. EXECUTIVE COORDINATOR AGENT',
    fileRef: '/server/agents/coordinatorAgent.js',
    geminiModel: 'llama-3.3-70b-versatile',
    description: 'Orchestrates full sub-agent pipeline execution, streams live telemetry to React frontend, enforces CFO HITL approval tokens, and issues POs to ERP.',
    subAgents: [],
  },
];
