import { supabase } from './supabase';
import { BusinessProfile, Invoice, Transaction } from '../types';

export type AiAssistantMode = 'financial_analyst' | 'compliance';

export interface AiChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export interface AiChatRequest {
  message: string;
  assistantMode: AiAssistantMode;
  history?: AiChatHistoryItem[];
  profile?: BusinessProfile;
  transactions?: Transaction[];
  invoices?: Invoice[];
}

export interface AiChatResponse {
  success: boolean;
  reply: string;
  assistantMode: AiAssistantMode;
  source: string;
  dataSource: 'supabase' | 'workspace_session' | 'supabase_empty';
  analyticsSummary?: {
    transactionCount: number;
    invoiceCount: number;
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    profitMarginPct: number | null;
    netCashFlow: number;
  };
  rateLimit?: {
    remainingPerMin: number;
  };
}

export async function sendAiChatMessage(params: AiChatRequest): Promise<AiChatResponse> {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  const accessToken = sessionData?.session?.access_token;

  if (sessionError || !accessToken) {
    throw new Error('Your session has expired or you are not signed in. Please sign in to use Finai.');
  }

  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      message: params.message,
      assistantMode: params.assistantMode,
      history: params.history || [],
      workspaceContext: {
        profile: params.profile,
        transactions: params.transactions || [],
        invoices: params.invoices || [],
      },
    }),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || !payload?.success) {
    const errMsg =
      payload?.error ||
      (response.status === 401
        ? 'Authentication required. Please sign in again.'
        : response.status === 429
        ? 'Rate limit reached. Please wait a moment before sending another query.'
        : `Request failed with status ${response.status}.`);
    throw new Error(errMsg);
  }

  return {
    ...(payload as AiChatResponse),
    reply: payload.reply ?? payload.answer ?? '',
  };
}
