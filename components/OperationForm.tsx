
import React, { useState } from 'react';
import { Operation } from '../types';

interface OperationFormProps {
  onSubmit: (op: Operation) => void;
  operations: Operation[];
}

export const OperationForm: React.FC<OperationFormProps> = ({ onSubmit, operations }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    mobileNumber: '',
    surgeonName: 'Dr. Hasan Ali',
    procedure: '',
    startTime: '',
    priority: 'Routine' as Operation['priority'],
    notes: '',
    otAmount: 0
  });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const start = new Date(formData.startTime).toISOString();
    const conflict = operations.find(op => op.startTime === start);

    if (conflict) {
      setError(`Notice: ${new Date(start).toLocaleTimeString()} is already booked.`);
      return;
    }

    const finalOp: Operation = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: 'temp-' + Date.now(),
      patientName: formData.patientName,
      mobileNumber: formData.mobileNumber,
      surgeonName: formData.surgeonName,
      procedure: formData.procedure,
      startTime: start,
      status: 'Scheduled',
      priority: formData.priority,
      notes: formData.notes,
      otAmount: Number(formData.otAmount),
    };

    onSubmit(finalOp);
  };

  return (
    <div className="max-w-4xl mx-auto py-2">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden animate-in zoom-in duration-300">
        <div className="bg-slate-900 p-8 lg:p-12 text-white relative">
          <div className="relative z-10">
            <h2 className="text-2xl lg:text-4xl font-black tracking-tighter">Schedule Entry</h2>
            <p className="opacity-50 font-bold mt-1 uppercase tracking-widest text-[9px] lg:text-xs">Dr. Hasan Ali - ENT Suite</p>
          </div>
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-60 h-60 bg-indigo-600/30 rounded-full blur-3xl"></div>
        </div>

        {error && (
          <div className="mx-6 mt-6 lg:mx-12 lg:mt-12 p-4 lg:p-6 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-700 text-[10px] lg:text-sm font-black uppercase">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 lg:p-12 space-y-8 lg:space-y-12">
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Patient Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
                <input
                  required
                  type="text"
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                  placeholder="Patient Full Name"
                  value={formData.patientName}
                  onChange={e => setFormData({...formData, patientName: e.target.value})}
                />
                <input
                  required
                  type="tel"
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                  placeholder="Mobile Number"
                  value={formData.mobileNumber}
                  onChange={e => setFormData({...formData, mobileNumber: e.target.value})}
                />
            </div>
          </div>

          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Logistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
                <input
                  required
                  type="datetime-local"
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                  value={formData.startTime}
                  onChange={e => setFormData({...formData, startTime: e.target.value})}
                />
                <input
                  required
                  type="number"
                  className="w-full px-5 py-4 bg-emerald-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-black text-emerald-700"
                  placeholder="Billing Amount (৳)"
                  value={formData.otAmount || ''}
                  onChange={e => setFormData({...formData, otAmount: Number(e.target.value)})}
                />
                <div className="md:col-span-2">
                    <select
                      className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800 transition-all"
                      value={formData.procedure}
                      onChange={e => setFormData({...formData, procedure: e.target.value})}
                      required
                    >
                      <option value="">Select Procedure...</option>
                      <option value="Tonsillectomy">Tonsillectomy</option>
                      <option value="Adenoidectomy">Adenoidectomy</option>
                      <option value="Septoplasty">Septoplasty</option>
                      <option value="Myringotomy">Myringotomy</option>
                      <option value="FESS">FESS (Sinus)</option>
                      <option value="Thyroidectomy">Thyroidectomy</option>
                      <option value="Rhinoplasty">Rhinoplasty</option>
                    </select>
                </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Case Priority</h3>
            <div className="flex gap-2">
              {['Routine', 'Urgent', 'Emergency'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFormData({...formData, priority: p as any})}
                  className={`flex-1 py-4 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 transition-all ${
                    formData.priority === p ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white border-slate-50 text-slate-400'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex pt-4">
            <button
              type="submit"
              className="w-full py-5 bg-indigo-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
            >
              Confirm Schedule
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
