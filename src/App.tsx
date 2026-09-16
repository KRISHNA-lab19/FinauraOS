import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Sparkles,
  Plus,
  FileText,
  CreditCard,
  Building2,
  Bell,
  Upload,
  UserCheck,
  FolderLock,
  Calendar,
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
  CalendarEventItem,
  UserSubscription,
  BillingInvoice,
  PlanTier,
  BillingCycle,
} from './types';
import { subscriptionManager } from './lib/subscription';
import { SubscriptionBillingView } from './components/views/SubscriptionBillingView';
import { FinauraLogo } from './components/FinauraLogo';
import { AuthModal } from './components/AuthModal';
import {
  supabase,
  mapSupabaseUserToAccount,
  supabaseSignOut,
  syncTransactionsWithSupabase,
  syncInvoicesWithSupabase,
} from './lib/supabase';
import {
  initialBusinessProfile,
  sampleTransactions,
  sampleInvoices,
  sampleDocuments,
  sampleComplianceActions,
  sampleGovernmentUpdates,
  sampleActiveCAService,
  sampleExpensesSummary,
  sampleCalendarEvents,
  sampleBusinesses,
} from './data/initialData';
import { OnboardingFlow } from './components/OnboardingFlow';
import { DashboardView } from './components/views/DashboardView';
import { FinanceWorkspaceView } from './components/views/FinanceWorkspaceView';
import { ComplianceView } from './components/views/ComplianceView';
import { TaxView } from './components/views/TaxView';
import { DocumentsView } from './components/views/DocumentsView';
import { CAMarketplaceView } from './components/views/CAMarketplaceView';
import { AIWorkspaceView } from './components/views/AIWorkspaceView';
import { CalendarWorkspaceView } from './components/views/CalendarWorkspaceView';
import { MoreWorkspaceView } from './components/views/MoreWorkspaceView';
import { PublicLandingView } from './components/views/PublicLandingView';
import { AskFinauraDrawer } from './components/AskFinauraDrawer';
import { SidebarNav } from './components/SidebarNav';
import { BreadcrumbNav } from './components/BreadcrumbNav';
import { GlobalLoadingScreen } from './components/GlobalLoadingScreen';

// Guided Modals
import { AddTransactionModal } from './components/modals/AddTransactionModal';
import { UploadDocumentModal } from './components/modals/UploadDocumentModal';
import { CreateInvoiceModal } from './components/modals/CreateInvoiceModal';
import { AskCAModal } from './components/modals/AskCAModal';
import { AddTaskModal } from './components/modals/AddTaskModal';
import { NotificationsModal } from './components/modals/NotificationsModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { HelpModal } from './components/modals/HelpModal';

