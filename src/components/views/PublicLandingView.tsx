import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Building2,
  Briefcase,
  Layers,
  ChevronRight,
  LogIn,
  Sliders,
  DollarSign,
  Check,
  Clock,
  UserCheck,
  Compass,
  Zap,
  ArrowUpRight
} from 'lucide-react';
import { UserPersona, BusinessType, UserAccount } from '../../types';
import { FinauraLogo, FinauraLogoMark } from '../FinauraLogo';
import { AuthModal } from '../AuthModal';

interface PublicLandingViewProps {
  onEnterApp: (persona?: UserPersona, businessName?: string) => void;
  onStartOnboarding: () => void;
  onAuthenticate?: (user: UserAccount, defaultPersona?: UserPersona, defaultBusinessName?: string) => void;
}

export function PublicLandingView({ onEnterApp, onStartOnboarding, onAuthenticate }: PublicLandingViewProps) {
  const [selectedPersona, setSelectedPersona] = useState<UserPersona>('startup');
  const [estTurnover, setEstTurnover] = useState<number>(45); // in Lakhs INR
  const [estBusinessType, setEstBusinessType] = useState<BusinessType>('pvt_ltd');

  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const estimatedTaxSavings = Math.round(estTurnover * 0.045 * 10) / 10;
  const estimatedHoursSaved = Math.round(14 + (estTurnover / 15) * 4);
  const estimatedPenaltyRiskAvoided = Math.round(15000 + estTurnover * 600);

  const personasData: Record<
    UserPersona,
    {
      title: string;
      tagline: string;
      icon: any;
      painPoint: string;
      finauraAdvantage: string;
      keyFeatures: string[];
      statutorySection: string;
      sampleTurnover: string;
    }
  > = {
    startup: {
      title: 'Tech Startups & High-Growth Founders',
      tagline: 'Preserve runway, automate TDS contractor deductions, and stay investor-ready.',
      icon: Zap,
      painPoint: 'Founders lose valuable engineering time wrestling with complex accounting charts, missing Section 194J contractor TDS cutoffs, and risking statutory interest under Section 234.',
      finauraAdvantage: 'Continuous cash runway velocity tracking, instant vendor deduplication, TDS Challan 281 drafting, and Section 80-IAC tax exemption readiness.',
      keyFeatures: [
        'Real-time cash runway & monthly burn velocity',
        'Section 194J / 194C contractor TDS computation in 1 click',
        'ESOP & statutory compliance audit trail',
        'Direct collaboration with startup-specialized ICAI CAs',
      ],
      statutorySection: 'Section 80-IAC & TDS 194J',
      sampleTurnover: '₹50L – ₹10Cr Seed/Series A',
    },
    freelancer: {
      title: 'Freelancers & Independent Consultants',
      tagline: 'Presumptive tax optimization, foreign remittance LUTs, and zero spreadsheet stress.',
      icon: Briefcase,
      painPoint: 'Independent creators overpay income tax by neglecting Section 44ADA (50% presumptive profit rule) and face penalties for unfiled export remittance LUTs.',
      finauraAdvantage: 'Instant 44ADA presumptive computation, zero-rated export invoicing with automatic Letter of Undertaking (LUT) support, and automated retainer tracking.',
      keyFeatures: [
        'Section 44ADA 50% presumptive deduction engine',
        'Zero-rated export invoices with GST LUT compliance',
        'Client retainer management with polite automated nudges',
        'Plain English bank transaction categorization',
      ],
      statutorySection: 'Section 44ADA & Zero-Rated LUT',
      sampleTurnover: '₹12L – ₹75L Annual Invoicing',
    },
    msme: {
      title: 'Agencies, Studios & Professional Services',
      tagline: 'Milestone retainers, vendor TDS withholding, and effortless GST input reconciliation.',
      icon: Building2,
      painPoint: 'Delayed client payments strain operational cash flow, while unmatched vendor invoices in GSTR-2B cause massive forfeited Input Tax Credit (ITC).',
      finauraAdvantage: 'Automated GSTR-2B vs purchase ledger reconciliation, scheduled milestone billing, and 1-click Challan 281 vendor tax payments.',
      keyFeatures: [
        'Automated GSTR-2B Input Tax Credit (ITC) reconciliation',
        'Challan 281 TDS payment batching for vendor disbursements',
        'GST-compliant e-invoicing with QR verification',
        'Quarterly financial health & statutory scorecards',
      ],
      statutorySection: 'GSTR-3B ITC & Section 194C',
      sampleTurnover: '₹40L – ₹5Cr Annual Billing',
    },
    agency: {
      title: 'D2C Brands & Multi-Channel MSMEs',
      tagline: 'Omnichannel marketplace reconciliation, TCS deduplication, and inventory margins.',
      icon: Compass,
      painPoint: 'Marketplace deductions (Amazon/Flipkart TCS & TDS 194O), returns, and multi-state GST filings create persistent accounting confusion.',
      finauraAdvantage: 'Unified payout settlement parsing, automated TCS tax credit claims, unit margin protection, and MCA-compliant statutory audit logs.',
      keyFeatures: [
        'Marketplace TCS & Section 194O deduction reconciliation',
        'Multi-state GSTR-1 jurisdiction breakdown',
        'Tamper-proof, MCA-compliant statutory audit logs',
        'Direct CA assignment for annual corporate filing',
      ],
      statutorySection: 'Section 194O & E-Commerce TCS',
      sampleTurnover: '₹75L – ₹15Cr Omnichannel GMV',
    },
  };

  const handleLaunchDemoWithPersona = (p: UserPersona) => {
    const defaultNames: Record<UserPersona, string> = {
      startup: 'Nexus AI Labs Pvt Ltd',
      freelancer: 'Studio Murthy Design',
      msme: 'Vanguard Digital Media LLP',
      agency: 'Aura Lifestyle D2C Brands',
    };
    onEnterApp(p, defaultNames[p]);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFC] text-slate-900 flex flex-col font-sans selection:bg-slate-200 selection:text-slate-900">
      
      {/* 1. PUBLIC NAVIGATION HEADER (MINIMALIST & CLEAN) */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 md:px-12 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
          
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <FinauraLogo size="md" subtitle="Financial OS for Bharat" />
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-600">
            <a href="#what-we-solve" className="hover:text-slate-900 transition-colors">
              The Problem
            </a>
            <a href="#why-finaura" className="hover:text-slate-900 transition-colors">
              Architecture
            </a>
            <a href="#personas" className="hover:text-slate-900 transition-colors">
              Personas
            </a>
            <a href="#estimator" className="hover:text-slate-900 transition-colors">
              Savings Estimator
            </a>
            <a href="#ca-network" className="hover:text-slate-900 transition-colors">
              CA Network
            </a>
          </nav>

          {/* Clean Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setAuthMode('login');
                setShowAuthModal(true);
              }}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg transition-colors"
            >
              Sign In
            </button>

            <button
              onClick={onStartOnboarding}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all active:scale-[0.98]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION (GENEROUS WHITESPACE, HIGH-VALUE TYPOGRAPHY) */}
      <section className="relative px-6 md:px-12 pt-20 md:pt-28 pb-20 md:pb-28 border-b border-slate-200/60 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Subtle Monotone Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
            <span>Built for Indian Founders, Freelancers &amp; MSMEs</span>
          </div>

          {/* High-Value Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-slate-900 font-geist tracking-tight leading-[1.12]">
            Business finance and compliance, <br className="hidden sm:inline" />
            <span className="text-slate-500 font-normal">without the accounting chaos.</span>
          </h1>

          {/* Refined Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Finaura eliminates spreadsheets and surprise tax notices with plain-language decisions. Connect bank accounts, track GST &amp; TDS deadlines in real time, and collaborate directly with certified Chartered Accountants.
          </p>

          {/* Minimalist Action Controls */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onStartOnboarding}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setAuthMode('login');
                setShowAuthModal(true);
              }}
              className="w-full sm:w-auto bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-medium text-sm py-3 px-5 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <span>Sign In / Demo Access</span>
            </button>
          </div>

          {/* Minimalist Key Metric Grid */}
          <div className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto text-left border-t border-slate-100">
            <div className="space-y-1">
              <div className="text-2xl font-semibold text-slate-900 font-geist">100%</div>
              <div className="text-xs font-medium text-slate-700">On-Time Compliance</div>
              <p className="text-[11px] text-slate-500">Zero Section 234 interest fees</p>
            </div>

            <div className="space-y-1">
              <div className="text-2xl font-semibold text-slate-900 font-geist">~45 sec</div>
              <div className="text-xs font-medium text-slate-700">Daily Bookkeeping</div>
              <p className="text-[11px] text-slate-500">1-by-1 decision approvals</p>
            </div>

            <div className="space-y-1">
              <div className="text-2xl font-semibold text-slate-900 font-geist">Verified</div>
              <div className="text-xs font-medium text-slate-700">ICAI CA Network</div>
              <p className="text-[11px] text-slate-500">Direct human review &amp; filing</p>
            </div>

            <div className="space-y-1">
              <div className="text-2xl font-semibold text-slate-900 font-geist">256-bit</div>
              <div className="text-xs font-medium text-slate-700">Bank-Grade Privacy</div>
              <p className="text-[11px] text-slate-500">Encrypted ledger persistence</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: THE PROBLEM WE SOLVE (CLEAN MINIMALIST ARCHITECTURE) */}
      <section id="what-we-solve" className="px-6 md:px-12 py-20 md:py-28 border-b border-slate-200/60 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-geist block">
              The Problem
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 font-geist tracking-tight leading-snug">
              Why traditional accounting software fails Indian business owners
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Running a business in India requires navigating over 38 annual statutory deadlines. Traditional tools were built for accountants, creating unnecessary friction for founders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Problem 1 */}
            <div className="p-8 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">01 / Penalties</span>
                <h3 className="text-lg font-semibold text-slate-900 font-geist">Surprise Tax Penalties &amp; Interest Leaks</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Missing quarterly Advance Tax installments triggers automatic <strong>1% per month interest under Section 234B/234C</strong>. Delayed GSTR-3B filings accumulate daily late fees.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/60">
                <span className="text-xs font-semibold text-slate-900 block mb-1">The Finaura Solution</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Statutory Radar tracks deadlines in advance, calculates exact Challan 281/280 dues, and generates action plans 14 days before cutoff.
                </p>
              </div>
            </div>

            {/* Problem 2 */}
            <div className="p-8 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">02 / Tax Credits</span>
                <h3 className="text-lg font-semibold text-slate-900 font-geist">Unclaimed GST Input Tax Credit (ITC)</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  When vendors fail to file GSTR-1 promptly, their invoices do not appear in your GSTR-2B. Businesses lose an average of <strong>₹40,000 to ₹1.5 Lakhs annually</strong> in unclaimed tax credits.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/60">
                <span className="text-xs font-semibold text-slate-900 block mb-1">The Finaura Solution</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Automated GSTR-2B reconciliation instantly flags missing vendor uploads and generates pre-composed WhatsApp &amp; email follow-ups.
                </p>
              </div>
            </div>

            {/* Problem 3 */}
            <div className="p-8 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">03 / Jargon</span>
                <h3 className="text-lg font-semibold text-slate-900 font-geist">Spreadsheet Jargon &amp; Ledger Confusion</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Founders are forced to learn debit and credit conventions, chart of accounts codes, and journal vouchers instead of building their business.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/60">
                <span className="text-xs font-semibold text-slate-900 block mb-1">The Finaura Solution</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  1-by-1 Guided Decision Cards explain <em>"Why am I seeing this?"</em> and <em>"What happens next?"</em> so you approve entries in seconds.
                </p>
              </div>
            </div>

            {/* Problem 4 */}
            <div className="p-8 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">04 / Collaboration</span>
                <h3 className="text-lg font-semibold text-slate-900 font-geist">Unresponsive CA Communications</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sending zip archives and fragmented WhatsApp photos to accountants leads to last-minute rush filing, unexpected billing spikes, and zero advisory.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/60">
                <span className="text-xs font-semibold text-slate-900 block mb-1">The Finaura Solution</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Integrated CA Workroom with transparent milestone pricing, live ledger access, and 1-click video consultations with verified ICAI partners.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SECTION: WHY CHOOSE FINAURA (4 PILLARS WITH AMPLE SPACE) */}
      <section id="why-finaura" className="px-6 md:px-12 py-20 md:py-28 border-b border-slate-200/60 bg-[#FBFBFC]">
        <div className="max-w-5xl mx-auto space-y-16">
          
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-geist block">
              Core Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 font-geist tracking-tight leading-snug">
              Engineered for clarity, speed, and accuracy
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Four architectural principles that transform financial management into a quiet, proactive command center.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 mb-3">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 font-geist">Zero Jargon</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every metric and notification is explained in simple language with contextual tooltips and clear next steps.
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-900 flex items-center gap-1 pt-3 border-t border-slate-100">
                1-Click Approvals <ChevronRight className="w-3 h-3 text-slate-400" />
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 font-geist">Automated Tax Clock</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Active calendar tracking GSTR-1, GSTR-3B, TDS Challan 281, and Advance Tax installments automatically.
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-900 flex items-center gap-1 pt-3 border-t border-slate-100">
                Zero Late Penalties <ChevronRight className="w-3 h-3 text-slate-400" />
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 mb-3">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 font-geist">Financial Foresight</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Proactive anomaly detection flagging expense spikes, burn rate increases, and margin shifts before runway is impacted.
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-900 flex items-center gap-1 pt-3 border-t border-slate-100">
                Ask Finaura AI <ChevronRight className="w-3 h-3 text-slate-400" />
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 mb-3">
                  <UserCheck className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 font-geist">Verified CA Network</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct access to ICAI practitioners for statutory audits, Section 80-IAC certifications, and tax notices.
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-900 flex items-center gap-1 pt-3 border-t border-slate-100">
                Fixed Deliverables <ChevronRight className="w-3 h-3 text-slate-400" />
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 5. SECTION: TAILORED PERSONA BLUEPRINTS */}
      <section id="personas" className="px-6 md:px-12 py-20 md:py-28 border-b border-slate-200/60 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-geist block">
              Tailored Blueprints
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 font-geist tracking-tight leading-snug">
              Calibrated to your exact business model
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Finaura configures its dashboard, tax algorithms, and statutory alerts based on your archetype.
            </p>
          </div>

          {/* Minimalist Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl max-w-xl">
            {(['startup', 'freelancer', 'msme', 'agency'] as UserPersona[]).map((p) => {
              const isActive = selectedPersona === p;
              return (
                <button
                  key={p}
                  onClick={() => setSelectedPersona(p)}
                  className={`flex-1 min-w-[110px] py-2 px-3 rounded-lg text-xs font-medium transition-all text-center ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {p === 'startup' ? 'Tech Startup' : p === 'freelancer' ? 'Freelancer' : p === 'msme' ? 'Agency / Studio' : 'D2C Brand'}
                </button>
              );
            })}
          </div>

          {/* Persona Card Detail */}
          {(() => {
            const current = personasData[selectedPersona];
            return (
              <div className="p-8 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-8">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/60">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-xl font-semibold text-slate-900 font-geist">
                        {current.title}
                      </h3>
                      <span className="text-[10px] font-mono font-medium px-2 py-0.5 bg-slate-200/80 text-slate-800 rounded">
                        {current.statutorySection}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {current.tagline}
                    </p>
                  </div>

                  <button
                    onClick={() => handleLaunchDemoWithPersona(selectedPersona)}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition-all self-start sm:self-auto"
                  >
                    <span>Preview {selectedPersona.toUpperCase()} Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                      The Daily Friction
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white p-5 rounded-xl border border-slate-200/60">
                      {current.painPoint}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                      The Finaura Transformation
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white p-5 rounded-xl border border-slate-200/60">
                      {current.finauraAdvantage}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-3">
                    Included Modules
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {current.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200/60">
                        <Check className="w-3.5 h-3.5 text-slate-900 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })()}

        </div>
      </section>

      {/* 6. INTERACTIVE TAX & SAVINGS ESTIMATOR (CLEAN ROI) */}
      <section id="estimator" className="px-6 md:px-12 py-20 md:py-28 border-b border-slate-200/60 bg-[#FBFBFC]">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-geist block">
              ROI &amp; Savings Calculator
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 font-geist tracking-tight leading-snug">
              Calculate your time and tax savings
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Adjust your estimated turnover to simulate tax optimization benefits, avoided interest penalties, and hours recovered each month.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 md:p-10 space-y-8 shadow-sm">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Turnover slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-semibold text-slate-900">Annual Business Turnover</label>
                  <span className="text-base font-semibold text-slate-900 font-geist">₹{estTurnover} Lakhs</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={estTurnover}
                  onChange={(e) => setEstTurnover(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>₹5 Lakhs</span>
                  <span>₹1 Crore</span>
                  <span>₹2 Crore</span>
                </div>
              </div>

              {/* Entity Type */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-900 block">Business Entity Structure</label>
                <select
                  value={estBusinessType}
                  onChange={(e) => setEstBusinessType(e.target.value as BusinessType)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-900"
                >
                  <option value="proprietorship">Sole Proprietorship (Section 44AD/44ADA)</option>
                  <option value="llp">Limited Liability Partnership (LLP)</option>
                  <option value="pvt_ltd">Private Limited Company (Pvt Ltd)</option>
                  <option value="partnership">Partnership Firm</option>
                </select>
              </div>

            </div>

            {/* Calculations Output */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100 text-left">
              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-medium block">Estimated Tax Savings</span>
                <div className="text-2xl font-semibold text-slate-900 font-geist">₹{estimatedTaxSavings}L <span className="text-xs text-slate-400 font-normal">/ year</span></div>
                <p className="text-[11px] text-slate-500">Via optimum expense deductions</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-medium block">Penalty Risks Avoided</span>
                <div className="text-2xl font-semibold text-slate-900 font-geist">₹{estimatedPenaltyRiskAvoided.toLocaleString('en-IN')}</div>
                <p className="text-[11px] text-slate-500">Section 234 &amp; GST late fees</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-medium block">Time Recovered</span>
                <div className="text-2xl font-semibold text-slate-900 font-geist">{estimatedHoursSaved} hrs <span className="text-xs text-slate-400 font-normal">/ month</span></div>
                <p className="text-[11px] text-slate-500">Automated ledger reconciliation</p>
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                onClick={onStartOnboarding}
                className="bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs py-3 px-6 rounded-xl inline-flex items-center gap-2 transition-all active:scale-[0.98]"
              >
                <span>Unlock These Benefits With 2-Min Setup</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 7. SECTION: CERTIFIED CA MARKETPLACE OVERVIEW */}
      <section id="ca-network" className="px-6 md:px-12 py-20 md:py-28 border-b border-slate-200/60 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-geist block">
              Human In The Loop
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 font-geist tracking-tight leading-snug">
              Verified ICAI Chartered Accountants on demand
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Software automates routine data ingestion and calculations; certified CAs handle strategic tax advisory, annual audits, and statutory representation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-900 font-geist block">30-Min Strategic Advisory</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Connect with a specialist CA for equity restructuring, foreign remittance LUT verification, or Section 80-IAC filings.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-900 pt-3 border-t border-slate-200/60 font-mono">
                ₹1,499 / session
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-900 font-geist block">Annual Return Filing</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your CA reviews your Finaura ledger, validates GST/TDS offsets, prepares balance sheets, and signs off on ITR-3/ITR-6 forms.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-900 pt-3 border-t border-slate-200/60 font-mono">
                Milestone Escrow
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-[#FBFBFC] border border-slate-200/80 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-900 font-geist block">Notice Defense Support</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Received a Section 143(1) intimation or GST mismatch notice? Dedicated CAs draft compliant responses in your workspace.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-900 pt-3 border-t border-slate-200/60 font-mono">
                48-Hour SLA
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 8. 3-STEP JOURNEY (CLEAN MINIMAL STEPPER) */}
      <section className="px-6 md:px-12 py-20 md:py-28 border-b border-slate-200/60 bg-[#FBFBFC]">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          
          <div className="space-y-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-geist block">
              Getting Started
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 font-geist tracking-tight">
              Get 100% tax compliant in under 5 minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 block">01</span>
              <h3 className="text-sm font-semibold text-slate-900">Select Business Persona</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Provide your entity type, GST status, and state to calibrate statutory rules and thresholds.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 block">02</span>
              <h3 className="text-sm font-semibold text-slate-900">Upload Statement / Bills</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our parser categorizes transactions, computes Input Tax Credits, and builds your real-time ledger.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 block">03</span>
              <h3 className="text-sm font-semibold text-slate-900">Approve Daily Actions</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Review 3 prioritized recommendations daily and stay audit-ready throughout the fiscal year.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onStartOnboarding}
              className="bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm py-3 px-6 rounded-xl inline-flex items-center gap-2 transition-all active:scale-[0.98]"
            >
              <span>Set Up Your Business Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 9. GLOBAL FOOTER (MINIMAL & QUIET) */}
      <footer className="bg-white px-6 md:px-12 py-12 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <FinauraLogo size="sm" showWordmark={true} />
            <span className="text-slate-300">•</span>
            <span>Intelligent Financial OS for Bharat</span>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium">
            <button onClick={() => onEnterApp()} className="text-slate-600 hover:text-slate-900 transition-colors">
              Demo Workspace
            </button>
            <button onClick={onStartOnboarding} className="text-slate-600 hover:text-slate-900 transition-colors">
              Onboarding
            </button>
            <span className="text-slate-400">© 2026 Finaura Inc.</span>
          </div>

        </div>
      </footer>

      {/* 10. AUTH MODAL WITH GOOGLE, APPLE & EMAIL AUTH */}
      <AuthModal
        isOpen={showAuthModal}
        initialMode={authMode}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(user, defaultPersona, defaultBusinessName) => {
          if (onAuthenticate) {
            onAuthenticate(user, defaultPersona, defaultBusinessName);
          } else {
            onEnterApp(defaultPersona, defaultBusinessName);
          }
        }}
      />

    </div>
  );
}
