export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: string;
}

export interface SubAgentInfo {
  id: string;
  name: string;
  description: string;
  status: 'IDLE' | 'RUNNING' | 'COMPLETED' | 'VERIFIED';
  details?: Record<string, any>;
}

export interface LeadAgentInfo {
  id: string;
  name: string;
  fileRef: string;
  description: string;
  geminiModel: 'gemini-2.5-flash' | 'gemini-2.5-pro' | 'gemini-1.5-pro';
  subAgents: SubAgentInfo[];
}

export interface ProcurementResult {
  coordinatorAgentId: string;
  coordinatorName: string;
  geminiModel: string;
  workflowStatus: string;
  executionTimeMs: number;
  summary: {
    item: string;
    quantity: number;
    initialBudget: number;
    finalNegotiatedPrice: number;
    savingsAchieved: number;
    vendor: string;
    costCenter: string;
    cryptoHash: string;
    hitlTokenRequired: boolean;
    hitlTokenId: string;
  };
  pipelineResults: Record<string, any>;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  sender_avatar?: string;
  content: string;
  created_at: string;
  is_bot?: boolean;
}