export default function App() {
  // Global Initial Loading state for bootstrap
  const [isInitializing, setIsInitializing] = useState(true);

  // Application view mode: 'public_landing' | 'workspace' | 'onboarding'
  const [viewMode, setViewMode] = useState<'public_landing' | 'workspace' | 'onboarding'>('public_landing');
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [currentSubTab, setCurrentSubTab] = useState<string | undefined>(undefined);

  // Domain Datasets State
  const [profile, setProfile] = useState<BusinessProfile>(initialBusinessProfile);
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);
  const [invoices, setInvoices] = useState<Invoice[]>(sampleInvoices);
  const [documents, setDocuments] = useState<UploadedDoc[]>(sampleDocuments);
  const [complianceActions, setComplianceActions] = useState<ComplianceAction[]>(sampleComplianceActions);
  const [governmentUpdates, setGovernmentUpdates] = useState<GovernmentUpdate[]>(sampleGovernmentUpdates);
  const [caServices, setCaServices] = useState<CAServiceRequest[]>([sampleActiveCAService]);
  const [expenses, setExpenses] = useState<ExpenseCategorySummary[]>(sampleExpensesSummary);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>(sampleCalendarEvents);

  // Subscription & Billing State (Phases 7, 8, 9, 10, 11)
  const [subscription, setSubscription] = useState<UserSubscription>(() =>
    subscriptionManager.getSubscription()
  );
  const [billingInvoices, setBillingInvoices] = useState<BillingInvoice[]>(() =>
    subscriptionManager.getBillingInvoices()
  );

  const usageMetrics = subscriptionManager.getUsageMetrics(
    subscription.planId,
    invoices.length,
    documents.length
  );

  const handleUpdateSubscription = (updatedSub: UserSubscription) => {
    setSubscription(updatedSub);
    subscriptionManager.saveSubscription(updatedSub);
  };

  const handleAddBillingInvoice = (newInvoice: BillingInvoice) => {
    const updated = subscriptionManager.addBillingInvoice(newInvoice);
    setBillingInvoices(updated);
  };

  // Authenticated User Session State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>({
    id: 'usr_default_01',
    name: 'Aura Studio Director',
    email: 'director@auradesignstudio.in',
    provider: 'google',
    isEmailVerified: true,
    connectedAccounts: {
      google: { email: 'director@auradesignstudio.in', connectedAt: '2026-08-20T10:00:00Z' },
    },
  });

  // Modals visibility state
  const [showWorkspaceAuthModal, setShowWorkspaceAuthModal] = useState(false);
  const [showAddTransactionModal, setShowAddTransactionModal] = useState(false);
  const [showUploadDocModal, setShowUploadDocModal] = useState(false);
  const [showCreateInvoiceModal, setShowCreateInvoiceModal] = useState(false);
  const [showAskCAModal, setShowAskCAModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Sidebar collapse state & mobile drawer
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // AI Drawer state
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState<string | undefined>(undefined);

  // Simulate initial bootstrap loading on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitializing(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  // Check for active Supabase session on startup and subscribe to auth state changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const userAccount = mapSupabaseUserToAccount(session.user);
        setCurrentUser(userAccount);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const userAccount = mapSupabaseUserToAccount(session.user);
        setCurrentUser(userAccount);
      } else if (_event === 'SIGNED_OUT') {
        setCurrentUser(null);
      }
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  // URL Hash Synchronizer: Parses tab and subTab from window.location.hash
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace(/^#\/?/, '');
      if (!rawHash || rawHash === 'landing') {
        setViewMode('public_landing');
        return;
      }
      if (rawHash === 'onboarding') {
        setViewMode('onboarding');
        return;
      }

      const cleanPath = rawHash.replace(/^workspace\//, '');
      const [tabPart, subTabPart] = cleanPath.split('/');
      const validTabs: NavTab[] = [
        'home', 'dashboard', 'finance', 'accounting', 'expenses', 'invoices',
        'receivables', 'payables', 'cashflow', 'tax', 'compliance', 'documents',
        'ai', 'ask_ai', 'professionals', 'ca_services', 'calendar', 'customers',
        'vendors', 'payroll', 'inventory', 'reports', 'integrations', 'settings',
        'billing', 'notifications', 'help'
      ];

      if (validTabs.includes(tabPart as NavTab)) {
        setViewMode('workspace');
        setCurrentTab(tabPart as NavTab);
        setCurrentSubTab(subTabPart || undefined);
      }
    };

    // If user loaded with a specific route in hash, reflect it
    if (window.location.hash && window.location.hash !== '#/landing') {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (tab: NavTab, subTab?: string) => {
    setCurrentTab(tab);
    setCurrentSubTab(subTab);
    setMobileDrawerOpen(false);

    // Reflect navigation directly in browser URL hash
    const targetHash = subTab ? `#/workspace/${tab}/${subTab}` : `#/workspace/${tab}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    setCurrentTab('home');
    window.location.hash = '#/workspace/home';
  };

  const handleSignOut = async () => {
    await supabaseSignOut();
    setCurrentUser(null);
    setViewMode('public_landing');
    window.location.hash = '#/landing';
  };

  const handleSelectBusiness = (business: BusinessProfile) => {
    setProfile(business);
  };

  const handleUpdateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) => {
      const updated = prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx));
      syncTransactionsWithSupabase(updated);
      return updated;
    });
  };

  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions((prev) => {
      const updated = [newTx, ...prev];
      syncTransactionsWithSupabase(updated);
      return updated;
    });
  };

  const handleAddInvoice = (newInvoice: Invoice) => {
    setInvoices((prev) => {
      const updated = [newInvoice, ...prev];
      syncInvoicesWithSupabase(updated);
      return updated;
    });
  };

  const handleUploadDoc = (newDoc: UploadedDoc) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleAddCalendarTask = (newTask: CalendarEventItem) => {
    setCalendarEvents((prev) => [newTask, ...prev]);
  };

  const handleOpenAI = (prompt?: string) => {
    setAiPrompt(prompt);
    setIsAIDrawerOpen(true);
  };

  // 0. GLOBAL INITIAL LOADING SPINNER / SKELETON SCREEN
  if (isInitializing) {
    return <GlobalLoadingScreen message="Initializing Finaura Financial OS & GST Ledger..." />;
  }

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
          setCurrentTab('home');
          window.location.hash = '#/workspace/home';
        }}
        onStartOnboarding={() => {
          setViewMode('onboarding');
          window.location.hash = '#/onboarding';
        }}
        onAuthenticate={handleAuthSuccess}
        onSelectPlan={(planId, cycle) => {
          const updatedSub: UserSubscription = {
            ...subscription,
            planId,
            billingCycle: cycle,
            status: 'active',
          };
          handleUpdateSubscription(updatedSub);
          setViewMode('workspace');
          setCurrentTab('billing');
          window.location.hash = '#/workspace/billing';
        }}
      />
    );
  }

  // 2. ONBOARDING FLOW VIEW
  if (viewMode === 'onboarding') {
    return (
      <OnboardingFlow
        initialProfile={profile}
        onComplete={(newProfile, chosenPlan) => {
          setProfile(newProfile);
          if (chosenPlan) {
            handleUpdateSubscription({
              ...subscription,
              planId: chosenPlan,
            });
          }
          setViewMode('workspace');
          setCurrentTab('home');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* MOBILE TOP BAR (visible on small screens) */}
      <div className="md:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 sticky top-0 z-40">
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          aria-label="Finaura Financial OS Home"
          className="flex items-center gap-2 cursor-pointer"
        >
          <FinauraLogo size="sm" theme="dark" subtitle="Financial OS" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleOpenAI()}
            className="p-1.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded-lg text-xs flex items-center gap-1 font-bold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER OVERLAY */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-slate-950/80 backdrop-blur-xs flex animate-in fade-in duration-150">
          <div className="w-72 bg-slate-900 h-full overflow-y-auto">
            <SidebarNav
              currentTab={currentTab}
              currentSubTab={currentSubTab}
              onNavigate={handleNavigate}
              profile={profile}
              onSelectBusiness={handleSelectBusiness}
              currentUser={currentUser}
              onOpenAI={(p) => {
                setMobileDrawerOpen(false);
                handleOpenAI(p);
              }}
              onOpenAuthModal={() => {
                setMobileDrawerOpen(false);
                setShowWorkspaceAuthModal(true);
              }}
              onSignOut={handleSignOut}
              onOpenSettings={() => {
                setMobileDrawerOpen(false);
                setShowSettingsModal(true);
              }}
              onOpenNotifications={() => {
                setMobileDrawerOpen(false);
                setShowNotificationsModal(true);
              }}
              onOpenHelp={() => {
                setMobileDrawerOpen(false);
                setShowHelpModal(true);
              }}
              onViewPublicLanding={() => {
                setMobileDrawerOpen(false);
                setViewMode('public_landing');
              }}
              isCollapsed={false}
              onToggleCollapse={() => {}}
              invoices={invoices}
              complianceActions={complianceActions}
              transactions={transactions}
              currentPlanId={subscription.planId}
            />
          </div>
          <div className="flex-1" onClick={() => setMobileDrawerOpen(false)} />
        </div>
      )}

      {/* DESKTOP FIXED LEFT SIDEBAR NAVIGATION */}
      <div className="hidden md:block shrink-0 sticky top-0 h-screen overflow-y-auto">
        <SidebarNav
          currentTab={currentTab}
          currentSubTab={currentSubTab}
          onNavigate={handleNavigate}
          profile={profile}
          onSelectBusiness={handleSelectBusiness}
          currentUser={currentUser}
          onOpenAI={handleOpenAI}
          onOpenAuthModal={() => setShowWorkspaceAuthModal(true)}
          onSignOut={handleSignOut}
          onOpenSettings={() => setShowSettingsModal(true)}
          onOpenNotifications={() => setShowNotificationsModal(true)}
          onOpenHelp={() => setShowHelpModal(true)}
          onViewPublicLanding={() => setViewMode('public_landing')}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          invoices={invoices}
          complianceActions={complianceActions}
          transactions={transactions}
          currentPlanId={subscription.planId}
        />
      </div>

      {/* MAIN WORKSPACE CONTENT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 min-h-screen">
        
        {/* TOP DYNAMIC BREADCRUMB NAVIGATION BAR */}
        <header className="sticky top-0 z-20 shadow-2xs">
          <BreadcrumbNav
            currentTab={currentTab}
            currentSubTab={currentSubTab}
            onNavigate={handleNavigate}
            profile={profile}
            currentUser={currentUser}
            onOpenAI={handleOpenAI}
            onOpenAddTransaction={() => setShowAddTransactionModal(true)}
            onOpenCreateInvoice={() => setShowCreateInvoiceModal(true)}
            onOpenUploadDoc={() => setShowUploadDocModal(true)}
            onOpenAskCA={() => setShowAskCAModal(true)}
            onOpenNotifications={() => setShowNotificationsModal(true)}
          />
        </header>

        {/* MAIN VIEW CONTENT ROUTER */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-8">
          
          {/* 1. 🏠 HOME VIEW */}
          {(currentTab === 'home' || currentTab === 'dashboard') && (
            <DashboardView
              profile={profile}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
            />
          )}

          {/* 2. 💰 FINANCE WORKSPACE VIEW */}
          {(currentTab === 'finance' ||
            currentTab === 'accounting' ||
            currentTab === 'expenses' ||
            currentTab === 'invoices') && (
            <FinanceWorkspaceView
              profile={profile}
              transactions={transactions}
              invoices={invoices}
              expensesSummary={expenses}
              onUpdateTransaction={handleUpdateTransaction}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
              onOpenAddTransaction={() => setShowAddTransactionModal(true)}
              onOpenCreateInvoice={() => setShowCreateInvoiceModal(true)}
              onAddInvoice={handleAddInvoice}
              onUpdateBankDetails={(newBank) => setProfile((prev) => ({ ...prev, bankDetails: newBank }))}
              currentUser={currentUser}
              initialSubTab={
                currentSubTab ||
                (currentTab === 'accounting' ? 'transactions' :
                 currentTab === 'expenses' ? 'expenses' :
                 currentTab === 'invoices' ? 'invoices' : 'overview')
              }
            />
          )}

          {/* 3. 🧾 TAX WORKFLOW & CENTER */}
          {currentTab === 'tax' && (
            <TaxView
              profile={profile}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
            />
          )}

          {/* 4. ✅ COMPLIANCE HQ */}
          {currentTab === 'compliance' && (
            <ComplianceView
              actions={complianceActions}
              updates={governmentUpdates}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
            />
          )}

          {/* 5. 📁 DOCUMENTS VAULT */}
          {currentTab === 'documents' && (
            <DocumentsView
              documents={documents}
              onUploadDoc={handleUploadDoc}
              onNavigate={handleNavigate}
            />
          )}

          {/* 6. 🤖 AI WORKSPACE */}
          {(currentTab === 'ai' || currentTab === 'ask_ai') && (
            <AIWorkspaceView
              profile={profile}
              onOpenAddTransaction={() => setShowAddTransactionModal(true)}
              onNavigate={handleNavigate}
            />
          )}

          {/* 7. 👨💼 PROFESSIONALS / CA MARKETPLACE */}
          {(currentTab === 'professionals' || currentTab === 'ca_services') && (
            <CAMarketplaceView
              activeServices={caServices}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
            />
          )}

          {/* 8. 📅 CALENDAR WORKSPACE */}
          {currentTab === 'calendar' && (
            <CalendarWorkspaceView
              events={calendarEvents}
              onOpenAddTask={() => setShowAddTaskModal(true)}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
            />
          )}

          {/* 9. MORE SECTION VIEWS */}
          {['customers', 'vendors', 'payroll', 'inventory', 'reports', 'integrations'].includes(currentTab) && (
            <MoreWorkspaceView
              section={currentTab as any}
              profile={profile}
              onNavigate={handleNavigate}
              onOpenAI={handleOpenAI}
              onOpenAddTransaction={() => setShowAddTransactionModal(true)}
              onOpenCreateInvoice={() => setShowCreateInvoiceModal(true)}
            />
          )}

          {/* 10. 💳 WORKSPACE PLAN & BILLING (Phases 8, 9, 10, 11) */}
          {(currentTab === 'billing' || currentTab === 'settings') && (
            <SubscriptionBillingView
              subscription={subscription}
              onUpdateSubscription={handleUpdateSubscription}
              billingInvoices={billingInvoices}
              onAddInvoice={handleAddBillingInvoice}
              metrics={usageMetrics}
              profile={profile}
              invoices={invoices}
              documents={documents}
              onNavigateToCA={() => handleNavigate('professionals')}
            />
          )}

        </main>
      </div>

      {/* UNIVERSAL HELP & AI COPILOT DRAWER */}
      <AskFinauraDrawer
        isOpen={isAIDrawerOpen}
        onClose={() => setIsAIDrawerOpen(false)}
        initialPrompt={aiPrompt}
        onNavigate={handleNavigate}
        profile={profile}
      />

      {/* GUIDED 4-STEP ACTION MODALS */}
      <AddTransactionModal
        isOpen={showAddTransactionModal}
        onClose={() => setShowAddTransactionModal(false)}
        onSave={handleAddTransaction}
      />

      <UploadDocumentModal
        isOpen={showUploadDocModal}
        onClose={() => setShowUploadDocModal(false)}
        onUploadComplete={handleUploadDoc}
      />

      <CreateInvoiceModal
        isOpen={showCreateInvoiceModal}
        onClose={() => setShowCreateInvoiceModal(false)}
        onSave={handleAddInvoice}
        profile={profile}
      />

      <AskCAModal
        isOpen={showAskCAModal}
        onClose={() => setShowAskCAModal(false)}
        onSubmitted={() => {
          alert('Your CA request has been submitted to ICAI-verified professionals. You will receive an update in the Professionals tab.');
        }}
      />

      <AddTaskModal
        isOpen={showAddTaskModal}
        onClose={() => setShowAddTaskModal(false)}
        onSave={handleAddCalendarTask}
      />

      <NotificationsModal
        isOpen={showNotificationsModal}
        onClose={() => setShowNotificationsModal(false)}
        onNavigate={handleNavigate}
        onOpenAI={handleOpenAI}
      />

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        profile={profile}
        onUpdateProfile={(updated) => setProfile(updated)}
        subscription={subscription}
        onNavigateToBilling={() => {
          setShowSettingsModal(false);
          handleNavigate('billing');
        }}
      />

      <HelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        onNavigate={handleNavigate}
        onOpenAI={handleOpenAI}
      />

      {/* AUTH MODAL FOR SWITCHING / CONNECTING ACCOUNTS */}
      <AuthModal
        isOpen={showWorkspaceAuthModal}
        onClose={() => setShowWorkspaceAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
