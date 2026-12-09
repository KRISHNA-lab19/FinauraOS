import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  Upload,
  Plus,
  SlidersHorizontal,
  CreditCard,
  FileText,
  Building2,
  UserCheck,
  Zap,
  Send,
  Scale,
  TrendingUp,
  RotateCcw,
  AlertTriangle,
  Maximize2,
} from 'lucide-react';
import { BusinessProfile, NavTab, Transaction, Invoice } from '../../types';
import { sendAiChatMessage, AiAssistantMode } from '../../lib/aiClient';
import { OperatingCapitalWhiteCard } from '../dashboard/OperatingCapitalWhiteCard';
import { CashFlowLineChart } from '../dashboard/CashFlowLineChart';
import { ExpenseDonutChart } from '../dashboard/ExpenseDonutChart';
import { RadialGaugeCard } from '../dashboard/RadialGaugeCard';
import { DualRadialRingCard } from '../dashboard/DualRadialRingCard';
import { HorizontalProgressBarList } from '../dashboard/HorizontalProgressBarList';

interface DashboardViewProps {
  profile: BusinessProfile;
  transactions?: Transaction[];
  invoices?: Invoice[];
  onNavigate: (tab: NavTab) => void;
  onOpenAI: (initialPrompt?: string) => void;
  onOpenAddTransaction?: () => void;
  onOpenCreateInvoice?: () => void;
  onOpenUploadStatement?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  transactions = [],
  invoices = [],
  onNavigate,
  onOpenAI,
  onOpenAddTransaction,
  onOpenCreateInvoice,
  onOpenUploadStatement,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'cashflow' | 'ledger' | 'documents' | 'tax' | 'invoices'>('overview');
  const [showTriageBanner, setShowTriageBanner] = useState<boolean>(true);
  const [themeMode, setThemeMode] = useState<'cyber_mint' | 'classic_light'>('cyber_mint');

  // Inline Dashboard Finai Chat Assistant State
  const [aiMode, setAiMode] = useState<AiAssistantMode>('financial_analyst');
  const [chatInput, setChatInput] = useState('');
  const [isSendingAi, setIsSendingAi] = useState(false);
  const [chatError, setChatError] = useState<{ message: string; lastQuery: string } | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const fmtInr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

