import React, { useState } from 'react';
import {
  LayoutDashboard,
  CreditCard,
  PieChart,
  FileText,
  ShieldAlert,
  Calculator,
  FolderLock,
  UserCheck,
  Sparkles,
  HelpCircle,
  Bell,
  Menu,
  X,
  RotateCcw,
  Building2,
  ChevronDown,
} from 'lucide-react';
import {
  NavTab,
  BusinessProfile,
  UserPersona,
  UserAccount,
  Transaction,
  Invoice,
  UploadedDoc,
  ComplianceAction,
  GovernmentUpdate,
  CAServiceRequest,
  ExpenseCategorySummary,
} from './types';
import { FinauraLogo } from './components/FinauraLogo';
import { AuthModal } from './components/AuthModal';
import {
  initialBusinessProfile,
  sampleTransactions,
  sampleInvoices,
  sampleDocuments,
  sampleComplianceActions,
  sampleGovernmentUpdates,
  sampleActiveCAService,
  sampleExpensesSummary,
} from './data/initialData';
import { OnboardingFlow } from './components/OnboardingFlow';
import { DashboardView } from './components/views/DashboardView';
import { AccountingView } from './components/views/AccountingView';
import { ExpensesView } from './components/views/ExpensesView';
import { InvoicingView } from './components/views/InvoicingView';
import { ComplianceView } from './components/views/ComplianceView';
import { TaxView } from './components/views/TaxView';
import { DocumentsView } from './components/views/DocumentsView';
import { CAMarketplaceView } from './components/views/CAMarketplaceView';
import { PublicLandingView } from './components/views/PublicLandingView';
import { AskFinauraDrawer } from './components/AskFinauraDrawer';
import { FeatureIntroModal } from './components/FeatureIntroModal';

