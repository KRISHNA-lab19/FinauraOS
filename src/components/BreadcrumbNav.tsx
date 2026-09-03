import React, { useState } from 'react';
import {
  ChevronRight,
  Home,
  LayoutDashboard,
  Wallet,
  CreditCard,
  PieChart,
  FileText,
  ShieldCheck,
  Calculator,
  FolderLock,
  UserCheck,
  Sparkles,
  Search,
  Bell,
  Calendar,
  Building2,
  Users,
  Building,
  DollarSign,
  Package,
  BarChart3,
  PlugZap,
  Plus,
} from 'lucide-react';
import { NavTab, BusinessProfile, UserAccount } from '../types';

interface BreadcrumbNavProps {
  currentTab: NavTab;
  currentSubTab?: string;
  onNavigate: (tab: NavTab) => void;
  profile: BusinessProfile;
  currentUser?: UserAccount | null;
  onOpenAI: (prompt?: string) => void;
  onOpenAddTransaction?: () => void;
  onOpenCreateInvoice?: () => void;
  onOpenUploadDoc?: () => void;
  onOpenAskCA?: () => void;
  onOpenNotifications?: () => void;
}

interface TabMeta {
  label: string;
  category: string;
  icon: React.FC<{ className?: string }>;
  description: string;
}

const TAB_METADATA: Record<NavTab, TabMeta> = {
  home: {
    label: 'Home Overview',
    category: 'Executive Dashboard',
    icon: Home,
    description: 'Business overview, today priorities, statutory signals & cashflow',
  },
  dashboard: {
    label: 'Home Overview',
    category: 'Executive Dashboard',
    icon: Home,
    description: 'Business overview, today priorities, statutory signals & cashflow',
  },
  finance: {
    label: 'Finance Workspace',
    category: 'Treasury & Accounting',
    icon: Wallet,
    description: 'General ledger, transactions, invoices, expenses, receivables, payables and cash flow',
  },
  accounting: {
    label: 'Transactions & Ledger',
    category: 'Finance',
    icon: CreditCard,
    description: 'Double-entry automated ledger, reconciliation & P&L statements',
  },
  expenses: {
    label: 'Expenses & Spend Analytics',
    category: 'Finance',
    icon: PieChart,
    description: 'Tax-deductible expense tracking, vendor analysis & burn rate',
  },
  invoices: {
    label: 'Invoices & Receivables',
    category: 'Finance',
    icon: FileText,
    description: 'GST-compliant tax invoices, Section 31 compliance & payment tracking',
  },
  compliance: {
    label: 'Compliance HQ',
    category: 'Statutory Governance',
    icon: ShieldCheck,
    description: 'Compliance health score, upcoming deadlines, government circulars & MCA/ROC',
  },
  tax: {
    label: 'Tax Center',
    category: 'Statutory Filings',
    icon: Calculator,
    description: 'Income Tax Act 2025, GST Returns (GSTR-1/3B), TDS withholding & Advance Tax',
  },
  documents: {
    label: 'Document Vault',
    category: 'Records & Audits',
    icon: FolderLock,
    description: 'Financial records, vendor invoices, tax challans & registration certificates',
  },
  professionals: {
    label: 'CA & Professional Services',
    category: 'Chartered Accountants',
    icon: UserCheck,
    description: 'Verified Chartered Accountants on demand for statutory audits & filing',
  },
  ca_services: {
    label: 'CA & Professional Services',
    category: 'Chartered Accountants',
    icon: UserCheck,
    description: 'Verified Chartered Accountants on demand for statutory audits & filing',
  },
  ai: {
    label: 'Ask Finaura AI',
    category: 'Statutory Copilot',
    icon: Sparkles,
    description: 'Gemini 3.7 AI Tax Reasoner, Section 43B(h) simulator & smart spend insights',
  },
  ask_ai: {
    label: 'Ask Finaura AI',
    category: 'Statutory Copilot',
    icon: Sparkles,
    description: 'Gemini 3.7 AI Tax Reasoner, Section 43B(h) simulator & smart spend insights',
  },
  calendar: {
    label: 'Statutory Calendar',
    category: 'Deadlines & Tasks',
    icon: Calendar,
    description: 'Monthly statutory calendar with GST, TDS, advance tax & custom milestones',
  },
  customers: {
    label: 'Customers & CRM',
    category: 'Operations',
    icon: Users,
    description: 'Customer directory, lifetime billing, receivables & GSTIN verification',
  },
  vendors: {
    label: 'Vendors & MSME 43B(h)',
    category: 'Operations',
    icon: Building,
    description: 'Vendor directory, Udyam MSME classification & 45-day payment tracker',
  },
  payroll: {
    label: 'Payroll & Salaries',
    category: 'Operations',
    icon: DollarSign,
    description: 'Salary disbursement, EPF, PT and Section 192 TDS deductions',
  },
  inventory: {
    label: 'Inventory Management',
    category: 'Operations',
    icon: Package,
    description: 'Stock valuation (AS 2 / Ind AS 2), SKU tracking and tax cost model',
  },
  reports: {
    label: 'Financial Statements',
    category: 'Operations',
    icon: BarChart3,
    description: 'Balance sheet (Schedule III), P&L statement & GSTR-2B reconciliation',
  },
  integrations: {
    label: 'API Integrations',
    category: 'Operations',
    icon: PlugZap,
    description: 'Connected GSTN portal, Income Tax e-filing, MCA V3 & bank accounts',
  },
  receivables: {
    label: 'Receivables Aging',
    category: 'Finance',
    icon: FileText,
    description: 'Outstanding client invoices and payment collection status',
  },
  payables: {
    label: 'Payables & MSME 43B(h)',
    category: 'Finance',
    icon: Building,
    description: 'Vendor bills and statutory 45-day MSME payment tracking',
  },
  cashflow: {
    label: 'Cash Flow Forecast',
    category: 'Finance',
    icon: Wallet,
    description: 'Liquidity, burn rate and working capital projections',
  },
  settings: {
    label: 'Settings & Workspace',
    category: 'Configuration',
    icon: Building2,
    description: 'Entity profile, GSTIN, banking and security settings',
  },
  help: {
    label: 'Help & Knowledge Hub',
    category: 'Support',
    icon: Home,
    description: 'System tours, statutory guides and live CA assistance',
  },
  notifications: {
    label: 'Statutory Notifications',
    category: 'Alerts',
    icon: Bell,
    description: 'Compliance triggers and critical tax deadlines',
  },
};

