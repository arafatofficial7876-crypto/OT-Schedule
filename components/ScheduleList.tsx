
import React, { useState } from 'react';
import { Operation, SurgeryStatus } from '../types';
import { getSurgeryInsights } from '../services/geminiService';

interface ScheduleListProps {
  operations: Operation[];
  updateStatus: (id: string, status: SurgeryStatus) => void;
  deleteOperation: (id: string) => void;
}

export const ScheduleList: React.FC<ScheduleListProps> = ({ operations, updateStatus, deleteOperation }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInsights, setSelectedInsights] = useState<{ [id: string]: string }>({});
  const [loadingInsights, setLoadingInsights] = useState<{ [id: string]: boolean }>({});

  const filtered = operations.filter(op => 
    op.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    op.procedure.toLowerCase().includes(searchTerm.toLowerCase()) ||
    op.mobileNumber.includes(searchTerm)
  );

  const handleGetInsights = async (op: Operation) => {
    if (selectedInsights[op.id]) {
      const newInsights = { ...selectedInsights };
      delete newInsights[op.id];
      setSelectedInsights(newInsights);
      return;
    }

    setLoadingInsights(prev => ({ ...prev, [op.id]: true }));
    const result = await getSurgeryInsights(op);
    setSelectedInsights(prev => ({ ...prev, [op.id]: result }));
    setLoadingInsights(prev => ({ ...prev, [op.id]: false }));
  };

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="bg-white/90 glass px-4 lg:px-8 py-4 lg:py-6 rounded-2xl lg:rounded-[2rem] border border-white shadow-sm flex flex-col sm:flex-row items-center gap-3 lg:gap-6 sticky top-0 z-20">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-6 py-3.5 lg:py-4 bg-slate-100/50 border-none rounded-xl lg:rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-sm font-bold text-slate-800"
          />
          <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:gap-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No matching logs found.</p>
          </div>
        ) : (
          filtered.map((op) => (
            <div key={op.id} className="bg-white rounded-[1.5rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden transition-all duration-300">
              <div className="flex flex-col md:flex-row">
                {/* Mobile: Top Bar Time, Desktop: Sidebar Time */}
                <div className="md:w-32 lg:w-40 bg-slate-50 p-4 lg:p-8 flex flex-row md:flex-col items-center justify-between md:justify-center border-b md:border-b-0 md:border-r border-slate-100">
                  <span className="text-lg lg:text-2xl font-black text-slate-900 tracking-tighter">{new Date(op.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(op.startTime).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}</span>
                </div>
                
                <div className="flex-1 p-5 lg:p-8 flex flex-col lg:flex-row justify-between gap-6 lg:gap-10">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-[8px] lg:text-[9px] font-black uppercase tracking-widest ${
                        op.priority === 'Emergency' ? 'bg-red-50 text-red-600' :
                        op.priority === 'Urgent' ? 'bg-amber-50 text-amber-600' :
                        'bg-indigo-50 text-indigo-600'
                      }`}>
                        {op.priority}
                      </span>
                    </div>
                    <h4 className="text-lg lg:text-2xl font-black text-slate-900 mb-4 tracking-tight truncate">{op.procedure}</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl">
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0">Patient:</p>
                             <p className="text-sm font-extrabold text-slate-800 truncate">{op.patientName}</p>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl">
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0">Mob:</p>
                             <p className="text-sm font-extrabold text-indigo-600 truncate">{op.mobileNumber}</p>
                        </div>
                    </div>

                    {selectedInsights[op.id] && (
                      <div className="mt-6 p-5 bg-indigo-900 rounded-2xl text-[11px] text-indigo-100 leading-relaxed animate-in slide-in-from-top-2 duration-300">
                        <p className="font-black text-white mb-2 uppercase tracking-widest text-[9px]">AI Insights</p>
                        {selectedInsights[op.id]}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-row lg:flex-col justify-between items-end lg:items-end gap-4 min-w-[140px] border-t lg:border-t-0 pt-4 lg:pt-0">
                    <div className="text-left lg:text-right">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total Bill</p>
                        <p className="text-xl lg:text-3xl font-black text-slate-900 tracking-tighter">৳{op.otAmount.toLocaleString()}</p>
                    </div>

                    <div className="flex flex-col gap-2 w-full max-w-[120px] lg:max-w-none">
                        <select
                          value={op.status}
                          onChange={(e) => updateStatus(op.id, e.target.value as SurgeryStatus)}
                          className="w-full px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border border-slate-100 outline-none"
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="In Progress">Live</option>
                          <option value="Completed">Completed</option>
                          <option value="Delayed">Delayed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <div className="flex gap-2">
                           <button onClick={() => handleGetInsights(op)} className="flex-1 p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all">
                              <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                           </button>
                           <button onClick={() => deleteOperation(op.id)} className="flex-1 p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                              <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                           </button>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
