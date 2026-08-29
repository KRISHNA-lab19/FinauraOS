import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  UserCheck,
  ArrowRight,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { NavTab } from '../types';

interface AskFinauraDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  onNavigate: (tab: NavTab) => void;
}

export const AskFinauraDrawer: React.FC<AskFinauraDrawerProps> = ({
  isOpen,
  onClose,
  initialPrompt,
  onNavigate,
}) => {
  const [messages, setMessages] = useState<
    Array<{ role: 'user' | 'assistant'; text: string; actionSuggestion?: string }>
  >([
    {
      role: 'assistant',
      text: "Hello Krishna! I'm your Finaura Financial Copilot. Ask me anything about your cash flow, taxes, GST rules, or expense anomalies in plain English.",
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleUserQuery(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  const handleUserQuery = (query: string) => {
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let responseText = '';
      let actionSuggestion = '';

      const lower = query.toLowerCase();
      if (lower.includes('expense') || lower.includes('software') || lower.includes('increase')) {
        responseText =
          "Your software spend grew 24% to ₹57,000 this month because CloudHost Solutions billed an annual hosting fee of ₹48,000 instead of the regular ₹14k monthly rate. While this saves ~₹20k annually, make sure to claim the ₹7,322 GST Input Tax Credit.";
        actionSuggestion = 'Review in Accounting';
      } else if (lower.includes('gst') || lower.includes('liability') || lower.includes('itc')) {
        responseText =
          "Your estimated GSTR-3B tax offset is currently ₹22,320. However, 3 purchase transactions totaling ₹1.24L need category confirmation so that your full Input Tax Credit can be claimed without government scrutiny.";
        actionSuggestion = 'Review 3 Uncategorized Items';
      } else if (lower.includes('advance tax') || lower.includes('tax')) {
        responseText =
          "Under Section 208, since your projected annual tax exceeds ₹10,000, your 2nd installment (45% cumulative) is due by September 15. Your estimated buffer is ₹4.84L based on ₹8.64L/mo revenue.";
        actionSuggestion = 'Open Tax Calculator';
      } else {
        responseText =
          "I've analyzed your financial workspace. All records are currently aligned with MCA and GST statutory guidelines. Would you like me to walk through your upcoming compliance checklist or connect you with CA Rajesh Sharma?";
        actionSuggestion = 'Ask CA Rajesh';
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: responseText, actionSuggestion },
      ]);
      setIsTyping(false);
    }, 700);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200">
          {/* Header */}
          <div className="p-4 md:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 text-emerald-400 border border-slate-700 flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-geist">Ask Finaura</h3>
                <span className="text-[11px] text-slate-400">Plain-English Financial Intelligence</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompt Starters */}
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto text-[11px]">
            <button
              onClick={() => handleUserQuery('Why did software expenses increase?')}
              className="px-2.5 py-1 bg-white border border-slate-200 rounded-full hover:border-slate-400 whitespace-nowrap text-slate-600 transition-colors"
            >
              🔍 Why did expenses increase?
            </button>
            <button
              onClick={() => handleUserQuery('Explain my GST liability in plain English')}
              className="px-2.5 py-1 bg-white border border-slate-200 rounded-full hover:border-slate-400 whitespace-nowrap text-slate-600 transition-colors"
            >
              🧾 Explain my GST
            </button>
            <button
              onClick={() => handleUserQuery('How much advance tax is due Sept 15?')}
              className="px-2.5 py-1 bg-white border border-slate-200 rounded-full hover:border-slate-400 whitespace-nowrap text-slate-600 transition-colors"
            >
              💰 Advance Tax Buffer
            </button>
          </div>

          {/* Message Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[90%] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-white rounded-br-none'
                      : 'bg-slate-50 text-slate-800 rounded-bl-none border border-slate-200'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actionSuggestion && (
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => {
                        onClose();
                        if (msg.actionSuggestion?.includes('Accounting')) onNavigate('accounting');
                        else if (msg.actionSuggestion?.includes('Tax')) onNavigate('tax');
                        else if (msg.actionSuggestion?.includes('CA')) onNavigate('ca_services');
                      }}
                      className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-[11px] font-bold py-1 px-3 rounded-lg flex items-center gap-1 shadow-sm"
                    >
                      <span>{msg.actionSuggestion}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-slate-700" />
                <span>Finaura is analyzing your ledger...</span>
              </div>
            )}
          </div>

          {/* Bottom Input */}
          <div className="p-3.5 border-t border-slate-200 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUserQuery(inputQuery);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask about taxes, GST, runway, or invoices..."
                className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-slate-900"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="bg-slate-900 text-white hover:bg-slate-800 p-2.5 rounded-xl disabled:opacity-40 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
              <span>Powered by Finaura Statutory AI</span>
              <button
                onClick={() => {
                  onClose();
                  onNavigate('ca_services');
                }}
                className="text-slate-700 hover:text-slate-900 hover:underline font-semibold flex items-center gap-0.5"
              >
                <UserCheck className="w-3 h-3" />
                <span>Handover to CA</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