  const [chatMessages, setChatMessages] = useState<
    Array<{
      id: string;
      role: 'user' | 'assistant';
      text: string;
      source?: string;
      timestamp: string;
    }>
  >([
    {
      id: 'dash-finai-welcome',
      role: 'assistant',
      text: `Hello ${profile?.contactName || 'Founder'}! I am **Finai**, ready to analyze your real authorised workspace data (${transactions.length} transactions, ${invoices.length} invoices) or assist with Indian statutory compliance (**GST, TDS, ITR, MCA**).`,
      source: 'Finai Financial Analyst',
      timestamp: 'Ready',
    },
  ]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages, isSendingAi]);

  // Dynamic calculations from real user data
  const hasData = (transactions?.length || 0) > 0 || (invoices?.length || 0) > 0;

  const totalRevenue = (transactions || [])
    .filter((t) => t.type === 'credit' && t.status === 'approved')
    .reduce((sum, t) => sum + (t.amount || 0), 0) +
    (invoices || [])
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + (inv.total || 0), 0);

  const totalExpenses = (transactions || [])
    .filter((t) => t.type === 'debit' && t.status === 'approved')
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const pendingInvoices = (invoices || []).filter((inv) => inv.status !== 'paid' && inv.status !== 'cancelled');
  const totalOutstanding = pendingInvoices.reduce((sum, inv) => sum + (inv.total || 0), 0);

  const pendingReviewTransactions = (transactions || []).filter(
    (t) => t.status === 'pending_review' || t.status === 'needs_review'
  );

  const reconciliationScore = transactions.length > 0
    ? Math.round(((transactions.length - pendingReviewTransactions.length) / transactions.length) * 100)
    : 94;

  const handleSubTabClick = (tab: typeof activeSubTab) => {
    setActiveSubTab(tab);
    if (tab === 'ledger') onNavigate('accounting');
    else if (tab === 'cashflow') onNavigate('finance');
    else if (tab === 'documents') onNavigate('documents');
    else if (tab === 'tax') onNavigate('compliance');
    else if (tab === 'invoices') onNavigate('invoices');
  };

  const handleDashboardAiSend = async (promptOverride?: string) => {
    const query = (promptOverride ?? chatInput).trim();
    if (!query || isSendingAi) return;

    const historySnapshot = chatMessages
      .slice(1)
      .slice(-8)
      .map((m) => ({
        role: m.role,
        content: m.text,
      }));

    setChatMessages((prev) => [
      ...prev,
      {
        id: `dash-u-${Date.now()}`,
        role: 'user',
        text: query,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setChatInput('');
    setChatError(null);
    setIsSendingAi(true);

    try {
      const data = await sendAiChatMessage({
        message: query,
        assistantMode: aiMode,
        history: historySnapshot,
        profile,
        transactions,
        invoices,
      });

      setChatMessages((prev) => [
        ...prev,
        {
          id: `dash-a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          source:
            data.source ||
            (aiMode === 'compliance'
              ? 'Finai Compliance Assistant (GST • TDS • ITR • MCA)'
              : 'Finai Financial Analyst'),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      setChatError({
        message: err?.message || 'Unable to generate AI response. Please try again.',
        lastQuery: query,
      });
    } finally {
      setIsSendingAi(false);
    }
  };

  const handleResetDashboardChat = () => {
    setChatError(null);
    setChatMessages([
      {
        id: `dash-finai-reset-${Date.now()}`,
        role: 'assistant',
        text: `Started a fresh **${aiMode === 'compliance' ? 'Compliance Assistant' : 'Financial Analyst'}** session for **${profile?.businessName || 'your business'}** (${transactions.length} transactions, ${invoices.length} invoices).`,
        source: aiMode === 'compliance' ? 'Finai Compliance Assistant' : 'Finai Financial Analyst',
        timestamp: 'Now',
      },
    ]);
  };

  const renderInlineBold = (input: string, isDark: boolean) => {
    const parts = input.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className={`font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const renderAssistantMarkdown = (text: string, isDark: boolean) => (
    <div className={`space-y-2 text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
      {text.split('\n\n').map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (/^#{1,4}\s+/.test(trimmed)) {
          return (
            <h4
              key={bIdx}
              className={`text-[11px] font-bold uppercase tracking-wide border-b pb-1 ${
                isDark ? 'text-emerald-300 border-slate-700/80' : 'text-slate-950 border-slate-200'
              }`}
            >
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
              <div
                key={bIdx}
                className={`overflow-x-auto rounded-lg border ${
                  isDark ? 'border-slate-700 bg-slate-900/70' : 'border-slate-200 bg-white'
                }`}
              >
                <table className="w-full text-[11px] text-left">
                  <thead
                    className={`font-bold border-b ${
                      isDark ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <tr>
                      {headers.map((h, i) => (
                        <th key={i} className="px-2.5 py-1.5">
                          {h.replace(/\*\*/g, '')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={isDark ? 'divide-y divide-slate-800' : 'divide-y divide-slate-100'}>
                    {bodyRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-1.5">
                            {renderInlineBold(cell, isDark)}
                          </td>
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
            <ul key={bIdx} className="space-y-1 pl-4 list-disc marker:text-emerald-500">
              {trimmed.split('\n').map((line, lIdx) => (
                <li key={lIdx}>{renderInlineBold(line.replace(/^[-*]\s+/, ''), isDark)}</li>
              ))}
            </ul>
          );
        }
        if (/^\d+\.\s+/.test(trimmed)) {
          return (
            <ol key={bIdx} className="space-y-1 pl-4 list-decimal marker:font-bold">
              {trimmed.split('\n').map((line, lIdx) => (
                <li key={lIdx}>{renderInlineBold(line.replace(/^\d+\.\s+/, ''), isDark)}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInlineBold(trimmed, isDark)}
          </p>
        );
      })}
    </div>
  );

  const dashboardPromptChips =
    aiMode === 'compliance'
      ? [
          {
            label: 'GST & ITC Rules',
            prompt:
              'Review GST compliance for my business including GSTR-1/2B/3B reconciliation, Section 16(2)(aa) ITC eligibility, and Rule 36(4).',
          },
          {
            label: 'TDS (194C / 194J)',
            prompt:
              'Summarize TDS rates and thresholds under Sections 194C, 194J, 194H, and 194I, along with monthly deposit and 26Q due dates.',
          },
          {
            label: 'ITR & Tax Act 2025',
            prompt:
              'Explain ITR requirements, Income Tax Act 2025 tax slabs, Section 44ADA/44AD presumptive rules, and Section 43B(h) MSME timelines.',
          },
          {
            label: 'MCA & ROC Filings',
            prompt:
              'List key annual MCA and ROC filings (AOC-4, MGT-7/7A, DIR-3 KYC, LLP Form 8 & 11) and timelines I should verify with a CA/CS.',
          },
        ]
      : [
          {
            label: 'Revenue Analysis',
            prompt:
              'Analyze my actual authorised revenue, paid invoices, pending receivables, and key revenue drivers.',
          },
          {
            label: 'Expense Breakdown',
            prompt:
              'Break down my actual business expenses by category and top vendors, showing calculations and cost optimization opportunities.',
          },
          {
            label: 'Profit Margins',
            prompt:
              'Calculate my net profit and profit margin percentage from my authorised financial data and explain assumptions.',
          },
          {
            label: 'Cash Flow & Insights',
            prompt:
              'Analyze my net cash flow, monthly inflow vs outflow dynamics, and give actionable financial insights.',
          },
        ];

  return (
    <div className={`-m-4 md:-m-8 p-4 md:p-8 min-h-screen transition-colors duration-300 ${
      themeMode === 'cyber_mint' ? 'bg-[#090e1a] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-[1440px] mx-auto space-y-6">

        {/* 1. TOP HEADER & NAVIGATION BAR (Matches screenshot header structure) */}
        <header className={`rounded-2xl p-4 border transition-all ${
          themeMode === 'cyber_mint'
            ? 'bg-[#11192a]/95 border-[#1e2f47] text-white shadow-2xl backdrop-blur-md'
            : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Left: Brand Emblem & Workspace Indicator */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/25">
                {/* Geometric hexagonal brand icon matching EIRK / FINAURA */}
                <svg className="w-6 h-6 stroke-slate-950" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-base font-extrabold tracking-wider font-geist uppercase ${
                    themeMode === 'cyber_mint' ? 'text-white' : 'text-slate-900'
                  }`}>
                    {profile?.businessName ? profile.businessName.toUpperCase().slice(0, 16) : 'FINAURA'}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border flex items-center gap-1 ${
                    themeMode === 'cyber_mint'
                      ? 'text-emerald-400 bg-emerald-950/80 border-emerald-800/60'
                      : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${themeMode === 'cyber_mint' ? 'bg-emerald-400' : 'bg-emerald-600'}`} />
                    LIVE OS
                  </span>
                </div>
                <p className={`text-[11px] ${themeMode === 'cyber_mint' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {profile?.businessName || 'Financial Intelligence & Statutory OS'}
                </p>
              </div>
            </div>

            {/* Center: Horizontal Navigation Links (Matching Screenshot Tabs) */}
            <nav className={`flex items-center gap-1 overflow-x-auto hide-scrollbar p-1 rounded-xl border ${
              themeMode === 'cyber_mint'
                ? 'bg-[#0a111e] border-[#1a293f]'
                : 'bg-slate-100 border-slate-200'
            }`}>
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'cashflow', label: 'Cash Flow' },
                { id: 'ledger', label: 'Ledger' },
                { id: 'documents', label: 'Vault' },
                { id: 'tax', label: 'GST & Tax' },
                { id: 'invoices', label: 'Invoices' },
              ].map((tab) => {
                const isActive = activeSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSubTabClick(tab.id as any)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? themeMode === 'cyber_mint'
                          ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                          : 'bg-slate-900 text-white font-bold shadow-xs'
                        : themeMode === 'cyber_mint'
                        ? 'text-slate-400 hover:text-white hover:bg-white/5'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Right: Quick Action Controls & Theme Toggle */}
            <div className="flex items-center gap-2 self-end lg:self-auto">
              {/* Import Bank Statement Quick Trigger */}
              {onOpenUploadStatement && (
                <button
                  type="button"
                  onClick={onOpenUploadStatement}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Import Statement</span>
                </button>
              )}

              {/* Add Entry Quick Trigger */}
              {onOpenAddTransaction && (
                <button
                  type="button"
                  onClick={onOpenAddTransaction}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer ${
                    themeMode === 'cyber_mint'
                      ? 'bg-[#1e2f47] hover:bg-[#283f5e] text-white border-[#2b3f5c]'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Entry</span>
                </button>
              )}

              {/* Ask Finai Pill */}
              <button
                type="button"
                onClick={() => onOpenAI('Give me an executive summary of my financial health and upcoming statutory deadlines')}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  themeMode === 'cyber_mint'
                    ? 'bg-[#131d30] border-[#1e2f47] text-slate-200 hover:text-emerald-400 hover:border-emerald-500/40'
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:text-slate-950 hover:bg-slate-200'
                }`}
                title="Open Finai Drawer"
              >
                <Sparkles className={`w-3.5 h-3.5 ${themeMode === 'cyber_mint' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <span>Finai</span>
              </button>

              {/* Aesthetic Theme Switcher Pill */}
              <button
                type="button"
                onClick={() => setThemeMode(themeMode === 'cyber_mint' ? 'classic_light' : 'cyber_mint')}
                className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  themeMode === 'cyber_mint'
                    ? 'bg-[#131d30] border-[#1e2f47] text-slate-300 hover:text-white'
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:text-black hover:bg-slate-200'
                }`}
                title="Toggle Dashboard Visual Theme"
              >
                <SlidersHorizontal className={`w-3.5 h-3.5 ${themeMode === 'cyber_mint' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <span className="hidden sm:inline">
                  {themeMode === 'cyber_mint' ? 'Mint Dark' : 'Light'}
                </span>
              </button>
            </div>

          </div>
        </header>

        {/* 2. THE 6-CARD BENTO GRID (Pixel-accurate aesthetic matching reference screenshot) */}
        <div className="space-y-6">
          
          {/* ROW 1: 3 Bento Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 items-stretch">
            
            {/* Card 1: Operating Capital High-Contrast White Card (Col 1: 3/12) */}
            <div className="xl:col-span-3 h-full">
              <OperatingCapitalWhiteCard
                totalRevenue={totalRevenue}
                totalExpenses={totalExpenses}
                totalOutstanding={totalOutstanding}
                onOpenAddTransaction={onOpenAddTransaction}
                onNavigate={onNavigate}
              />
            </div>

            {/* Card 2: Cash Dynamics Curve Line Chart (Col 2: 6/12) */}
            <div className="xl:col-span-6 md:col-span-2 xl:col-auto h-full">
              <CashFlowLineChart
                totalRevenue={totalRevenue}
                totalExpenses={totalExpenses}
                themeMode={themeMode}
              />
            </div>

            {/* Card 3: Expense Donut Chart (Col 3: 3/12) */}
            <div className="xl:col-span-3 h-full">
              <ExpenseDonutChart
                totalExpenses={totalExpenses}
                themeMode={themeMode}
              />
            </div>
          </div>

          {/* ROW 2: 3 Bento Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 items-stretch">
            
            {/* Card 4: Radial Gauge AI Audit (Col 1: 3/12) */}
            <div className="xl:col-span-3 h-full">
              <RadialGaugeCard
                accuracyRate={reconciliationScore}
                onAction={onOpenUploadStatement || (() => onNavigate('accounting'))}
                themeMode={themeMode}
              />
            </div>

            {/* Card 5: Dual Radial Rings (Col 2: 6/12) */}
            <div className="xl:col-span-6 md:col-span-2 xl:col-auto h-full">
              <DualRadialRingCard
                runwayMonths={21}
                collectionDays={11}
                themeMode={themeMode}
              />
            </div>

            {/* Card 6: Horizontal Progress Bars (Col 3: 3/12) */}
            <div className="xl:col-span-3 h-full">
              <HorizontalProgressBarList themeMode={themeMode} />
            </div>
          </div>

        </div>

        {/* 2.5 INLINE FINAI AI CHAT ASSISTANT (Connected to /api/ai/chat & Real Supabase Data) */}
        <section
          className={`rounded-2xl border overflow-hidden transition-colors ${
            themeMode === 'cyber_mint'
              ? 'bg-[#11192a] border-[#1e2f47] text-slate-100 shadow-2xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}
        >
          {/* Assistant Header & Mode Toggle */}
          <div
            className={`px-5 py-4 border-b flex flex-col md:flex-row md:items-center justify-between gap-3 ${
              themeMode === 'cyber_mint' ? 'border-[#1e2f47] bg-[#0d1524]' : 'border-slate-200 bg-slate-50/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 shadow-md shadow-emerald-500/20 shrink-0">
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className={`text-sm font-bold font-geist ${themeMode === 'cyber_mint' ? 'text-white' : 'text-slate-900'}`}>
                    Finai AI Assistant
                  </h2>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                      themeMode === 'cyber_mint'
                        ? 'bg-emerald-950/70 text-emerald-300 border-emerald-800/70'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {hasData
                      ? `${transactions.length} Txns • ${invoices.length} Invoices Synced`
                      : 'Authorised Workspace Ready'}
                  </span>
                </div>
                <p className={`text-[11px] mt-0.5 ${themeMode === 'cyber_mint' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {hasData
                    ? `Live totals: Revenue ${fmtInr(totalRevenue)} • Expenses ${fmtInr(totalExpenses)} • Receivables ${fmtInr(totalOutstanding)}`
                    : 'Ask about revenue, expenses, profit margins, cash flow, or GST/TDS/ITR/MCA compliance.'}
                </p>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-2">
              <div
                className={`p-1 rounded-xl border flex items-center gap-1 ${
                  themeMode === 'cyber_mint' ? 'bg-[#090f1b] border-[#1e2f47]' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setAiMode('financial_analyst')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    aiMode === 'financial_analyst'
                      ? themeMode === 'cyber_mint'
                        ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                        : 'bg-slate-900 text-white font-bold shadow-xs'
                      : themeMode === 'cyber_mint'
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Financial Analyst</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAiMode('compliance')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    aiMode === 'compliance'
                      ? themeMode === 'cyber_mint'
                        ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                        : 'bg-slate-900 text-white font-bold shadow-xs'
                      : themeMode === 'cyber_mint'
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Compliance (GST/TDS/ITR/MCA)</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetDashboardChat}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  themeMode === 'cyber_mint'
                    ? 'border-[#1e2f47] text-slate-400 hover:text-white hover:bg-white/5'
                    : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title="Reset conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenAI()}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  themeMode === 'cyber_mint'
                    ? 'border-[#1e2f47] text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40'
                    : 'border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
                title="Open full Finai side drawer"
              >
                <Maximize2 className="w-3 h-3" />
                <span className="hidden sm:inline">Expand</span>
              </button>
            </div>
          </div>

          {/* Quick Prompt Chips */}
          <div
            className={`px-5 py-2.5 border-b flex items-center gap-2 overflow-x-auto hide-scrollbar ${
              themeMode === 'cyber_mint' ? 'border-[#1e2f47]/80 bg-[#0b1220]' : 'border-slate-100 bg-white'
            }`}
          >
            <span className={`text-[10px] font-bold uppercase tracking-wider shrink-0 ${
              themeMode === 'cyber_mint' ? 'text-slate-500' : 'text-slate-400'
            }`}>
              Quick Prompts:
            </span>
            {dashboardPromptChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={isSendingAi}
                onClick={() => handleDashboardAiSend(chip.prompt)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer disabled:opacity-50 ${
                  themeMode === 'cyber_mint'
                    ? 'bg-[#131d30] border-[#1e2f47] text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-500 hover:bg-emerald-50/60 hover:text-slate-950'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Chat Thread */}
          <div
            ref={chatScrollRef}
            className={`px-5 py-4 space-y-3 max-h-[340px] overflow-y-auto ${
              themeMode === 'cyber_mint' ? 'bg-[#090f1b]/60' : 'bg-slate-50/40'
            }`}
          >
            {chatMessages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[88%] md:max-w-[78%] rounded-2xl px-4 py-3 border ${
                      isUser
                        ? themeMode === 'cyber_mint'
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-medium'
                          : 'bg-slate-900 text-white border-slate-900'
                        : themeMode === 'cyber_mint'
                        ? 'bg-[#131d30] border-[#1e2f47] text-slate-100'
                        : 'bg-white border-slate-200 text-slate-900 shadow-2xs'
                    }`}
                  >
                    {!isUser && (
                      <div className="flex items-center justify-between gap-3 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                            themeMode === 'cyber_mint' ? 'text-emerald-400' : 'text-emerald-700'
                          }`}
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>{msg.source || 'Finai'}</span>
                        </span>
                        <span className={`text-[10px] ${themeMode === 'cyber_mint' ? 'text-slate-500' : 'text-slate-400'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    )}
                    {isUser ? (
                      <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      renderAssistantMarkdown(msg.text, themeMode === 'cyber_mint')
                    )}
                  </div>
                </div>
              );
            })}

            {isSendingAi && (
              <div className="flex justify-start">
                <div
                  className={`rounded-2xl px-4 py-3 border flex items-center gap-2.5 text-xs ${
                    themeMode === 'cyber_mint'
                      ? 'bg-[#131d30] border-[#1e2f47] text-slate-300'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>
                    {aiMode === 'compliance'
                      ? 'Evaluating GST, TDS, ITR & MCA statutory requirements...'
                      : 'Analyzing your authorised Supabase financial data...'}
                  </span>
                </div>
              </div>
            )}

            {chatError && (
              <div
                className={`rounded-xl p-3 border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs ${
                  themeMode === 'cyber_mint'
                    ? 'bg-red-950/40 border-red-900/70 text-red-200'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                  <span>{chatError.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDashboardAiSend(chatError.lastQuery)}
                  className={`px-3 py-1 rounded-lg font-semibold text-[11px] shrink-0 cursor-pointer ${
                    themeMode === 'cyber_mint'
                      ? 'bg-red-900/80 hover:bg-red-800 text-white'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                  }`}
                >
                  Retry
                </button>
              </div>
            )}
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleDashboardAiSend();
            }}
            className={`px-5 py-3.5 border-t flex items-center gap-2.5 ${
              themeMode === 'cyber_mint' ? 'border-[#1e2f47] bg-[#0d1524]' : 'border-slate-200 bg-white'
            }`}
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={isSendingAi}
              placeholder={
                aiMode === 'compliance'
                  ? 'Ask about GST ITC, TDS sections (194C/194J), ITR slabs, or MCA filings...'
                  : 'Ask Finai about your revenue, expenses, profit margin, or cash flow...'
              }
              className={`flex-1 rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none transition-colors ${
                themeMode === 'cyber_mint'
                  ? 'bg-[#090f1b] border-[#1e2f47] text-white placeholder:text-slate-500 focus:border-emerald-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white'
              }`}
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isSendingAi}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Ask Finai</span>
            </button>
          </form>
        </section>

        {/* 3. OPTIONAL GUIDANCE & ACTION CENTER (Preserves all business capabilities) */}
        {showTriageBanner && (
          <div className={`rounded-2xl p-5 border shadow-xl space-y-4 transition-colors ${
            themeMode === 'cyber_mint'
              ? 'bg-[#11192a] border-[#1e2f47] text-white'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className={`w-4 h-4 ${themeMode === 'cyber_mint' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <h3 className={`text-sm font-bold font-geist tracking-tight ${
                  themeMode === 'cyber_mint' ? 'text-slate-100' : 'text-slate-900'
                }`}>
                  Intelligent Guidance &amp; Priority Triage
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded border ${
                  themeMode === 'cyber_mint'
                    ? 'text-emerald-400 bg-emerald-950/80 border-emerald-800/60'
                    : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                }`}>
                  {pendingReviewTransactions.length > 0
                    ? `${pendingReviewTransactions.length} Pending Review`
                    : 'System Fully Synchronized'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowTriageBanner(false)}
                  className={`text-xs cursor-pointer ${
                    themeMode === 'cyber_mint' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Dismiss
                </button>
              </div>
            </div>

            {/* Action Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  title: 'Review Transactions',
                  sub: pendingReviewTransactions.length > 0 ? `${pendingReviewTransactions.length} uncategorized entries` : 'All entries reconciled',
                  icon: CreditCard,
                  onClick: () => onNavigate('accounting'),
                },
                {
                  title: 'Client Invoicing',
                  sub: pendingInvoices.length > 0 ? `₹${totalOutstanding.toLocaleString('en-IN')} pending collection` : 'UPI QR & GST auto-invoicing',
                  icon: FileText,
                  onClick: onOpenCreateInvoice || (() => onNavigate('invoices')),
                },
                {
                  title: 'Document Vault',
                  sub: 'Bank statements & GST returns',
                  icon: Building2,
                  onClick: onOpenUploadStatement || (() => onNavigate('documents')),
                },
                {
                  title: 'CA Network',
                  sub: 'Direct audit & tax filing support',
                  icon: UserCheck,
                  onClick: () => onNavigate('ca_services'),
                },
              ].map((act, i) => {
                const Icon = act.icon;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={act.onClick}
                    className={`p-3.5 rounded-xl border text-left transition-all group cursor-pointer ${
                      themeMode === 'cyber_mint'
                        ? 'bg-[#0b1322] hover:bg-[#121c2e] border-[#1e2f47] hover:border-emerald-500/40'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Icon className={`w-4 h-4 ${themeMode === 'cyber_mint' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                      <ArrowRight className={`w-3.5 h-3.5 group-hover:translate-x-0.5 transition-all ${
                        themeMode === 'cyber_mint' ? 'text-slate-500 group-hover:text-emerald-400' : 'text-slate-400 group-hover:text-slate-900'
                      }`} />
                    </div>
                    <div className={`text-xs font-bold ${themeMode === 'cyber_mint' ? 'text-slate-100' : 'text-slate-900'}`}>
                      {act.title}
                    </div>
                    <div className={`text-[10px] mt-0.5 ${themeMode === 'cyber_mint' ? 'text-slate-400' : 'text-slate-600'}`}>
                      {act.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
