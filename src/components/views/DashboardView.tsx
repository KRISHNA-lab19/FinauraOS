import React, { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  Clock,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  FileText,
  CreditCard,
  Building2,
  UserCheck,
  ChevronRight,
  Info,
  Calendar,
  X,
  Upload,
  Plus,
} from 'lucide-react';
import { BusinessProfile, NavTab, ViewPeriod, Transaction, Invoice } from '../../types';
import { NextBestAction } from '../NextBestAction';
import { ContextTooltip } from '../ContextTooltip';
import { ExplainWhyCard } from '../ExplainWhyCard';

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
  const [period, setPeriod] = useState<ViewPeriod>('daily');
  const [showFirstTimeBanner, setShowFirstTimeBanner] = useState(true);
  const [showProgressiveFeatures, setShowProgressiveFeatures] = useState(false);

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

  const overdueInvoices = (invoices || []).filter(
    (inv) => inv.status === 'overdue' || (inv.dueDate && new Date(inv.dueDate) < new Date() && inv.status !== 'paid')
  );

  const pendingReviewTransactions = (transactions || []).filter(
    (t) => t.status === 'pending_review' || t.status === 'needs_review'
  );

  const netCashFlow = totalRevenue - totalExpenses;
  const isProfit = netCashFlow >= 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* 26. FIRST-TIME USER MODE BANNER */}
      {showFirstTimeBanner && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5 text-slate-100" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="text-sm font-bold text-slate-900 font-geist">
                  LIVE WORKSPACE ACTIVE
                </div>
                <span className="text-[10px] bg-white border border-slate-200 text-slate-700 font-semibold px-2 py-0.5 rounded-full uppercase">
                  {profile?.persona || 'business'}
                </span>
                {!hasData && (
                  <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Awaiting Records
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {hasData
                  ? 'Finaura is monitoring your real business cash flow, vendor expenses, and statutory GST compliance in real-time.'
                  : 'Your workspace is ready with zero simulated data. Import a bank statement or record your first entry to generate automated intelligence.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowFirstTimeBanner(false)}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline whitespace-nowrap self-end md:self-center cursor-pointer"
          >
            Don't show this again
          </button>
        </div>
      )}

      {/* Greeting Header & Integrated View Period Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium font-geist">
            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>•</span>
            <span className="text-slate-900 font-semibold">{profile?.businessName || 'My Business'}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-lg md:text-xl font-bold text-slate-900 font-geist tracking-tight">
              {(() => {
                const hour = new Date().getHours();
                const timelineGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
                const rawName = profile?.contactName?.trim() ? profile.contactName.trim().split(/\s+/)[0] : 'Founder';
                const personName = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
                return `${timelineGreeting}, ${personName}.`;
              })()}
            </h1>

            {/* Time-Period Filters positioned directly with the heading */}
            <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg text-xs font-semibold border border-slate-200" role="group" aria-label="Dashboard time period">
              <button
                type="button"
                onClick={() => setPeriod('daily')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  period === 'daily'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Daily Brief
              </button>
              <button
                type="button"
                onClick={() => setPeriod('weekly')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  period === 'weekly'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Weekly
              </button>
              <button
                type="button"
                onClick={() => setPeriod('monthly')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  period === 'monthly'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            {period === 'daily' && (hasData ? `Here's what matters today for ${profile?.businessName || 'your business'}.` : "Your daily financial overview. Record entries to track metrics.")}
            {period === 'weekly' && "Your week in finance: Cash balance, pending receivables & statutory calendar."}
            {period === 'monthly' && "Your month in finance: Revenue inflow, expense variance & compliance filings."}
          </p>
        </div>

        {/* Quick Top Operations */}
        <div className="flex items-center gap-2">
          {onOpenUploadStatement && (
            <button
              type="button"
              onClick={onOpenUploadStatement}
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-slate-600" />
              <span>Import CSV</span>
            </button>
          )}
          {onOpenAddTransaction && (
            <button
              type="button"
              onClick={onOpenAddTransaction}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Entry</span>
            </button>
          )}
        </div>
      </div>

      {/* 09. UNIVERSAL NEXT BEST ACTION COMPONENT */}
      {!hasData ? (
        <NextBestAction
          category="Getting Started"
          title="Import Bank Statement or Record First Transaction"
          subtitle="Upload your bank statement (CSV/PDF) or record an entry to start tracking real-time profitability and GST deductions."
          urgency="important"
          whyAmISeeingThis="No transactions recorded yet. Real insights require your real business transactions."
          whatShouldIDo="Upload your bank statement (CSV) or manually add your first income/expense transaction."
          whatHappensNext="Finaura AI will automatically categorize line items, calculate net margin, and track GST credits."
          actionLabel="Upload Statement / Add Entry"
          onAction={onOpenUploadStatement || onOpenAddTransaction || (() => onNavigate('accounting'))}
          onAskCA={() => onNavigate('ca_services')}
        />
      ) : pendingReviewTransactions.length > 0 ? (
        <NextBestAction
          category="Primary Focus Today"
          title={`Review ${pendingReviewTransactions.length} Uncategorized Transaction${pendingReviewTransactions.length > 1 ? 's' : ''}`}
          subtitle="Unclassified vendor expenses may reduce your Input Tax Credit eligibility for the upcoming GSTR-3B filing."
          urgency="urgent"
          whyAmISeeingThis={`${pendingReviewTransactions.length} transaction(s) have suggested categories waiting for your confirmation.`}
          whatShouldIDo="Confirm categories in Accounting. Takes under 45 seconds with 1-click approvals."
          whatHappensNext="Legitimate business expenses will automatically reduce your net taxable income."
          actionLabel={`Review ${pendingReviewTransactions.length} Item${pendingReviewTransactions.length > 1 ? 's' : ''}`}
          onAction={() => onNavigate('accounting')}
          onAskCA={() => onNavigate('ca_services')}
        />
      ) : overdueInvoices.length > 0 ? (
        <NextBestAction
          category="Receivables Priority"
          title={`Follow Up on Overdue Invoice: ₹${overdueInvoices[0].total.toLocaleString('en-IN')}`}
          subtitle={`${overdueInvoices[0].clientName} (Invoice #${overdueInvoices[0].invoiceNumber}) is overdue.`}
          urgency="urgent"
          whyAmISeeingThis={`Due date was ${overdueInvoices[0].dueDate}. Automated follow-up reminder is recommended.`}
          whatShouldIDo="Send a polite reminder with dynamic UPI payment QR code."
          whatHappensNext="Customer can scan and settle immediately via UPI or NEFT."
          actionLabel="View Overdue Invoice"
          onAction={() => onNavigate('invoices')}
          onAskCA={() => onNavigate('ca_services')}
        />
      ) : (
        <NextBestAction
          category="Financial Health"
          title="All Transactions Reconciled & Up to Date"
          subtitle="All recorded business entries are categorized and client receivables are on track."
          urgency="normal"
          whyAmISeeingThis="No pending review items or overdue payments detected."
          whatShouldIDo="Create a new client invoice or review this month's statutory tax projections."
          whatHappensNext="Finaura will continue monitoring ledger drift and compliance deadlines."
          actionLabel="Create Invoice"
          onAction={onOpenCreateInvoice || (() => onNavigate('invoices'))}
          onAskCA={() => onNavigate('ca_services')}
        />
      )}

      {/* Key Metrics Row (With Tooltips for Term Clarity) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Revenue">Revenue (MTD)</ContextTooltip>
            {hasData && (
              <span className={`text-[11px] font-bold ${totalRevenue > 0 ? 'text-emerald-700' : 'text-slate-500'}`}>
                {totalRevenue > 0 ? 'Active' : '₹0'}
              </span>
            )}
          </div>
          <div className="text-xl md:text-2xl font-bold text-slate-900 font-geist">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {hasData
              ? `From ${transactions.filter((t) => t.type === 'credit').length} credit transactions`
              : 'No sales recorded yet'}
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Expenses">Total Expenses</ContextTooltip>
            {hasData && (
              <span className={`text-[11px] font-bold ${totalExpenses > 0 ? 'text-rose-700' : 'text-slate-500'}`}>
                {totalExpenses > 0 ? 'Tracked' : '₹0'}
              </span>
            )}
          </div>
          <div className="text-xl md:text-2xl font-bold text-slate-900 font-geist">
            ₹{totalExpenses.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {hasData
              ? `From ${transactions.filter((t) => t.type === 'debit').length} expense entries`
              : 'No expenses logged'}
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Receivables">Outstanding</ContextTooltip>
            <span className="text-slate-500 text-[11px]">
              {pendingInvoices.length} invoice{pendingInvoices.length === 1 ? '' : 's'}
            </span>
          </div>
          <div className="text-xl md:text-2xl font-bold text-slate-900 font-geist">
            ₹{totalOutstanding.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-600 mt-1">
            {overdueInvoices.length > 0
              ? `₹${overdueInvoices.reduce((s, i) => s + i.total, 0).toLocaleString('en-IN')} overdue`
              : pendingInvoices.length > 0
              ? 'All within payment term'
              : '0 pending receivables'}
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Compliance">Compliance Score</ContextTooltip>
            <span className="text-slate-900 text-[11px] font-bold">
              {profile?.gstStatus === 'registered' ? 'Registered' : 'On Track'}
            </span>
          </div>
          <div className="text-xl md:text-2xl font-bold text-slate-900 font-geist">
            {profile?.gstStatus === 'registered'
              ? pendingReviewTransactions.length > 0
                ? '92/100'
                : '100/100'
              : 'Setup Ready'}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {profile?.gstStatus === 'registered'
              ? pendingReviewTransactions.length > 0
                ? `${pendingReviewTransactions.length} items to review`
                : 'All filings up to date'
              : 'GST unregistered entity'}
          </div>
        </div>
      </div>

      {/* 08. DASHBOARD GUIDANCE — PRIORITY TRIAGE */}
      <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base md:text-lg font-bold text-slate-900 font-geist tracking-tight">
              Today's Prioritized Action Center
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked automatically by statutory risk, financial penalty, and business cash impact.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-900 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full uppercase font-geist">
            {hasData ? (pendingReviewTransactions.length > 0 ? `${pendingReviewTransactions.length} Active` : 'All Caught Up') : 'Setup Mode'}
          </span>
        </div>

        <div className="space-y-3 pt-1">
          {!hasData ? (
            <>
              {/* 01 — URGENT SETUP */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-bold font-geist shrink-0 mt-0.5">
                    01
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                        RECOMMENDED
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">Upload Bank Statement (CSV)</h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Upload your bank CSV to automatically parse dates, amounts, vendors, and categorize expenses.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenUploadStatement || onOpenAddTransaction || (() => onNavigate('accounting'))}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-xs cursor-pointer"
                >
                  <span>Upload Statement</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 02 — IMPORTANT SETUP */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-bold font-geist shrink-0 mt-0.5">
                    02
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                        BILLING
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">Create Your First Client Invoice</h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Generate professional GST-compliant invoices with embedded instant UPI payment QR codes.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenCreateInvoice || (() => onNavigate('invoices'))}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-xs cursor-pointer"
                >
                  <span>Create Invoice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 03 — STATUTORY PROFILE */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-700 text-white flex items-center justify-center text-xs font-bold font-geist shrink-0 mt-0.5">
                    03
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                        COMPLIANCE
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">Verify Business Profile &amp; Bank Account</h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Set up your payout UPI VPA and bank transfer details so client invoice payments credit directly to you.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('invoices')}
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold px-3.5 py-1.5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer"
                >
                  <span>Bank &amp; UPI Setup</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* 01 — URGENT RECONCILIATION */}
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-red-50">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-red-600 text-white flex items-center justify-center text-xs font-bold font-geist shrink-0 mt-0.5">
                    01
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-700 px-2 py-0.5 rounded">
                        {pendingReviewTransactions.length > 0 ? 'ACTION NEEDED' : 'ON TRACK'}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">
                        {pendingReviewTransactions.length > 0
                          ? `Review ${pendingReviewTransactions.length} Uncategorized Transactions`
                          : 'Ledger Reconciled'}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {pendingReviewTransactions.length > 0
                        ? `${pendingReviewTransactions.length} transaction(s) pending category confirmation to unlock full expense deductions.`
                        : 'All recorded transactions have confirmed accounting and tax categories.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('accounting')}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-xs cursor-pointer"
                >
                  <span>Review Books</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 02 — IMPORTANT RECEIVABLES */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-bold font-geist shrink-0 mt-0.5">
                    02
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                        RECEIVABLES
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">
                        {overdueInvoices.length > 0
                          ? `₹${overdueInvoices[0].total.toLocaleString('en-IN')} Overdue from ${overdueInvoices[0].clientName}`
                          : pendingInvoices.length > 0
                          ? `₹${totalOutstanding.toLocaleString('en-IN')} Pending Across ${pendingInvoices.length} Invoices`
                          : 'All Invoices Paid'}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {overdueInvoices.length > 0
                        ? `Invoice #${overdueInvoices[0].invoiceNumber} is past due date (${overdueInvoices[0].dueDate}). Send a polite reminder.`
                        : pendingInvoices.length > 0
                        ? 'Keep track of payment due dates and customer settlement status.'
                        : 'No outstanding receivables due from clients.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('invoices')}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-xs cursor-pointer"
                >
                  <span>Invoices</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 03 — UPCOMING COMPLIANCE */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-700 text-white flex items-center justify-center text-xs font-bold font-geist shrink-0 mt-0.5">
                    03
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                        COMPLIANCE
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">
                        {profile?.gstStatus === 'registered' ? 'Statutory Filing & Tax Calendar' : 'Track Turnover Threshold'}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {profile?.gstStatus === 'registered'
                        ? 'Reconcile vendor purchase registers before the monthly GSTR-3B cutoff.'
                        : 'GST registration is mandatory once aggregate turnover exceeds statutory limits (₹20L services / ₹40L goods).'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('compliance')}
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold px-3.5 py-1.5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Business Health & AI Foresight (Bento Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Health Score Breakdown */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 font-geist">Business Health Matrix</h3>
              <span className="text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                {hasData ? (pendingReviewTransactions.length === 0 ? 'Score: 98/100' : 'Score: 88/100') : 'Score: Ready'}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-600 mb-1 font-medium">
                  <span>Finance &amp; Ledger Accuracy</span>
                  <span className="font-bold text-slate-900">
                    {transactions.length > 0
                      ? `${Math.round(((transactions.length - pendingReviewTransactions.length) / transactions.length) * 100)}%`
                      : '100%'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-slate-900 h-full rounded-full transition-all duration-500"
                    style={{
                      width: transactions.length > 0
                        ? `${Math.round(((transactions.length - pendingReviewTransactions.length) / transactions.length) * 100)}%`
                        : '100%',
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1 font-medium">
                  <span>Statutory Compliance Readiness</span>
                  <span className="font-bold text-slate-900">
                    {profile?.gstStatus === 'registered' ? '92%' : '100%'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-slate-700 h-full rounded-full"
                    style={{ width: profile?.gstStatus === 'registered' ? '92%' : '100%' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1 font-medium">
                  <span>Cash Flow &amp; Runway Buffer</span>
                  <span className="font-bold text-slate-900">
                    {hasData ? (isProfit ? 'Positive' : 'Review Spend') : 'Awaiting Records'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-slate-500 h-full rounded-full"
                    style={{ width: hasData ? (isProfit ? '85%' : '45%') : '50%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Entity: {(profile?.businessType || 'business').toUpperCase()}</span>
            <button
              onClick={() => onNavigate('compliance')}
              className="text-slate-900 hover:underline font-semibold cursor-pointer"
            >
              View Compliance Radar
            </button>
          </div>
        </div>

        {/* Finaura AI Insight Card */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-slate-700" />
              <span className="text-xs font-bold text-slate-700 font-geist">
                Finaura Foresight
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900 mb-1">
              {!hasData
                ? '"Ready to uncover your true financial runway."'
                : isProfit
                ? `"Net operating margin is positive at ₹${netCashFlow.toLocaleString('en-IN')}."`
                : `"Operating expenses currently exceed recorded sales by ₹${Math.abs(netCashFlow).toLocaleString('en-IN')}."`}
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              {!hasData
                ? 'Awaiting initial transaction stream. Once you upload transactions or invoices, Finaura AI will monitor margins, detect spending anomalies, and calculate input tax credits automatically.'
                : totalRevenue > 0
                ? `Total recorded revenue is ₹${totalRevenue.toLocaleString('en-IN')} against ₹${totalExpenses.toLocaleString('en-IN')} in business expenses.`
                : 'Log client revenue transactions or create invoices to calculate profit margins and working capital runway.'}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenAI(hasData ? 'Analyze my current business profitability and cashflow health' : 'How should I start setting up my financial books in Finaura?')}
              className="text-xs font-semibold text-slate-900 hover:text-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Ask Finaura "What should I focus on?"</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('finance')}
              className="text-xs bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-3.5 py-1.5 rounded-lg font-semibold transition-colors shadow-xs cursor-pointer"
            >
              Drill Down
            </button>
          </div>
        </div>
      </div>

      {/* Quick Action Shortcuts (Section 08 / Quick Actions) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 font-geist">Quick Operations</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigate('accounting')}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <CreditCard className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Review Books</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {pendingReviewTransactions.length > 0 ? `${pendingReviewTransactions.length} pending items` : `${transactions.length} total items`}
            </div>
          </button>

          <button
            onClick={onOpenCreateInvoice || (() => onNavigate('invoices'))}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <FileText className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Create Invoice</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {invoices.length > 0 ? `${invoices.length} created` : 'GST & UPI QR ready'}
            </div>
          </button>

          <button
            onClick={onOpenUploadStatement || (() => onNavigate('documents'))}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <Building2 className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Import Statement</div>
            <div className="text-[11px] text-slate-500 mt-0.5">CSV / Bank export</div>
          </button>

          <button
            onClick={() => onNavigate('ca_services')}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <UserCheck className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Consult CA</div>
            <div className="text-[11px] text-slate-500 mt-0.5">1-click expert help</div>
          </button>
        </div>
      </div>

      {/* 27. PROGRESSIVE DISCLOSURE FOOTER */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <div className="flex items-center gap-2">
          <span>Viewing: <strong>Essentials Workspace</strong> (Simplified Mode)</span>
          <button
            onClick={() => setShowProgressiveFeatures(!showProgressiveFeatures)}
            className="text-slate-900 underline font-semibold ml-1 cursor-pointer"
          >
            {showProgressiveFeatures ? 'Hide Advanced Modules' : 'Reveal Advanced Modules (Reports, Inventory, Payroll)'}
          </button>
        </div>
        <span>Finaura OS v2.4 • Intelligence-led Finance</span>
      </div>

      {showProgressiveFeatures && (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs animate-in fade-in">
          <div className="p-3 bg-white rounded-lg border border-slate-200">
            <span className="font-bold text-slate-900 block">Inventory &amp; Stock Ledger</span>
            <span className="text-slate-500 text-[11px]">FIFO valuation and stock alerts</span>
          </div>
          <div className="p-3 bg-white rounded-lg border border-slate-200">
            <span className="font-bold text-slate-900 block">Payroll &amp; EPF/ESIC Auto-Calc</span>
            <span className="text-slate-500 text-[11px]">Salary registers and TDS 192 computation</span>
          </div>
          <div className="p-3 bg-white rounded-lg border border-slate-200">
            <span className="font-bold text-slate-900 block">Advanced Audit Trail (MCA Compliant)</span>
            <span className="text-slate-500 text-[11px]">Edit log history with timestamp encryption</span>
          </div>
        </div>
      )}
    </div>
  );
};