export const BreadcrumbNav: React.FC<BreadcrumbNavProps> = ({
  currentTab,
  currentSubTab,
  onNavigate,
  profile,
  currentUser,
  onOpenAI,
  onOpenAddTransaction,
  onOpenCreateInvoice,
  onOpenUploadDoc,
  onOpenAskCA,
  onOpenNotifications,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const meta = TAB_METADATA[currentTab] || TAB_METADATA.home;
  const Icon = meta.icon;

  return (
    <div className="bg-white border-b border-slate-200/90 px-4 md:px-6 py-3 transition-colors">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left: Breadcrumbs hierarchy & active tab indicator (left-aligned) */}
        <div className="flex items-center gap-2 text-xs flex-wrap min-w-0 justify-start">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 font-bold text-slate-500 hover:text-slate-900 cursor-pointer transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{profile.businessName}</span>
          </button>

          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />

          <span className="text-slate-400 font-medium">{meta.category}</span>

          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />

          <div className="flex items-center gap-1.5 font-bold text-slate-900 bg-slate-100/90 px-2.5 py-1 rounded-lg border border-slate-200/60">
            <Icon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>{meta.label}</span>
            {currentSubTab && (
              <span className="text-slate-500 font-normal capitalize">
                / {currentSubTab}
              </span>
            )}
          </div>
        </div>

        {/* Right / Side: Quick actions, Universal search & AI */}
        <div className="flex items-center gap-2.5 flex-wrap justify-start md:justify-end">
          {/* Quick Universal Search Input */}
          <div className="relative hidden lg:block">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  onOpenAI(`Search workspace records and statutory rules for: "${searchQuery}"`);
                  setSearchQuery('');
                }
              }}
              placeholder="Search ledgers, invoices, GST rules... (↵)"
              className="pl-8 pr-3 py-1.5 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-xl text-xs w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
            />
          </div>

          {/* Quick Ask AI button */}
          <button
            type="button"
            onClick={() => onOpenAI()}
            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ask AI</span>
          </button>

          {/* Notifications bell */}
          {onOpenNotifications && (
            <button
              type="button"
              onClick={onOpenNotifications}
              className="p-2 text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer relative transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-1.5 right-1.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
