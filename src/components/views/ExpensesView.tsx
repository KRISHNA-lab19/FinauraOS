import React, { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  HelpCircle,
  CreditCard,
  PieChart,
  Layers,
  Building2,
  ChevronRight,
  Info,
} from 'lucide-react';
import { ExpenseCategorySummary, NavTab, Transaction } from '../../types';
import { NextBestAction } from '../NextBestAction';
import { ExplainWhyCard } from '../ExplainWhyCard';
import { ContextTooltip } from '../ContextTooltip';

interface ExpensesViewProps {
  expenses?: ExpenseCategorySummary[];
  expensesSummary?: ExpenseCategorySummary[];
  transactions?: Transaction[];
  onNavigate?: (tab: NavTab) => void;
  onOpenAI?: (prompt?: string) => void;
}

export const ExpensesView: React.FC<ExpensesViewProps> = ({
  expenses: propExpenses,
  expensesSummary,
  transactions: _transactions,
  onNavigate,
  onOpenAI,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>('Software & Cloud');
  const [showAnomalyDeepDive, setShowAnomalyDeepDive] = useState(false);

  const expenses = (propExpenses && propExpenses.length > 0)
    ? propExpenses
    : (expensesSummary && expensesSummary.length > 0)
    ? expensesSummary
    : [
        { category: 'Software & Cloud', amount: 57000, percentage: 38, changePercentage: 24, previousMonthAmount: 46000, color: '#3b82f6' },
        { category: 'Contractors & Freelancers', amount: 45000, percentage: 30, changePercentage: -5, previousMonthAmount: 47500, color: '#10b981' },
        { category: 'Office & Operations', amount: 28000, percentage: 19, changePercentage: 2, previousMonthAmount: 27400, color: '#f59e0b' },
        { category: 'Marketing & Ad Spend', amount: 20000, percentage: 13, changePercentage: -12, previousMonthAmount: 22700, color: '#8b5cf6' },
      ];

  const totalExpense = (expenses || []).reduce((sum, item) => sum + (item?.amount || 0), 0);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider font-geist">
          SPEND CLARITY &amp; RUNWAY
        </span>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 font-geist tracking-tight mt-0.5">
          WHERE IS YOUR MONEY GOING?
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Track cash outflow by category, identify subscription drift, and maximize tax-deductible claims.
        </p>
      </div>

      {/* 09. NEXT BEST ACTION */}
      <NextBestAction
        category="EXPENSE OPTIMIZATION"
        title="Audit Software & Cloud Spend Increase (+24%)"
        subtitle="Software expenditures grew from ₹46k to ₹57k due to an annual dedicated server renewal."
        urgency="important"
        whyAmISeeingThis="A single vendor (CloudHost Solutions) charged ₹48,000 today instead of the usual ₹14,000 monthly fee."
        whatShouldIDo="Confirm if this is an annual upfront payment and ensure ₹7,322 Input Tax Credit (ITC) is claimed."
        whatHappensNext="Finaura will capitalize the expense across 12 months in your management P&L."
        actionLabel="AUDIT SOFTWARE SPEND"
        onAction={() => setShowAnomalyDeepDive(true)}
      />

      {/* 12. FINAURA FOUND SOMETHING — ANOMALY BANNER */}
      <div className="bg-white border-l-4 border-l-slate-900 border border-slate-200 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-slate-700" />
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-geist">
                FINAURA FOUND SOMETHING
              </span>
              <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 font-bold px-2 py-0.5 rounded-full uppercase">
                Spend Anomaly
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-slate-900 font-geist">
              Software spending increased 24% this month.
            </h2>
            <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
              Historical average is ₹14,000/mo. Current month total reached ₹57,000, primarily driven by CloudHost Solutions (₹48,000).
            </p>
          </div>

          <button
            onClick={() => setShowAnomalyDeepDive(!showAnomalyDeepDive)}
            className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold py-2.5 px-5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all whitespace-nowrap self-start md:self-auto"
          >
            <span>{showAnomalyDeepDive ? 'Hide Deep Dive' : 'SEE WHY'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Drill down container */}
        {showAnomalyDeepDive && (
          <div className="pt-4 border-t border-slate-200 bg-slate-50 p-4 rounded-xl space-y-3 text-xs animate-in fade-in">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">AI Explanation &amp; Resolution Plan</span>
              <button
                onClick={() => onOpenAI('Analyze CloudHost Solutions renewal options and tax savings')}
                className="text-slate-700 hover:text-slate-900 hover:underline font-semibold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-slate-500" />
                Ask Finaura for negotiation tips
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block text-[11px]">Vendor Name</span>
                <span className="font-bold text-slate-900 text-sm">CloudHost Solutions</span>
                <span className="text-slate-700 text-[11px] block mt-1 font-medium">₹48,000 charged</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block text-[11px]">Root Cause</span>
                <span className="font-bold text-slate-900 text-sm">Annual Plan Conversion</span>
                <span className="text-slate-600 text-[11px] block mt-1">Saves ₹20,000 annually</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block text-[11px]">Recommended Action</span>
                <span className="font-bold text-slate-900 text-sm">Claim ₹7,322 GST ITC</span>
                <span className="text-emerald-700 text-[11px] block mt-1 font-medium">Ready for CA approval</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spend Breakdown Cards & Summary (Section 12) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left Column: Category Bars */}
        <div className="md:col-span-7 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 font-geist">Expense Category Breakdown</h3>
              <p className="text-xs text-slate-500 mt-0.5">Total Outflow: ₹{totalExpense.toLocaleString('en-IN')}</p>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              August 2026
            </span>
          </div>

          <div className="space-y-3.5 pt-1">
            {expenses.map((exp) => (
              <div
                key={exp.category}
                onClick={() => setSelectedCategory(exp.category)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedCategory === exp.category
                    ? 'border-slate-900 bg-slate-50 shadow-sm'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: exp.color }}></div>
                    <span className="font-bold text-slate-900">{exp.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold font-geist text-slate-900">
                      ₹{exp.amount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-slate-500">({exp.percentage}%)</span>
                  </div>
                </div>

                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${exp.percentage}%`, backgroundColor: exp.color }}
                  ></div>
                </div>

                {exp.changePercentage !== 0 && (
                  <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1.5">
                    <span>Previous month: ₹{exp.previousMonthAmount.toLocaleString('en-IN')}</span>
                    <span className={exp.changePercentage > 0 ? 'text-red-600 font-semibold' : 'text-emerald-700 font-semibold'}>
                      {exp.changePercentage > 0 ? `+${exp.changePercentage}%` : `${exp.changePercentage}%`} MoM
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Selected Category Deep Dive */}
        <div className="md:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-600 uppercase font-geist">Category Deep Dive</span>
              <span className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                Tax-Deductible
              </span>
            </div>

            <h4 className="text-lg font-bold text-slate-900 font-geist mb-1">
              {selectedCategory || 'Software & Cloud'}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              All categorized expenses in this bucket qualify for 100% deduction against business income under Section 37(1) of the Income Tax Act 2025.
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                <span className="text-slate-600">Monthly Run-rate</span>
                <span className="font-bold text-slate-900">₹57,000 / mo</span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                <span className="text-slate-600">Eligible Input Tax Credit (18% GST)</span>
                <span className="font-bold text-slate-900">₹8,694</span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                <span className="text-slate-600">Active Vendors in Bucket</span>
                <span className="font-bold text-slate-900">Google, CloudHost, GitHub</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => onNavigate && onNavigate('accounting')}
              className="text-xs font-semibold text-slate-900 hover:text-slate-600 flex items-center gap-1 transition-colors"
            >
              <span>View all transactions in this bucket</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
