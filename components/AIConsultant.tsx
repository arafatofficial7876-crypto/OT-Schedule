
import React, { useState } from 'react';
import { Operation } from '../types';
import { getScheduleOptimization } from '../services/geminiService';

interface AIConsultantProps {
  operations: Operation[];
}

export const AIConsultant: React.FC<AIConsultantProps> = ({ operations }) => {
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateOptimizationReport = async () => {
    setLoading(true);
    const result = await getScheduleOptimization(operations);
    setReport(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl lg:rounded-3xl p-6 lg:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl lg:text-3xl font-black tracking-tighter mb-2">ENT Intelligence</h2>
          <p className="text-indigo-100 text-xs lg:text-lg mb-8 opacity-80 leading-relaxed max-w-xl">
            Optimize theater schedules and predict bottlenecks powered by Gemini 3.
          </p>
          <button
            onClick={generateOptimizationReport}
            disabled={loading}
            className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-700 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-indigo-700 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            )}
            Run Optimization
          </button>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      {report && (
        <div className="bg-white rounded-2xl lg:rounded-3xl border border-slate-100 shadow-sm p-6 lg:p-10 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-sm lg:text-xl font-black text-slate-800 uppercase tracking-widest">Efficiency Report</h3>
          </div>
          <div className="prose prose-sm lg:prose-base max-w-none text-slate-600 font-medium leading-relaxed">
            {report.split('\n').map((line, i) => (
              <p key={i} className="mb-3">{line}</p>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Auto-generated Log</span>
            <button className="text-indigo-600 font-black text-[10px] uppercase tracking-widest">Save PDF</button>
          </div>
        </div>
      )}

      {!report && !loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {[
            { title: 'Optimization', desc: 'Predict gaps and fill theater time.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
            { title: 'Summaries', desc: 'Quick briefing for surgery morning.', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
            { title: 'Risks', desc: 'Alerts for high-risk co-morbidities.', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
          ].map((feature, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4 text-indigo-600 shadow-sm">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} /></svg>
              </div>
              <h4 className="font-black text-slate-800 mb-1 text-sm uppercase tracking-widest">{feature.title}</h4>
              <p className="text-xs text-slate-400 font-bold">{feature.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
