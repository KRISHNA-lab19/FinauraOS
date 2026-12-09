import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  ShieldCheck,
  Zap,
  Calculator,
  History,
  AlertTriangle,
  Lightbulb,
  FileText,
  Building2,
  CheckCircle2,
  RefreshCw,
  Clock,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Receipt,
  Scale,
  RotateCcw,
} from 'lucide-react';
import { BusinessProfile, Transaction, Invoice } from '../../types';
import { sendAiChatMessage, AiAssistantMode } from '../../lib/aiClient';

interface AIWorkspaceViewProps {
  profile: BusinessProfile;
  transactions?: Transaction[];
  invoices?: Invoice[];
  onOpenAddTransaction?: () => void;
  onNavigate?: (tab: any) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  statutoryBasis?: string;
  actionRecommendation?: string;
}

export const AIWorkspaceView: React.FC<AIWorkspaceViewProps> = ({
  profile,
  transactions = [],
  invoices = [],
  onOpenAddTransaction,
  onNavigate,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'reasoner' | 'insights' | 'alerts' | 'history'>('chat');
  const [assistantMode, setAssistantMode] = useState<AiAssistantMode>('financial_analyst');
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatError, setChatError] = useState<{ message: string; lastQuery: string } | null>(null);

  // Active statement metrics
  const debits = transactions.filter((t) => t.type === 'debit');
  const credits = transactions.filter((t) => t.type === 'credit');
  const totalDebits = debits.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const totalCredits = credits.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const netCashFlow = totalCredits - totalDebits;
  const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello ${profile.contactName || 'Founder'}! I am **Finai**, connected to your authorised FinauraOS workspace. Switch between **Financial Analyst** (revenue, expenses, profit margins, cash flow & financial insights) and **Compliance Assistant** (GST, TDS, ITR & MCA queries).\n\n${
        transactions.length > 0
          ? `Active authorised records synced: **${transactions.length} transactions** (Inflows: **${fmt(totalCredits)}**, Outflows: **${fmt(totalDebits)}**).`
          : `No transactions or invoices are recorded in ${profile.businessName || 'your workspace'} yet. Add entries or upload a bank statement for live financial analysis, or switch to Compliance Assistant for GST, TDS, ITR & MCA help.`
      }`,
      timestamp: 'Now',
      statutoryBasis: 'Finai Financial Analyst',
    },
  ]);

  // Reasoner Simulator State
  const [annualTurnover, setAnnualTurnover] = useState(2400000);
  const [optedTaxRegime, setOptedTaxRegime] = useState<'new_2025' | 'sec_44ada'>('sec_44ada');

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText ?? inputQuery).trim();
    if (!textToSend || isTyping) return;

    const historySnapshot = messages
      .slice(1)
      .slice(-8)
      .map((m) => ({
        role: (m.sender === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
        content: m.text,
      }));

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setChatError(null);
    setIsTyping(true);

    try {
      const data = await sendAiChatMessage({
        message: textToSend,
        assistantMode,
        history: historySnapshot,
        profile,
        transactions,
        invoices,
      });

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        statutoryBasis:
          data.source ||
          (assistantMode === 'compliance'
            ? 'Finai Compliance Assistant (GST • TDS • ITR • MCA)'
            : 'Finai Financial Analyst'),
        actionRecommendation:
          assistantMode === 'compliance'
            ? 'Verify statutory deadlines and consult a practicing CA/CS before filing.'
            : data.analyticsSummary && data.analyticsSummary.transactionCount === 0
            ? 'Upload a bank statement or add transactions in Finance Workspace to unlock full analytics.'
            : undefined,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      setChatError({
        message: err?.message || 'Unable to generate AI response. Please try again.',
        lastQuery: textToSend,
      });
    } finally {
      setIsTyping(false);
    }
  };

  const renderInlineBold = (input: string) => {
    const parts = input.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-bold text-slate-950">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const renderReadableMessage = (text: string, isUser: boolean) => {
    if (isUser) {
      return <p className="whitespace-pre-wrap leading-relaxed text-[13px] font-normal text-white">{text}</p>;
    }
    return (
      <div className="space-y-2.5 text-[13px] leading-relaxed text-slate-800">
        {text.split('\n\n').map((block, bIdx) => {
          const trimmed = block.trim();
          if (!trimmed) return null;
          if (/^#{1,4}\s+/.test(trimmed)) {
            return (
              <h4 key={bIdx} className="text-xs font-bold uppercase tracking-wide text-slate-950 border-b border-slate-200 pb-1">
                {trimmed.replace(/^#{1,4}\s+/, '')}
              </h4>
            );
          }
          if (trimmed.startsWith('|') && trimmed.includes('|')) {
            const rows = trimmed.split('\n').filter((r) => r.trim().startsWith('|'));
            if (rows.length >= 2) {
              const headers = rows[0].split('|').filter((c) => c.trim()).map((c) => c.trim());
              const bodyRows = rows.slice(2).map((r) => r.split('|').filter((c) => c.trim()).map((c) => c.trim()));
              return (
                <div key={bIdx} className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-[11px] text-left">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        {headers.map((h, i) => (
                          <th key={i} className="px-2.5 py-1.5">{h.replace(/\*\*/g, '')}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bodyRows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-2.5 py-1.5 text-slate-800">{renderInlineBold(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
          }
          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            return (
              <ul key={bIdx} className="space-y-1 pl-4 list-disc marker:text-emerald-500 text-slate-700">
                {trimmed.split('\n').map((line, lIdx) => (
                  <li key={lIdx}>{renderInlineBold(line.replace(/^[-*]\s+/, ''))}</li>
                ))}
              </ul>
            );
          }
          if (/^\d+\.\s+/.test(trimmed)) {
            return (
              <ol key={bIdx} className="space-y-1 pl-4 list-decimal marker:font-bold text-slate-700">
                {trimmed.split('\n').map((line, lIdx) => (
                  <li key={lIdx}>{renderInlineBold(line.replace(/^\d+\.\s+/, ''))}</li>
                ))}
              </ol>
            );
          }
          return (
            <p key={bIdx} className="whitespace-pre-line text-slate-800">
              {renderInlineBold(trimmed)}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                FINAI INTELLIGENCE
              </span>
              <span className="text-xs text-slate-500 font-mono">Income Tax Act 2025 Engine</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 mt-1">Finai Copilot & Statutory Engine</h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Ask any financial question, receive live commentary on your ledger and cash flow, and simulate Income Tax Act 2025 scenarios.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-slate-100 text-slate-800 px-3 py-1.5 rounded-xl font-bold border border-slate-200">
              Active Entity: {profile.businessName}
            </span>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-1 border-t border-slate-200/80 mt-6 pt-3 overflow-x-auto">
          {[
            { id: 'chat', label: 'Finai Assistant', icon: Bot },
            { id: 'reasoner', label: 'Tax Act 2025 Simulator', icon: Calculator },
            { id: 'insights', label: 'Financial Health Signals', icon: Lightbulb },
            { id: 'alerts', label: 'Statutory Alerts', icon: AlertTriangle },
            { id: 'history', label: 'Advisory Query History', icon: History },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeSubTab === tab.id
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-tab 1: AI Chat */}
      {activeSubTab === 'chat' && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden flex flex-col h-[600px]">
          {/* Mode Switcher & Grounding Header */}
          <div className="px-4 py-2.5 bg-emerald-50/70 border-b border-emerald-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-emerald-900">
                {assistantMode === 'compliance'
                  ? 'Compliance Assistant: GST • TDS • ITR • MCA'
                  : transactions.length > 0
                  ? `Financial Analyst: ${transactions.length} authorised records synced`
                  : 'Financial Analyst: Ready for your ledger & invoices'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-emerald-200">
              <button
                type="button"
                onClick={() => setAssistantMode('financial_analyst')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                  assistantMode === 'financial_analyst'
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <TrendingUp className="w-3 h-3" />
                Financial Analyst
              </button>
              <button
                type="button"
                onClick={() => setAssistantMode('compliance')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                  assistantMode === 'compliance'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Scale className="w-3 h-3" />
                Compliance (GST/TDS/ITR/MCA)
              </button>
            </div>
          </div>

          {/* Preset query chips */}
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-slate-500 font-bold shrink-0">
              {assistantMode === 'compliance' ? 'Compliance Topics:' : 'Quick Analysis:'}
            </span>
            {(assistantMode === 'compliance'
              ? [
                  'Explain GST ITC matching under Rule 36(4) & GSTR-2B',
                  'What TDS rates apply under Sec 194C vs 194J?',
                  'Summarize ITR deadlines & Income Tax Act 2025 slabs',
                  'What are annual MCA / ROC filings for my entity?',
                ]
              : [
                  'Analyze my revenue and top inflow sources',
                  'Break down my expenses by category and vendor',
                  'Calculate my net profit margin from real data',
                  'Analyze my cash flow & pending receivables',
                ]
            ).map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(chip)}
                className="px-3 py-1 bg-white border border-slate-200 hover:border-emerald-500 hover:text-emerald-700 rounded-full text-slate-800 whitespace-nowrap text-xs font-medium cursor-pointer transition-colors shadow-2xs"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Messages list */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                  </div>
                )}
                <div
                  className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
                    m.sender === 'user'
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-900 shadow-2xs'
                  }`}
                >
                  {renderReadableMessage(m.text, m.sender === 'user')}
                  {m.statutoryBasis && (
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-semibold text-emerald-800">Source: {m.statutoryBasis}</span>
                      <span className="font-mono text-[10px]">{m.timestamp}</span>
                    </div>
                  )}
                  {m.actionRecommendation && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Note: {m.actionRecommendation}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-slate-600 italic p-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-spin" />
                <span>
                  {assistantMode === 'compliance'
                    ? 'Finai Compliance Assistant is checking GST, TDS, ITR & MCA rules...'
                    : 'Finai Financial Analyst is analyzing your authorised Supabase data...'}
                </span>
              </div>
            )}
            {chatError && !isTyping && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center justify-between gap-3 text-xs text-rose-900">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{chatError.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSend(chatError.lastQuery)}
                  className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold shrink-0 cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Retry
                </button>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-4 border-t border-slate-200 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={
                  assistantMode === 'compliance'
                    ? 'Ask Finai Compliance Assistant about GST, TDS, ITR, or MCA filings...'
                    : 'Ask Finai Financial Analyst about revenue, expenses, profit margins, or cash flow...'
                }
                className="flex-1 px-4 py-3 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || isTyping}
                className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-40 flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Statutory Reasoner */}
      {activeSubTab === 'reasoner' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Income Tax Act 2025 & Sec 44ADA Calculator</h3>
            <p className="text-xs text-slate-500">
              Interactive statutory simulator comparing New Direct Tax slabs vs Presumptive 44ADA Taxation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 p-5 bg-slate-50 border border-slate-200 rounded-xl">
              <label className="text-xs font-bold text-slate-700 block">
                Estimated Annual Gross Receipts / Turnover (₹)
              </label>
              <input
                type="range"
                min="500000"
                max="10000000"
                step="100000"
                value={annualTurnover}
                onChange={(e) => setAnnualTurnover(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
              <div className="text-2xl font-extrabold text-slate-900">
                ₹{annualTurnover.toLocaleString('en-IN')}
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-slate-700 block">Tax Regime</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOptedTaxRegime('sec_44ada')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      optedTaxRegime === 'sec_44ada'
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    Presumptive Sec 44ADA (50% Profit)
                  </button>
                  <button
                    type="button"
                    onClick={() => setOptedTaxRegime('new_2025')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      optedTaxRegime === 'new_2025'
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    Standard Books (Actual P&L)
                  </button>
                </div>
              </div>
            </div>

            {/* Computation Result */}
            <div className="p-5 bg-slate-900 text-white rounded-xl space-y-4 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-emerald-400 font-bold">STATUTORY SIMULATION RESULT</div>
                <div className="mt-2">
                  <span className="text-xs text-slate-400">Deemed Taxable Income:</span>
                  <div className="text-xl font-bold text-white">
                    ₹{(annualTurnover * 0.5).toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="mt-2">
                  <span className="text-xs text-slate-400">Estimated Total Tax Liability:</span>
                  <div className="text-2xl font-extrabold text-emerald-400">
                    ₹{Math.max(0, Math.round(annualTurnover * 0.5 * 0.08)).toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] text-slate-400">With Section 87A rebate & standard deductions</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-xs text-slate-300">
                <strong>Tax Saving Tip: </strong>
                Under Section 44ADA, you are exempt from maintaining burdensome 44AA books of account and Section 44AB tax audit.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 3: Insights */}
      {activeSubTab === 'insights' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
              <Lightbulb className="w-4 h-4" />
              <span>Input Tax Credit (ITC) Maximization</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              We identified ₹14,200 of GST on cloud software invoices from foreign suppliers. Ensure invoices contain your GSTIN to claim IGST credit on GSTR-3B table 4(A)(5).
            </p>
          </div>

          <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>Working Capital Optimization</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Zeta Innovations invoice (₹2,80,000) is pending for 18 days. Sending an automated payment link via UPI reduces collection lag by an average of 4.2 days.
            </p>
          </div>
        </div>
      )}

      {/* Sub-tab 4: Alerts */}
      {activeSubTab === 'alerts' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Active Statutory AI Alerts</h3>
          <div className="space-y-3">
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
              <div className="text-xs text-rose-900 space-y-1">
                <span className="font-bold block">Critical: Section 43B(h) MSME Cutoff in 6 Days</span>
                <span>Payment of ₹85,000 to Precision Printworks must be recorded by Sept 7 to avoid tax add-back.</span>
              </div>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 space-y-1">
                <span className="font-bold block">Important: Q2 Advance Tax Installment Due Sept 15</span>
                <span>45% cumulative tax buffer of ₹1,85,000 should be deposited via Challan 280.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 5: History */}
      {activeSubTab === 'history' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Historical AI Consultations</h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-3 space-y-1">
              <div className="font-bold text-slate-900">"What are the consequences of paying MSME vendor after 45 days?"</div>
              <div className="text-slate-500">Answered: Section 43B(h) disallows deduction in FY 2026-27 + compound interest @ 3x RBI bank rate under MSMED Act.</div>
            </div>
            <div className="py-3 space-y-1">
              <div className="font-bold text-slate-900">"How to generate e-Invoices for B2B export clients?"</div>
              <div className="text-slate-500">Answered: Use standard IRP schema with LUT reference to claim zero-rated GST export benefits.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
