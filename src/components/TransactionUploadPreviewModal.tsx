import React, { useState } from 'react';
import {
  X,
  UploadCloud,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Trash2,
  Sparkles,
  ShieldCheck,
  Edit2,
  Check,
} from 'lucide-react';
import { Transaction } from '../types';
import { parseTransactionsFromCsv, ParsedTransactionRow } from '../lib/csvParser';

interface TransactionUploadPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmImport: (transactions: Transaction[]) => void;
}

const CATEGORY_OPTIONS = [
  'Software & Cloud',
  'Contractors & Freelancers',
  'Marketing & Ad Spend',
  'Office Supplies',
  'Rent & Facilities',
  'Travel & Meals',
  'Utilities & Internet',
  'Legal & Professional',
  'Bank Charges',
  'Taxes & Statutory',
  'Client Retainer / Revenue',
  'General',
];

export const TransactionUploadPreviewModal: React.FC<TransactionUploadPreviewModalProps> = ({
  isOpen,
  onClose,
  onConfirmImport,
}) => {
  const [step, setStep] = useState<'upload' | 'preview'>('upload');
  const [fileName, setFileName] = useState<string>('');
  const [rawText, setRawText] = useState<string>('');
  const [parsedRows, setParsedRows] = useState<ParsedTransactionRow[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setParseError(null);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setRawText(content);
      processCsvText(content, file.name);
    };
    reader.onerror = () => {
      setParseError('Failed to read file. Please verify format.');
      setIsProcessing(false);
    };
    reader.readAsText(file);
  };

  const processCsvText = (text: string, name = 'uploaded_statement.csv') => {
    setIsProcessing(true);
    setParseError(null);

    try {
      const result = parseTransactionsFromCsv(text);
      if (!result.success || result.rows.length === 0) {
        setParseError(result.error || 'No valid transaction rows found in file.');
        setIsProcessing(false);
        return;
      }

      setParsedRows(result.rows);
      setFileName(name);
      setStep('preview');
    } catch (err: any) {
      setParseError(err?.message || 'Error parsing CSV structure.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUseSampleStatement = () => {
    const sampleCsv = `Date,Description,Amount,Type,Category
2026-09-12,AWS Cloud Infrastructure,24500,Debit,Software & Cloud
2026-09-10,Client Project Milestone Retainer,150000,Credit,Client Retainer / Revenue
2026-09-08,Adobe Creative Cloud Renewal,2499,Debit,Software & Cloud
2026-09-05,WeWork Coworking Desk Space,18000,Debit,Rent & Facilities
2026-09-02,Google Workspace Subscription,1350,Debit,Software & Cloud`;

    setRawText(sampleCsv);
    processCsvText(sampleCsv, 'Sample_Bank_Statement.csv');
  };

  const handleUpdateRow = (id: string, field: keyof ParsedTransactionRow, value: any) => {
    setParsedRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleDeleteRow = (id: string) => {
    setParsedRows((prev) => prev.filter((row) => row.id !== id));
  };

  const handleFinalConfirm = () => {
    if (parsedRows.length === 0) return;

    const newTransactions: Transaction[] = parsedRows.map((row) => ({
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      amount: row.amount,
      type: row.type,
      vendor: row.vendor || 'Vendor',
      description: row.description,
      date: row.date,
      suggestedCategory: row.category,
      userCategory: row.category,
      confidence: row.confidence,
      status: row.status,
      taxDeductible: row.type === 'debit',
      gstEligible: row.type === 'debit' && row.category.includes('Software'),
      whatHappensNext: 'Auto-recorded into General Ledger with updated tax liability computation.',
    }));

    onConfirmImport(newTransactions);
    onClose();
    // Reset state
    setStep('upload');
    setParsedRows([]);
    setFileName('');
  };

  const totalCredits = parsedRows
    .filter((r) => r.type === 'credit')
    .reduce((sum, r) => sum + r.amount, 0);

  const totalDebits = parsedRows
    .filter((r) => r.type === 'debit')
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {step === 'upload' ? 'Step 1: Upload Source' : 'Step 2: Preview & Validate'}
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {step === 'preview' ? `${parsedRows.length} Transactions Extracted` : 'Bank Statement / CSV'}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-1">
              {step === 'upload' ? 'Upload Business Transactions' : 'Review Extracted Transactions Before Import'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 'upload' && (
            <div className="space-y-6">
              {parseError && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-800 text-xs">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Upload Error:</strong>
                    <span>{parseError}</span>
                  </div>
                </div>
              )}

              {/* Drag & Drop File Selector */}
              <label className="border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/70 hover:bg-emerald-50/30 rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 block">
                <input
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Click to browse or drop your Bank Statement / CSV file here
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Supports HDFC, ICICI, SBI, Axis CSV statements or any spreadsheet with Date, Description, Amount.
                  </p>
                </div>
                <span className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold shadow-2xs mt-2">
                  Choose File
                </span>
              </label>

              {/* Quick sample option */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  <strong className="text-slate-900 block">Want to test with a clean sample file?</strong>
                  Try our pre-formatted test statement with real software and revenue entries.
                </div>
                <button
                  type="button"
                  onClick={handleUseSampleStatement}
                  className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-lg text-xs font-bold shrink-0 cursor-pointer shadow-2xs"
                >
                  Load Sample CSV Statement
                </button>
              </div>

              {/* Direct Paste Alternative */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Or Paste CSV Data Directly:
                </label>
                <textarea
                  rows={4}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Date, Description, Amount, Type&#10;2026-09-12, AWS Cloud, 24500, Debit"
                  className="w-full p-3 font-mono text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    disabled={!rawText.trim() || isProcessing}
                    onClick={() => processCsvText(rawText, 'pasted_data.csv')}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold rounded-xl cursor-pointer shadow-2xs"
                  >
                    Parse Pasted Data →
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 'preview' && (
            <div className="space-y-4">
              {/* Summary Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Extracted Transactions</span>
                  <span className="font-extrabold text-slate-900 text-sm">{parsedRows.length} Rows</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Total Inflow (Credit)</span>
                  <span className="font-extrabold text-emerald-700 text-sm">₹{totalCredits.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Total Outflow (Debit)</span>
                  <span className="font-extrabold text-rose-700 text-sm">₹{totalDebits.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                You can review or adjust any category and transaction type below before confirming. Nothing is saved to your business ledger until you click "Confirm &amp; Import".
              </p>

              {/* Transactions Table */}
              <div className="border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Description &amp; Party</th>
                      <th className="p-2.5">Type</th>
                      <th className="p-2.5">Amount (₹)</th>
                      <th className="p-2.5">Assigned Category</th>
                      <th className="p-2.5">Confidence</th>
                      <th className="p-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {parsedRows.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="p-2.5 whitespace-nowrap font-mono text-slate-600">
                          <input
                            type="text"
                            value={row.date}
                            onChange={(e) => handleUpdateRow(row.id, 'date', e.target.value)}
                            className="bg-transparent border-b border-transparent hover:border-slate-300 focus:border-emerald-500 text-xs w-24 py-0.5 focus:outline-none"
                          />
                        </td>
                        <td className="p-2.5">
                          <input
                            type="text"
                            value={row.description}
                            onChange={(e) => handleUpdateRow(row.id, 'description', e.target.value)}
                            className="bg-transparent border-b border-transparent hover:border-slate-300 focus:border-emerald-500 text-xs w-full py-0.5 font-semibold text-slate-900 focus:outline-none"
                          />
                        </td>
                        <td className="p-2.5 whitespace-nowrap">
                          <select
                            value={row.type}
                            onChange={(e) => handleUpdateRow(row.id, 'type', e.target.value)}
                            className={`text-[11px] font-bold px-2 py-1 rounded-lg border focus:outline-none cursor-pointer ${
                              row.type === 'credit'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                            }`}
                          >
                            <option value="debit">Debit (Expense)</option>
                            <option value="credit">Credit (Income)</option>
                          </select>
                        </td>
                        <td className="p-2.5 whitespace-nowrap font-bold font-mono text-slate-900">
                          <input
                            type="number"
                            value={row.amount}
                            onChange={(e) => handleUpdateRow(row.id, 'amount', parseFloat(e.target.value) || 0)}
                            className="bg-transparent border-b border-transparent hover:border-slate-300 focus:border-emerald-500 text-xs w-20 py-0.5 focus:outline-none font-bold text-slate-900"
                          />
                        </td>
                        <td className="p-2.5">
                          <select
                            value={row.category}
                            onChange={(e) => handleUpdateRow(row.id, 'category', e.target.value)}
                            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                          >
                            {CATEGORY_OPTIONS.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-2.5 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              row.confidence >= 0.85
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {Math.round(row.confidence * 100)}%
                          </span>
                        </td>
                        <td className="p-2.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleDeleteRow(row.id)}
                            className="p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                            title="Remove transaction"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between shrink-0">
          {step === 'preview' ? (
            <>
              <button
                type="button"
                onClick={() => setStep('upload')}
                className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Upload Another File</span>
              </button>
              <button
                type="button"
                onClick={handleFinalConfirm}
                disabled={parsedRows.length === 0}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Confirm &amp; Import {parsedRows.length} Transactions</span>
              </button>
            </>
          ) : (
            <>
              <div className="text-xs text-slate-500">Encrypted in-memory client-side parser</div>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