export default function App() {
  // Application view mode: 'public_landing' | 'workspace' | 'onboarding'
  const [viewMode, setViewMode] = useState<'public_landing' | 'workspace' | 'onboarding'>('public_landing');
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');
  const [profile, setProfile] = useState<BusinessProfile>(initialBusinessProfile);
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);
  const [invoices, setInvoices] = useState<Invoice[]>(sampleInvoices);
  const [documents, setDocuments] = useState<UploadedDoc[]>(sampleDocuments);
  const [complianceActions, setComplianceActions] = useState<ComplianceAction[]>(sampleComplianceActions);
  const [governmentUpdates, setGovernmentUpdates] = useState<GovernmentUpdate[]>(sampleGovernmentUpdates);
  const [caServices, setCaServices] = useState<CAServiceRequest[]>([sampleActiveCAService]);
  const [expenses, setExpenses] = useState<ExpenseCategorySummary[]>(sampleExpensesSummary);

  // Authenticated User Session State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>({
    id: 'usr_default_01',
    name: 'Krishna Murthy',
    email: 'mailbykrishna@gmail.com',
    provider: 'google',
    isEmailVerified: true,
    connectedAccounts: {
      google: { email: 'mailbykrishna@gmail.com', connectedAt: '2026-08-20T10:00:00Z' },
    },
  });
  const [showWorkspaceAuthModal, setShowWorkspaceAuthModal] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // AI Drawer state
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState<string | undefined>(undefined);

  // Feature Intro Modal (Section 28)
  const [introModalTab, setIntroModalTab] = useState<NavTab | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAuthSuccess = (user: UserAccount, customPersona?: UserPersona, customBusinessName?: string) => {
    setCurrentUser(user);
    if (user.name) {
      setProfile((prev) => ({
        ...prev,
        contactName: user.name,
        businessName: customBusinessName || prev.businessName,
        persona: customPersona || prev.persona,
      }));
    }
    setViewMode('workspace');
    setCurrentTab('dashboard');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setShowUserDropdown(false);
    setViewMode('public_landing');
  };

  const handleUpdateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx))
    );
  };

  const handleAddInvoice = (newInvoice: Invoice) => {
    setInvoices((prev) => [newInvoice, ...prev]);
  };

  const handleUploadDoc = (newDoc: UploadedDoc) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleOpenAI = (prompt?: string) => {
    setAiPrompt(prompt);
    setIsAIDrawerOpen(true);
  };

  const navItems: Array<{ id: NavTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'dashboard', label: 'Daily Brief', icon: LayoutDashboard },
    { id: 'accounting', label: 'Accounting', icon: CreditCard },
    { id: 'expenses', label: 'Expenses', icon: PieChart },
    { id: 'invoices', label: 'Invoicing', icon: FileText },
    { id: 'compliance', label: 'Compliance HQ', icon: ShieldAlert },
    { id: 'tax', label: 'Tax Workflow', icon: Calculator },
    { id: 'documents', label: 'Documents', icon: FolderLock },
    { id: 'ca_services', label: 'CA Services', icon: UserCheck },
  ];

  // 1. PUBLIC LANDING VIEW
  if (viewMode === 'public_landing') {
    return (
      <PublicLandingView
        onEnterApp={(customPersona?: UserPersona, customBusinessName?: string) => {
          if (customPersona) {
            setProfile((prev) => ({
              ...prev,
              persona: customPersona,
              businessName: customBusinessName || prev.businessName,
            }));
          }
          setViewMode('workspace');
          setCurrentTab('dashboard');
        }}
        onStartOnboarding={() => {
          setViewMode('onboarding');
        }}
        onAuthenticate={handleAuthSuccess}
      />
    );
  }

  // 2. ONBOARDING FLOW VIEW
  if (viewMode === 'onboarding') {
    return (
      <OnboardingFlow
        initialProfile={profile}
        onComplete={(newProfile) => {
          setProfile(newProfile);
          setViewMode('workspace');
          setCurrentTab('dashboard');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-slate-200 selection:text-slate-900">
      {/* GLOBAL TOP NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 md:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentTab('dashboard')}
              className="flex items-center gap-2.5 group text-left"
            >
              <FinauraLogo size="md" subtitle="Financial OS" />
            </button>

            {/* Business Entity Switcher Pill */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-900 border border-slate-200">
              <Building2 className="w-3.5 h-3.5 text-slate-700" />
              <span className="truncate max-w-[160px]">{profile.businessName}</span>
              <span className="text-[10px] text-slate-500">({profile.businessType.toUpperCase()})</span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-900' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2">
            {/* View Public Landing Page Button */}
            <button
              onClick={() => setViewMode('public_landing')}
              title="Return to Public Overview & Landing Page"
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-xl transition-colors hidden sm:flex items-center gap-1.5"
            >
              <span>Public Overview</span>
            </button>

            {/* User Account & Provider Status */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 rounded-xl px-2.5 py-1.5 transition-all text-left"
                >
                  <div className="relative">
                    <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-[10px] flex items-center justify-center">
                      {currentUser.name.charAt(0)}
                    </div>
                    {/* Provider badge */}
                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                      {currentUser.provider === 'google' ? (
                        <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                        </svg>
                      ) : currentUser.provider === 'apple' ? (
                        <svg className="w-2.5 h-2.5 fill-current text-black" viewBox="0 0 170 170">
                          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.6-7.71-11.71-14.01-6.7-10.23-12.01-21.73-15.93-34.52-3.92-12.78-5.88-24.96-5.88-36.52 0-14.58 3.59-26.68 10.78-36.31 7.18-9.63 16.32-14.56 27.42-14.79 4.35 0 9.29 1.13 14.83 3.39 5.54 2.26 9.4 3.44 11.58 3.55 1.74 0 5.88-1.3 12.43-3.91 6.55-2.61 12.16-3.77 16.83-3.48 12.52.76 22.54 5.38 30.07 13.86-10.99 6.64-16.38 15.78-16.16 27.42.22 9.14 3.75 16.87 10.59 23.18 6.84 6.31 14.99 9.8 24.45 10.45-2.29 6.96-4.89 13.82-7.81 20.58zM119.22 33.72c0-7.39 2.67-14.28 8.01-20.67 5.34-6.39 11.97-10.55 19.89-12.48.33 1.52.49 2.94.49 4.25 0 7.39-2.73 14.41-8.19 21.06-5.46 6.65-12.24 10.63-20.35 11.94-.11-1.3-.17-2.67-.17-4.1z" />
                        </svg>
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      )}
                    </div>
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-xs font-bold text-slate-900 leading-none truncate max-w-[100px]">
                      {currentUser.name}
                    </div>
                    <div className="text-[10px] text-slate-500 capitalize">
                      {currentUser.provider} Account
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 space-y-3 z-50 animate-in fade-in zoom-in-95">
                    <div className="border-b border-slate-100 pb-2.5">
                      <div className="font-bold text-xs text-slate-900">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md">
                        <span>Connected via {currentUser.provider.toUpperCase()}</span>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs">
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          setShowWorkspaceAuthModal(true);
                        }}
                        className="w-full text-left px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-between"
                      >
                        <span>Switch Account / Provider</span>
                        <span className="text-[10px] text-slate-400 font-mono">Google/Apple/Email</span>
                      </button>
                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-2.5 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowWorkspaceAuthModal(true)}
                className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
              >
                Sign In
              </button>
            )}

            {/* Ask Finaura AI Button */}
            <button
              onClick={() => handleOpenAI()}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-3.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-300" />
              <span className="hidden sm:inline">Ask Finaura</span>
            </button>

            {/* Restart Onboarding Test button */}
            <button
              onClick={() => setViewMode('onboarding')}
              title="Re-run First-Time Experience Onboarding"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-3 pb-2 border-t border-slate-200 mt-3 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`p-2.5 rounded-lg flex items-center gap-2 text-left font-medium transition-all ${
                      isActive
                        ? 'bg-slate-900 text-white font-bold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  setViewMode('public_landing');
                  setMobileMenuOpen(false);
                }}
                className="text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                ← View Public Landing Page
              </button>
              <button
                onClick={() => {
                  setViewMode('onboarding');
                  setMobileMenuOpen(false);
                }}
                className="text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                Re-run Onboarding
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN VIEW CONTENT CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-8">
        {currentTab === 'dashboard' && (
          <DashboardView
            profile={profile}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenAI={handleOpenAI}
          />
        )}

        {currentTab === 'accounting' && (
          <AccountingView
            transactions={transactions}
            onUpdateTransaction={handleUpdateTransaction}
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'expenses' && (
          <ExpensesView
            expenses={expenses}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenAI={handleOpenAI}
          />
        )}

        {currentTab === 'invoices' && (
          <InvoicingView
            invoices={invoices}
            onAddInvoice={handleAddInvoice}
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'compliance' && (
          <ComplianceView
            actions={complianceActions}
            updates={governmentUpdates}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenAI={handleOpenAI}
          />
        )}

        {currentTab === 'tax' && (
          <TaxView
            profile={profile}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenAI={handleOpenAI}
          />
        )}

        {currentTab === 'documents' && (
          <DocumentsView
            documents={documents}
            onUploadDoc={handleUploadDoc}
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'ca_services' && (
          <CAMarketplaceView
            activeServices={caServices}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenAI={handleOpenAI}
          />
        )}
      </main>

      {/* 20. UNIVERSAL HELP & AI COPILOT DRAWER */}
      <AskFinauraDrawer
        isOpen={isAIDrawerOpen}
        onClose={() => setIsAIDrawerOpen(false)}
        initialPrompt={aiPrompt}
        onNavigate={(tab) => setCurrentTab(tab)}
      />

      {/* 28. FEATURE INTRO MODAL (IF TRIGGERED) */}
      {introModalTab && (
        <FeatureIntroModal
          isOpen={true}
          onClose={() => setIntroModalTab(null)}
          title={
            introModalTab === 'accounting'
              ? 'Welcome to Smart Bookkeeping'
              : introModalTab === 'compliance'
              ? 'Welcome to Compliance Radar'
              : 'Welcome to CA Marketplace'
          }
          whatIsThis="A zero-jargon workflow designed to keep your books and tax filings 100% compliant."
          whyItMatters="Prevents double counting, catches invoice errors, and claims all eligible tax offsets."
          howItWorks={[
            'Finaura auto-scans your uploaded bank statements.',
            'Transactions are pre-categorized with 99% accuracy.',
            'You review items 1-by-1 in under 60 seconds.',
          ]}
          primaryActionLabel="GET STARTED"
          onPrimaryAction={() => setIntroModalTab(null)}
        />
      )}
      {/* 29. AUTH MODAL FOR SWITCHING / CONNECTING ACCOUNTS */}
      <AuthModal
        isOpen={showWorkspaceAuthModal}
        onClose={() => setShowWorkspaceAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
