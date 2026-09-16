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
} from 'lucide-react';
import { BusinessProfile, NavTab, ViewPeriod } from '../../types';
import { NextBestAction } from '../NextBestAction';
import { ContextTooltip } from '../ContextTooltip';
import { ExplainWhyCard } from '../ExplainWhyCard';

interface DashboardViewProps {
  profile: BusinessProfile;
  onNavigate: (tab: NavTab) => void;
  onOpenAI: (initialPrompt?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  onNavigate,
  onOpenAI,
}) => {
  const [period, setPeriod] = useState<ViewPeriod>('daily');
  const [showFirstTimeBanner, setShowFirstTimeBanner] = useState(true);
  const [showProgressiveFeatures, setShowProgressiveFeatures] = useState(false);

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
                  FIRST-TIME GUIDANCE MODE ACTIVE
                </div>
                <span className="text-[10px] bg-white border border-slate-200 text-slate-700 font-semibold px-2 py-0.5 rounded-full uppercase">
                  Persona: {profile?.persona || 'startup'}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Finaura highlights <strong>today's 3 most urgent tasks</strong>, explains why every notification appears, and connects you with your CA in 1 tap.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowFirstTimeBanner(false)}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline whitespace-nowrap self-end md:self-center"
          >
            Don't show this again
          </button>
        </div>
      )}

      {/* Greeting Header & View Period Switcher (Daily / Weekly / Monthly per Sections 08, 29, 30, 31) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-1 font-geist">
            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>•</span>
            <span className="text-slate-800 font-semibold">{profile?.businessName || 'My Business'}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 font-geist tracking-tight">
            {(() => {
              const hour = new Date().getHours();
              const timelineGreeting = hour < 12 ? 'GOOD MORNING' : hour < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
              const personName = (profile.contactName?.trim() ? profile.contactName.trim().split(/\s+/)[0] : 'FOUNDER').toUpperCase();
              return `${timelineGreeting}, ${personName}.`;
            })()}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {period === 'daily' && "Here's what matters today. 3 things need your attention."}
            {period === 'weekly' && "Your week in finance: Cash, pending receivables & tax calendar."}
            {period === 'monthly' && "Your month in finance: Revenue growth, expense variance & compliance."}
          </p>
        </div>

        {/* Period Selector Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl self-start md:self-auto text-xs font-semibold border border-slate-200">
          <button
            onClick={() => setPeriod('daily')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              period === 'daily'
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Daily Brief
          </button>
          <button
            onClick={() => setPeriod('weekly')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              period === 'weekly'
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('monthly')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              period === 'monthly'
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* 09. UNIVERSAL NEXT BEST ACTION COMPONENT */}
      <NextBestAction
        category="PRIMARY FOCUS TODAY"
        title="Review 3 Uncategorized GST Transactions"
        subtitle="Unclassified vendor expenses may reduce your Input Tax Credit eligibility for the upcoming GSTR-3B filing."
        urgency="urgent"
        whyAmISeeingThis="3 debit transactions totaling ₹1.24L have multiple possible tax categories."
        whatShouldIDo="Confirm categories in Accounting. Takes under 45 seconds with 1-click approvals."
        whatHappensNext="Legitimate business expenses will automatically reduce your net GST liability by ₹22,320."
        actionLabel="REVIEW 3 ITEMS"
        onAction={() => onNavigate('accounting')}
        onAskCA={() => onNavigate('ca_services')}
      />

      {/* Key Metrics Row (With Tooltips for Term Clarity) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Revenue">Revenue (MTD)</ContextTooltip>
            <span className="text-emerald-700 text-[11px] font-bold">+12.5%</span>
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-900 font-geist">₹8.64L</div>
          <div className="text-[11px] text-slate-500 mt-1">From 4 client retainers</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Expenses">Total Expenses</ContextTooltip>
            <span className="text-red-700 text-[11px] font-bold">+21%</span>
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-900 font-geist">₹3.82L</div>
          <div className="text-[11px] text-slate-500 mt-1">Marketing spike detected</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Receivables">Outstanding</ContextTooltip>
            <span className="text-slate-500 text-[11px]">2 invoices</span>
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-900 font-geist">₹1.20L</div>
          <div className="text-[11px] text-slate-600 mt-1">₹42k overdue 14 days</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-geist">
            <ContextTooltip term="Compliance">Compliance Score</ContextTooltip>
            <span className="text-slate-800 text-[11px] font-bold">On Track</span>
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-900 font-geist">87/100</div>
          <div className="text-[11px] text-slate-500 mt-1">2 minor filings pending</div>
        </div>
      </div>

      {/* 08. DASHBOARD GUIDANCE — PRIORITY TRIAGE */}
      <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base md:text-lg font-black text-slate-900 font-geist tracking-tight">
              TODAY'S PRIORITIZED ACTION CENTER
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked automatically by statutory risk, financial penalty, and business cash impact.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full uppercase font-geist">
            3 Active
          </span>
        </div>

        <div className="space-y-3 pt-1">
          {/* 01 — URGENT */}
          <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-red-50">
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-red-600 text-white flex items-center justify-center text-xs font-black font-geist shrink-0 mt-0.5">
                01
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-800 px-2 py-0.5 rounded">
                    URGENT
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">GST Reconciliation Review</h3>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>3 transactions need attention</strong> before GSTR-3B cutoff in 5 days. Potential ₹18,400 input tax credit at risk.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('accounting')}
              className="bg-red-600 text-white hover:bg-red-700 text-xs font-semibold py-2 px-4 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-sm"
            >
              <span>Review Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 02 — IMPORTANT */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-black font-geist shrink-0 mt-0.5">
                02
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                    IMPORTANT
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">₹42,000 Overdue from Zepto Delivery Hubs</h3>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Invoice #INV-2024-002 is 14 days past due date. Send a polite WhatsApp/Email reminder.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('invoices')}
              className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold py-2 px-4 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-sm"
            >
              <span>Follow Up</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 03 — UPCOMING */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:bg-slate-100/70">
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-slate-600 text-white flex items-center justify-center text-xs font-black font-geist shrink-0 mt-0.5">
                03
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                    UPCOMING
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">TDS Payment Deposit Action in 7 Days</h3>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  ₹14,200 deducted on contractor payments must be deposited via Challan 281 before monthly cutoff.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('compliance')}
              className="bg-white border border-slate-300 text-slate-900 hover:bg-slate-50 text-xs font-semibold py-2 px-4 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-sm"
            >
              <span>View Challan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Business Health & AI Foresight (Bento Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Health Score Breakdown */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 font-geist">Business Health Matrix</h3>
              <span className="text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                Score: 92/100
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-600 mb-1 font-medium">
                  <span>Finance &amp; Ledger Accuracy</span>
                  <span className="font-bold text-slate-900">95%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-slate-900 h-full rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1 font-medium">
                  <span>Statutory Compliance Readiness</span>
                  <span className="font-bold text-slate-900">87%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-slate-700 h-full rounded-full" style={{ width: '87%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1 font-medium">
                  <span>Cash Flow &amp; Runway Buffer</span>
                  <span className="font-bold text-slate-900">90%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-slate-500 h-full rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>All systems nominal for {(profile?.businessType || 'pvt_ltd').toUpperCase()}</span>
            <button
              onClick={() => onNavigate('compliance')}
              className="text-slate-900 hover:underline font-semibold"
            >
              View Details
            </button>
          </div>
        </div>

        {/* Finaura AI Insight Card (Glassmorphism & Anomaly Alert) */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-slate-700" />
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider font-geist">
                FINAURA FORESIGHT
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900 mb-1">
              "Revenue is growing, but expenses are increasing faster."
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Revenue grew <strong>8% MoM</strong>, but software &amp; marketing expenses grew <strong>21%</strong>. At current spend velocity, operating runway remains healthy at 14 months, but gross margin compressed by 3.2%.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
            <button
              onClick={() => onOpenAI('Why did my expenses increase faster than revenue this month?')}
              className="text-xs font-semibold text-slate-900 hover:text-slate-700 flex items-center gap-1 transition-colors"
            >
              <span>Ask Finaura "Why did this happen?"</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigate('expenses')}
              className="text-xs bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 px-3 py-1.5 rounded-lg font-medium transition-colors shadow-sm"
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
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <CreditCard className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Review Books</div>
            <div className="text-[11px] text-slate-500 mt-0.5">8 pending items</div>
          </button>

          <button
            onClick={() => onNavigate('invoices')}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <FileText className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Create Invoice</div>
            <div className="text-[11px] text-slate-500 mt-0.5">5-step wizard</div>
          </button>

          <button
            onClick={() => onNavigate('documents')}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center text-slate-900 mb-2 transition-colors">
              <Building2 className="w-4 h-4 text-slate-700" />
            </div>
            <div className="font-bold text-xs text-slate-900">Upload Document</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Bank statements &amp; bills</div>
          </button>

          <button
            onClick={() => onNavigate('ca_services')}
            className="bg-white hover:bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left transition-all hover:shadow-sm group"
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
            className="text-slate-900 underline font-semibold ml-1"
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
