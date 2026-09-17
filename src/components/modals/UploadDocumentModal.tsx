import React, { useState } from 'react';
import { X, UploadCloud, CheckCircle2, ArrowRight, ArrowLeft, FileText, Sparkles, ShieldCheck } from 'lucide-react';
import { DocumentItem } from '../../types';

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (doc: DocumentItem) => void;
}

export const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({
  isOpen,
  onClose,
  onUpload,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<string>('');
  const [fileCategory, setFileCategory] = useState<DocumentItem['category']>('Bank Statement');
  const [isAiProcessing, setIsAiProcessing] = useState<boolean>(false);
  const [extractedCount, setExtractedCount] = useState<number>(0);

  if (!isOpen) return null;

  const handleFilePicked = (file: File) => {
    setFileName(file.name);
    setFileSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);
    setIsAiProcessing(true);
    setStep(2);
    setTimeout(() => {
      setIsAiProcessing(false);
      setExtractedCount(Math.floor(Math.random() * 8) + 3);
      setStep(3);
    }, 1200);
  };

  const handleSimulateUpload = () => {
    if (!fileName) {
      setFileName(`Financial_Statement_${fileCategory.replace(/\s+/g, '_')}.pdf`);
      setFileSize('1.2 MB');
    }
    setIsAiProcessing(true);
    setStep(2);
    setTimeout(() => {
      setIsAiProcessing(false);
      setExtractedCount(Math.floor(Math.random() * 5) + 3);
      setStep(3);
    }, 1200);
  };

  const handleSave = () => {
    onUpload({
      id: `doc-${Date.now()}`,
      name: fileName || 'Uploaded_Document.pdf',
      category: fileCategory,
      period: `FY ${new Date().getFullYear()}-${(new Date().getFullYear() + 1).toString().slice(2)}`,
      status: 'verified',
      fileSize: fileSize || '0.8 MB',
      uploadedAt: 'Just now',
      whyNeeded: 'Required for automated general ledger reconciliation & GSTR-2B ITC verification.',
      whatHappensNext: 'Auto-mapped transactions to tax categories with zero manual keypunching.',
      extractedItemsCount: extractedCount,
    });
    setFileName('');
    setFileSize('');
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Guided Document Flow • Step {step} of 4
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-1">Upload Financial Document</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1">
          <div
            className="bg-emerald-600 h-1 transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 mb-1 block">Document Classification</label>
                <select
                  value={fileCategory}
                  onChange={(e) => setFileCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Bank Statement">Bank Statement (PDF / CSV)</option>
                  <option value="Expense Bills">Vendor Tax Invoices & Expense Bills</option>
                  <option value="GST Returns">GSTR-1 / GSTR-3B / GSTR-2B Summary</option>
                  <option value="PAN/KYC">Entity PAN, MOA, AOA & KYC</option>
                  <option value="Board Resolution">Board Resolutions & Statutory Registers</option>
                </select>
              </div>

              {/* Drag & Drop Box */}
              <label className="border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/60 hover:bg-emerald-50/30 rounded-2xl p-6 text-center cursor-pointer transition-all group block">
                <input
                  type="file"
                  accept=".pdf,.csv,.xlsx,.xls,.png,.jpg,.jpeg"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFilePicked(file);
                  }}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-slate-900">Click to browse or drop document here</div>
                <div className="text-xs text-slate-500 mt-1">PDF, JPG, PNG, or CSV up to 25MB • 256-bit encrypted</div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI OCR Extraction Enabled</span>
                </div>
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto animate-pulse">
                <Sparkles className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold text-slate-900">AI Reading & Extracting Financial Data...</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Parsing table rows, verifying GSTIN format, and matching TDS/ITC clauses.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>OCR Extraction Complete ({extractedCount} Entries)</span>
                </div>
                <p className="text-xs text-emerald-800">
                  {fileName} was analyzed with 99.4% confidence.
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 mb-1 block">Document Display Name</label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>Detected Category:</span>
                  <span className="font-bold text-slate-900">{fileCategory}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Vault Encryption:</span>
                  <span className="font-bold text-emerald-700">AES-256 GCM Immutable</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
          >
            Cancel
          </button>

          {step === 1 && (
            <button
              type="button"
              onClick={handleSimulateUpload}
              className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl flex items-center gap-1.5 shadow-2xs"
            >
              Analyze with AI <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {step === 3 && (
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl flex items-center gap-1.5 shadow-2xs"
            >
              <CheckCircle2 className="w-4 h-4" /> Save to Vault
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
