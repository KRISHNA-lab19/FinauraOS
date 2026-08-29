import React, { useState } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Clock,
  UserCheck,
  X,
  FileCheck,
} from 'lucide-react';
import { UploadedDoc, NavTab } from '../../types';
import { ExplainWhyCard } from '../ExplainWhyCard';
import { NextBestAction } from '../NextBestAction';

interface DocumentsViewProps {
  documents: UploadedDoc[];
  onUploadDoc: (doc: UploadedDoc) => void;
  onNavigate: (tab: NavTab) => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({
  documents,
  onUploadDoc,
  onNavigate,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showErrorState, setShowErrorState] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'verified' | 'pending'>('all');

  const handleSimulateUpload = (filename: string) => {
    setIsUploading(true);
    setShowErrorState(false);
    setTimeout(() => {
      setIsUploading(false);
      const newDoc: UploadedDoc = {
        id: `doc-${Date.now()}`,
        name: filename || 'Bank_Statement_Aug2026.pdf',
        category: 'Bank Statement',
        period: 'August 1 - August 31, 2026',
        size: '1.4 MB',
        uploadedAt: 'Just now',
        status: 'verified',
        extractedItemsCount: 42,
      };
      onUploadDoc(newDoc);
    }, 1200);
  };

  const handleSimulateError = () => {
    setIsUploading(true);
    setShowErrorState(false);
    setTimeout(() => {
      setIsUploading(false);
      setShowErrorState(true);
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider font-geist">
          SECURE VAULT &amp; AI PARSER
        </span>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 font-geist tracking-tight mt-0.5">
          DOCUMENTS &amp; STATEMENTS
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Upload PDF bank statements, vendor bills, and GST returns for encrypted OCR extraction.
        </p>
      </div>

      {/* 17. CONTEXTUAL DOCUMENT GUIDANCE CARD */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 md:p-6 space-y-4 relative overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5">
            <FileText className="w-5 h-5 text-slate-100" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider font-geist">
              CURRENT DOCUMENT REQUEST
            </span>
            <h2 className="text-lg md:text-xl font-bold text-slate-900 font-geist mt-0.5">
              WE NEED YOUR CURRENT QUARTER BANK STATEMENT
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-900 block mb-1">Why do you need this?</span>
            <p className="text-slate-600 leading-relaxed">
              To auto-categorize your revenue and expenses and unlock ₹18,400 GST input credits.
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-900 block mb-1">What period?</span>
            <p className="text-slate-600 leading-relaxed">
              <strong>July 1, 2026 to August 31, 2026</strong> (Current Q2 FY24-25).
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-900 block mb-1">What happens next?</span>
            <p className="text-slate-700 font-medium leading-relaxed">
              Finaura extracts and parses all debits/credits in under 2 minutes with 99.4% precision.
            </p>
          </div>
        </div>
      </div>

      {/* 25. ERROR RECOVERY BANNER (IF TRIGGERED) */}
      {showErrorState && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 md:p-6 space-y-4 animate-in fade-in">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-red-900 font-geist">
                WE COULDN’T READ THIS DOCUMENT
              </h3>
              <p className="text-xs text-red-700 mt-1">
                The file could not be parsed automatically. Here are the likely reasons:
              </p>
              <ul className="list-disc list-inside text-xs text-slate-700 mt-1.5 space-y-0.5">
                <li><strong>Password Protection:</strong> The PDF might have a bank password.</li>
                <li><strong>File Format:</strong> Only PDF, CSV, PNG, and JPG are supported.</li>
                <li><strong>Image Clarity:</strong> Resolution is too low for OCR table extraction.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => handleSimulateUpload('HDFC_Statement_Fixed.pdf')}
              className="bg-red-600 text-white hover:bg-red-700 text-xs font-semibold py-2.5 px-5 rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>TRY AGAIN (CLEAN FILE)</span>
            </button>

            <button
              onClick={() => onNavigate('ca_services')}
              className="bg-white border border-slate-300 text-slate-900 hover:bg-slate-50 text-xs font-semibold py-2.5 px-5 rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <UserCheck className="w-3.5 h-3.5 text-slate-700" />
              <span>ASK MY CA TO MANUALLY PARSE</span>
            </button>

            <button
              onClick={() => setShowErrorState(false)}
              className="text-xs text-slate-500 hover:text-slate-900 px-2"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* DRAG & DROP UPLOAD BOX */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleSimulateUpload('Bank_Statement_Q2.pdf');
        }}
        className={`bg-white rounded-2xl border-2 border-dashed p-8 md:p-10 text-center transition-all ${
          isDragging ? 'border-slate-900 bg-slate-50' : 'border-slate-300 hover:border-slate-400'
        }`}
      >
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto">
            {isUploading ? (
              <RefreshCw className="w-7 h-7 text-slate-900 animate-spin" />
            ) : (
              <UploadCloud className="w-7 h-7 text-slate-900" />
            )}
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900 font-geist">
              {isUploading ? 'Extracting transactions...' : 'Drag & drop your files here'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Supports PDF, Excel, CSV or scanned images up to 25MB each.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => handleSimulateUpload('ICICI_Current_Account_Aug2026.pdf')}
              disabled={isUploading}
              className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold py-2.5 px-6 rounded-xl flex items-center gap-2 shadow-sm transition-all disabled:opacity-50"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Browse Computer</span>
            </button>

            <button
              onClick={handleSimulateError}
              disabled={isUploading}
              className="text-xs text-red-600 hover:underline px-3 py-2 font-medium"
            >
              (Test Error Handling)
            </button>
          </div>
        </div>
      </div>

      {/* DOCUMENT VAULT LIST */}
      <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-geist">Uploaded Document Vault</h3>
            <p className="text-xs text-slate-500 mt-0.5">{documents.length} verified statutory files</p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'all' ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Files
            </button>
            <button
              onClick={() => setActiveTab('verified')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'verified' ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Verified
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {documents
            .filter((d) => (activeTab === 'all' ? true : d.status === activeTab))
            .map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 border border-slate-200">
                    <FileCheck className="w-5 h-5 text-slate-800" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">{doc.name}</h4>
                      <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-800 font-bold px-2 py-0.5 rounded-full uppercase">
                        {doc.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Period: {doc.period} • {doc.size} • {doc.uploadedAt}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col sm:items-end justify-between items-center gap-2 text-xs">
                  <span className="text-slate-800 font-semibold">
                    {doc.extractedItemsCount} entries parsed
                  </span>
                  <button
                    onClick={() => onNavigate('accounting')}
                    className="text-slate-900 hover:underline font-semibold flex items-center gap-1"
                  >
                    <span>View in Books</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
