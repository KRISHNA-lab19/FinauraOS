import React, { useState } from 'react';
import {
  Users,
  Building,
  DollarSign,
  Package,
  BarChart3,
  PlugZap,
  Plus,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Clock,
  Sparkles,
  Download,
  IndianRupee,
} from 'lucide-react';
import {
  BusinessProfile,
  CustomerItem,
  VendorItem,
  PayrollItem,
  InventoryItem,
  NavTab,
} from '../../types';
import {
  sampleCustomers,
  sampleVendors,
  samplePayroll,
  sampleInventory,
} from '../../data/initialData';

interface MoreWorkspaceViewProps {
  section: 'customers' | 'vendors' | 'payroll' | 'inventory' | 'reports' | 'integrations';
  profile: BusinessProfile;
  onNavigate: (tab: NavTab) => void;
  onOpenAI: (prompt?: string) => void;
  onOpenAddTransaction?: () => void;
  onOpenCreateInvoice?: () => void;
}

export const MoreWorkspaceView: React.FC<MoreWorkspaceViewProps> = ({
  section,
  profile,
  onNavigate,
  onOpenAI,
  onOpenAddTransaction,
  onOpenCreateInvoice,
}) => {
  const [activeSection, setActiveSection] = useState(section);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                SECONDARY OPERATIONS & INTEGRATIONS
              </span>
              <span className="text-xs text-slate-500 font-mono">Entity: {profile.businessName}</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 mt-1 capitalize">
              {activeSection} Management
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Extended business management modules for stakeholders, operational ledgers, and external systems.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeSection === 'customers' && (
              <button
                type="button"
                onClick={onOpenCreateInvoice}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Customer</span>
              </button>
            )}
            {activeSection === 'vendors' && (
              <button
                type="button"
                onClick={onOpenAddTransaction}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Vendor Bill</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-navigation tabs */}
        <div className="flex items-center gap-1 border-t border-slate-200/80 mt-6 pt-3 overflow-x-auto">
          {[
            { id: 'customers', label: 'Customers & CRM', icon: Users },
            { id: 'vendors', label: 'Vendors & MSME 43B(h)', icon: Building },
            { id: 'payroll', label: 'Payroll & TDS 192', icon: DollarSign },
            { id: 'inventory', label: 'Inventory (AS 2)', icon: Package },
            { id: 'reports', label: 'Financial Reports', icon: BarChart3 },
            { id: 'integrations', label: 'API Integrations', icon: PlugZap },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 1: Customers */}
      {activeSection === 'customers' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">B2B & Retail Customer Directory</h3>
            <span className="text-xs text-slate-500">{sampleCustomers.length} Verified Accounts</span>
          </div>

          <div className="divide-y divide-slate-100">
            {sampleCustomers.map((c) => (
              <div key={c.id} className="py-3.5 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">{c.name}</div>
                  <div className="text-xs text-slate-500">{c.company} • GSTIN: {c.gstin}</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">{c.email} • {c.phone}</div>
                </div>

                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Total Lifetime Billed</span>
                    <span className="text-xs font-bold text-slate-900">₹{c.totalBilled.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Pending Outstanding</span>
                    <span className={`text-xs font-extrabold ${c.outstanding > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                      ₹{c.outstanding.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCreateInvoice}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Generate Invoice
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 2: Vendors with MSME 43B(h) */}
      {activeSection === 'vendors' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Vendor Management & Section 43B(h) Shield</h3>
              <p className="text-xs text-slate-500">Auto-identifies MSME registration via Udyam numbers to prevent disallowed expenses</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAI('Check our vendor list for Section 43B(h) disallowance risk')}
              className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI MSME Audit
            </button>
          </div>

          <div className="divide-y divide-slate-100 pt-2">
            {sampleVendors.map((v) => (
              <div key={v.id} className="py-3.5 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{v.name}</span>
                    {v.isMsme && (
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                        MSME {v.msmeCategory}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{v.category} {v.udyamNo && `• Udyam: ${v.udyamNo}`}</div>
                </div>

                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Pending Payable</span>
                    <span className="text-xs font-extrabold text-slate-900">₹{v.pendingAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">45-Day Status</span>
                    <span className={`text-xs font-bold ${
                      v.section43BStatus === 'critical_disallowed' ? 'text-rose-700' :
                      v.section43BStatus === 'warning' ? 'text-amber-700' : 'text-emerald-700'
                    }`}>
                      {v.dueDate}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAddTransaction}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Pay Bill
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 3: Payroll */}
      {activeSection === 'payroll' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Payroll & Section 192 TDS Withholding</h3>
              <p className="text-xs text-slate-500">Calculates EPF, Professional Tax (PT), and TDS deductions calibrated to Tax Act 2025</p>
            </div>
            <button
              type="button"
              onClick={() => alert('Monthly payroll batch dispatches salary credits via HDFC corporate direct netbanking.')}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl"
            >
              Process Monthly Payroll
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {samplePayroll.map((p) => (
              <div key={p.id} className="py-3.5 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">{p.employeeName}</div>
                  <div className="text-xs text-slate-500">{p.designation} • PAN: {p.pan}</div>
                </div>

                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Gross Salary</span>
                    <span className="text-xs font-bold text-slate-900">₹{p.grossSalary.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">TDS (Sec 192)</span>
                    <span className="text-xs font-bold text-rose-700">-₹{p.tdsDeducted.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Net Disbursed</span>
                    <span className="text-xs font-extrabold text-emerald-700">₹{p.netPayable.toLocaleString('en-IN')}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    p.status === 'processed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {p.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 4: Inventory */}
      {activeSection === 'inventory' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Inventory & Stock Valuation (AS 2 / Ind AS 2)</h3>
              <p className="text-xs text-slate-500">Lower of cost or net realizable value valuation model for tax audit</p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {sampleInventory.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-500">SKU: {item.sku} • Category: {item.category}</div>
                </div>

                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Units in Stock</span>
                    <span className="text-xs font-bold text-slate-900">{item.quantity} Units</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Ledger Asset Value</span>
                    <span className="text-xs font-extrabold text-slate-900">₹{item.totalValue.toLocaleString('en-IN')}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.status === 'in_stock' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 5: Reports */}
      {activeSection === 'reports' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Audited Financial Reports & Statutory Statements</h3>
              <p className="text-xs text-slate-500">Export in Schedule III (Companies Act) or ITR format</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {[
              { title: 'Profit & Loss Statement (P&L)', period: 'FY 2026-27 (Q1 & Q2)', format: 'PDF / Excel' },
              { title: 'Balance Sheet (Schedule III Compliant)', period: 'As on Aug 31, 2026', format: 'PDF / Excel' },
              { title: 'GSTR-2B vs Books Reconciliation', period: 'Monthly ITC Match', format: 'Excel / CSV' },
              { title: 'TDS Withholding Summary (Sec 194J/194C/192)', period: 'Q2 FY 2026-27', format: 'PDF' },
            ].map((rep, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{rep.title}</h4>
                  <div className="text-[11px] text-slate-500">{rep.period} • {rep.format}</div>
                </div>
                <button
                  type="button"
                  onClick={() => alert(`Exporting ${rep.title}...`)}
                  className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-400 text-slate-700 text-xs font-bold rounded-lg flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Export
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 6: Integrations */}
      {activeSection === 'integrations' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Government & Banking Integrations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'GSTN Portal API', status: 'Connected', desc: 'Syncs GSTR-1, GSTR-3B & e-Way bills in real-time' },
              { name: 'CBDT Income Tax e-Filing', status: 'Connected', desc: 'Fetches 26AS/AIS and submits ITR directly' },
              { name: 'HDFC Bank Corporate Netbanking', status: 'Connected', desc: 'Automated 2-way bank feeds & reconciliation' },
              { name: 'MCA V3 Portal API', status: 'Connected', desc: 'Syncs master data & annual AOC-4 forms' },
              { name: 'Tally Prime / Zoho Books Sync', status: 'Ready to Connect', desc: 'Export double-entry XML ledgers' },
            ].map((integ, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{integ.name}</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                    {integ.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">{integ.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
