import React, { useState } from 'react';
import {
  FileText,
  Plus,
  ArrowRight,
  Check,
  Send,
  User,
  Package,
  IndianRupee,
  Eye,
  AlertCircle,
  Clock,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import { Invoice, InvoiceItem, NavTab } from '../../types';
import { NextBestAction } from '../NextBestAction';
import { ExplainWhyCard } from '../ExplainWhyCard';

interface InvoicingViewProps {
  invoices: Invoice[];
  onAddInvoice: (invoice: Invoice) => void;
  onNavigate: (tab: NavTab) => void;
}

export const InvoicingView: React.FC<InvoicingViewProps> = ({
  invoices,
  onAddInvoice,
  onNavigate,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  // 5-step wizard: 1 | 2 | 3 | 4 | 5
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Invoice Form State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientGstin, setClientGstin] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: 'Consulting & Engineering Support', quantity: 1, rate: 75000, gstRate: 18, amount: 75000 },
  ]);
  const [dueDate, setDueDate] = useState('2026-09-15');

  const subtotal = items.reduce((acc, item) => acc + item.quantity * item.rate, 0);
  const gstTotal = items.reduce((acc, item) => acc + (item.quantity * item.rate * item.gstRate) / 100, 0);
  const totalAmount = subtotal + gstTotal;

  const handleAddItem = () => {
    setItems([...items, { description: 'Additional Deliverable', quantity: 1, rate: 25000, gstRate: 18, amount: 25000 }]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, idx) => idx !== index));
    }
  };

  const handleCompleteInvoice = () => {
    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2024-00${invoices.length + 1}`,
      clientName: clientName || 'Enterprise Client Ltd',
      clientEmail: clientEmail || 'accounts@client.com',
      clientGstin: clientGstin || '29AABCK1234F1Z1',
      date: new Date().toISOString().split('T')[0],
      dueDate,
      items,
      subtotal,
      gstAmount: gstTotal,
      total: totalAmount,
      status: 'sent',
    };
    onAddInvoice(newInvoice);
    setIsCreating(false);
    setCurrentStep(1);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider font-geist">
            CASH FLOW ENGINE
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 font-geist tracking-tight mt-0.5">
            {isCreating ? 'CREATE AN INVOICE' : 'INVOICES & RECEIVABLES'}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {isCreating
              ? 'Follow the 5 simple steps to generate a GST-compliant e-invoice in 60 seconds.'
              : 'Track paid, sent, and overdue client balances with automated reminder follow-ups.'}
          </p>
        </div>

        {!isCreating && (
          <button
            onClick={() => setIsCreating(true)}
            className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold py-3 px-5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Invoice</span>
          </button>
        )}
      </div>

      {/* 09. NEXT BEST ACTION */}
      {!isCreating && (
        <NextBestAction
          category="RECEIVABLES MANAGEMENT"
          title="Send 1-Click Reminder for ₹42,000 Overdue Balance"
          subtitle="Zepto Delivery Hubs (Invoice #INV-2024-002) is 14 days overdue."
          urgency="urgent"
          whyAmISeeingThis="Payment was due on Aug 16, 2026. Automated follow-up was not sent yet."
          whatShouldIDo="Click 'Send Reminder' to ping the client finance desk via professional email template."
          whatHappensNext="Client will receive payment link with instant UPI/NEFT reconciliation."
          actionLabel="SEND REMINDER"
          onAction={() => alert('Automated payment reminder and UPI link sent to finance@zepto.co!')}
        />
      )}

      {/* 13. GUIDED 5-STEP INVOICE CREATOR */}
      {isCreating ? (
        <div className="bg-white rounded-2xl shadow-[0px_8px_30px_rgba(10,15,30,0.06)] border border-slate-200 p-6 md:p-8 space-y-6">
          {/* Step Progress Bar */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2 font-geist">
              <span className="text-slate-900 font-bold">Step {currentStep} of 5</span>
              <span>
                {currentStep === 1 && '1. Choose Customer'}
                {currentStep === 2 && '2. Add Service / Product'}
                {currentStep === 3 && '3. Add Amount & Taxes'}
                {currentStep === 4 && '4. Review Draft'}
                {currentStep === 5 && '5. Send & Generate'}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-slate-900 transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* STEP 1: CHOOSE CUSTOMER */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-slate-700" />
                <h3 className="text-lg font-bold text-slate-900 font-geist">Step 1 — Choose Customer</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-900 block mb-1">Customer / Client Name</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Infosys Enterprise Labs"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-900 block mb-1">Client Email (for delivery)</label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. billing@infosys.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-900 block mb-1">Client GSTIN (Optional for B2C)</label>
                    <input
                      type="text"
                      value={clientGstin}
                      onChange={(e) => setClientGstin(e.target.value)}
                      placeholder="29AAAAA0000A1Z5"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setIsCreating(false)}
                  className="text-xs text-slate-500 hover:text-slate-900 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-slate-900 text-white hover:bg-slate-800 font-semibold text-xs py-2.5 px-6 rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <span>Next: Add Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: ADD SERVICE / PRODUCT */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-slate-700" />
                <h3 className="text-lg font-bold text-slate-900 font-geist">Step 2 — Add Service or Product</h3>
              </div>

              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Line Item #{idx + 1}</span>
                      {items.length > 1 && (
                        <button onClick={() => handleRemoveItem(idx)} className="text-red-700 hover:opacity-80">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-900 block mb-1">Description / SAC Code</label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...items];
                          updated[idx].description = e.target.value;
                          setItems(updated);
                        }}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                ))}

                <button
                  onClick={handleAddItem}
                  className="text-xs font-semibold text-slate-900 hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Add another line item</span>
                </button>
              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setCurrentStep(1)} className="text-xs text-slate-500 font-semibold">
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="bg-slate-900 text-white hover:bg-slate-800 font-semibold text-xs py-2.5 px-6 rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <span>Next: Add Amount</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ADD AMOUNT */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-slate-700" />
                <h3 className="text-lg font-bold text-slate-900 font-geist">Step 3 — Add Amount &amp; GST Rates</h3>
              </div>

              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="font-semibold text-slate-900 block mb-1">Quantity</label>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => {
                          const updated = [...items];
                          updated[idx].quantity = Number(e.target.value);
                          setItems(updated);
                        }}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-900 block mb-1">Rate (₹)</label>
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) => {
                          const updated = [...items];
                          updated[idx].rate = Number(e.target.value);
                          setItems(updated);
                        }}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-geist font-bold"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-900 block mb-1">GST Slab</label>
                      <select
                        value={item.gstRate}
                        onChange={(e) => {
                          const updated = [...items];
                          updated[idx].gstRate = Number(e.target.value);
                          setItems(updated);
                        }}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg"
                      >
                        <option value={18}>18% (Standard Services)</option>
                        <option value={12}>12% (Specified Tech)</option>
                        <option value={5}>5% (Essential Goods)</option>
                        <option value={0}>0% (Export with LUT)</option>
                      </select>
                    </div>
                  </div>
                ))}

                <div>
                  <label className="text-xs font-semibold text-slate-900 block mb-1">Payment Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full sm:w-64 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setCurrentStep(2)} className="text-xs text-slate-500 font-semibold">
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="bg-slate-900 text-white hover:bg-slate-800 font-semibold text-xs py-2.5 px-6 rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <span>Next: Review Draft</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW */}
          {currentStep === 4 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-slate-700" />
                <h3 className="text-lg font-bold text-slate-900 font-geist">Step 4 — Review Invoice Draft</h3>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-4 text-xs">
                <div className="flex justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="font-bold text-slate-900 block">Billed To:</span>
                    <span className="text-slate-600">{clientName || 'Acme Global Ventures'}</span>
                    <span className="text-slate-500 block">{clientEmail || 'billing@acme.com'}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block">Due Date:</span>
                    <span className="text-slate-600">{dueDate}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex justify-between py-1 border-b border-slate-100">
                      <span>{item.description} (x{item.quantity})</span>
                      <span className="font-geist font-semibold text-slate-900">₹{(item.quantity * item.rate).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200 space-y-1">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span className="font-geist">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>GST (18%):</span>
                    <span className="font-geist">₹{gstTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total Amount Payable:</span>
                    <span className="font-geist text-base text-slate-900 font-black">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button onClick={() => setCurrentStep(3)} className="text-xs text-slate-500 font-semibold">
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(5)}
                  className="bg-slate-900 text-white hover:bg-slate-800 font-semibold text-xs py-2.5 px-6 rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <span>Next: Send</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: SEND */}
          {currentStep === 5 && (
            <div className="space-y-4 animate-in fade-in text-center py-4">
              <div className="w-14 h-14 bg-slate-100 text-slate-900 border border-slate-200 rounded-full flex items-center justify-center mx-auto">
                <Send className="w-7 h-7 text-slate-800" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 font-geist">Step 5 — Ready to Send!</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Finaura will generate the PDF invoice, dispatch to <strong>{clientEmail || 'client email'}</strong>, and track live payment status in your workspace.
              </p>

              <div className="pt-4 flex justify-center gap-3">
                <button onClick={() => setCurrentStep(4)} className="text-xs text-slate-500 font-semibold px-4">
                  Back
                </button>
                <button
                  onClick={handleCompleteInvoice}
                  className="bg-slate-900 text-white hover:bg-slate-800 font-semibold text-sm py-3 px-8 rounded-xl flex items-center gap-2 shadow-md transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-slate-100" />
                  <span>DISPATCH INVOICE &amp; TRACK</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* INVOICE LIST OR 23. TEACHING EMPTY STATE */
        <div className="space-y-4">
          {invoices.length === 0 ? (
            /* 23. EMPTY STATE THAT TEACHES */
            <div className="bg-white rounded-2xl p-8 md:p-12 text-center border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-geist">NO INVOICES YET</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                Create your first invoice to start tracking customer payments, automate GST calculations, and receive automated credit alerts.
              </p>
              <button
                onClick={() => setIsCreating(true)}
                className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold py-3 px-6 rounded-xl inline-flex items-center gap-2 shadow-sm transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>CREATE INVOICE</span>
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-4 space-y-3">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-slate-900 font-geist">Recent Client Invoices</h3>
                <span className="text-xs text-slate-500">{invoices.length} Total</span>
              </div>

              <div className="space-y-2.5">
                {invoices.map((inv) => (
                  <div
                    key={inv.id}
                    className="p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900 font-geist">{inv.invoiceNumber}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            inv.status === 'paid'
                              ? 'bg-slate-100 text-slate-800 border border-slate-200'
                              : inv.status === 'overdue'
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mt-1">{inv.clientName}</div>
                      <div className="text-[11px] text-slate-500">Due: {inv.dueDate}</div>
                    </div>

                    <div className="flex sm:flex-col sm:items-end justify-between items-center gap-2">
                      <div className="text-base font-black font-geist text-slate-900">
                        ₹{inv.total.toLocaleString('en-IN')}
                      </div>
                      {inv.status === 'overdue' ? (
                        <button
                          onClick={() => alert(`Reminder sent to ${inv.clientEmail}!`)}
                          className="text-xs bg-red-700 text-white hover:bg-red-800 px-3 py-1 rounded-md font-semibold shadow-sm"
                        >
                          Remind Client
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-500">GST (18%): ₹{inv.gstAmount.toLocaleString('en-IN')}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
