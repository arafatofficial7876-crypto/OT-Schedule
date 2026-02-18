
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Operation } from '../types';

interface DashboardProps {
  operations: Operation[];
}

export const Dashboard: React.FC<DashboardProps> = ({ operations }) => {
  const totalRevenue = operations.reduce((sum, op) => sum + (op.otAmount || 0), 0);
  
  const stats = [
    { label: 'Scheduled', value: operations.length, trend: 'Total Logs', color: 'text-indigo-600' },
    { label: 'Revenue', value: `৳${totalRevenue.toLocaleString()}`, trend: 'Financials', color: 'text-emerald-600' },
    { label: 'Active', value: operations.filter(o => o.status === 'In Progress').length, trend: 'In Theater', color: 'text-amber-500' },
    { label: 'Pending', value: operations.filter(o => o.status === 'Scheduled').length, trend: 'Awaiting', color: 'text-slate-600' },
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#94a3b8'];

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-4 lg:p-7 rounded-2xl lg:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-500 group">
            <div className="flex justify-between items-start mb-2 lg:mb-4">
              <p className="text-[8px] lg:text-[10px] text-slate-400 font-black uppercase tracking-[0.1em] lg:tracking-[0.2em]">{stat.label}</p>
            </div>
            <p className={`text-lg lg:text-3xl font-extrabold ${stat.color} tracking-tight mb-0.5 lg:mb-1`}>{stat.value}</p>
            <p className="text-[8px] lg:text-xs font-bold text-slate-300">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl lg:rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-5 lg:px-8 lg:py-7 border-b border-slate-50 flex justify-between items-center bg-white sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-lg lg:text-xl font-extrabold text-slate-800">Timeline</h3>
            </div>
            <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full uppercase tracking-widest">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
          </div>
          
          <div className="p-4 lg:p-8 space-y-3 lg:space-y-4 max-h-[500px] overflow-y-auto">
            {operations.length === 0 ? (
              <div className="text-center py-20 text-slate-300 font-bold uppercase tracking-widest text-[10px]">No active cases.</div>
            ) : (
              operations.map(op => (
                <div key={op.id} className="group relative flex items-center gap-4 lg:gap-6 p-4 lg:p-6 rounded-2xl lg:rounded-3xl bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 transition-all duration-300">
                  <div className="w-16 lg:w-24 text-center border-r border-slate-200 pr-4 lg:pr-6 shrink-0">
                    <p className="text-sm lg:text-lg font-black text-slate-900 tracking-tighter">{new Date(op.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 lg:mb-1">
                      <span className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full shrink-0 ${
                        op.status === 'In Progress' ? 'bg-amber-400' : 
                        op.status === 'Completed' ? 'bg-emerald-400' : 'bg-indigo-400'
                      }`}></span>
                      <h4 className="text-sm lg:text-base font-extrabold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">{op.procedure}</h4>
                    </div>
                    <p className="text-[10px] lg:text-xs text-slate-400 font-bold truncate">
                      {op.patientName}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm lg:text-lg font-black text-slate-900 tracking-tighter">৳{op.otAmount.toLocaleString()}</p>
                    <span className={`inline-block px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest mt-0.5 ${
                      op.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                      op.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'
                    }`}>{op.status.split(' ')[0]}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 lg:p-8 rounded-3xl lg:rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center">
          <div className="w-full text-left mb-6 lg:mb-8">
             <h3 className="text-lg lg:text-xl font-extrabold text-slate-800">Workflow</h3>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Status Mix</p>
          </div>
          <div className="flex-1 w-full min-h-[300px] relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Done', value: operations.filter(o => o.status === 'Completed').length },
                    { name: 'Plan', value: operations.filter(o => o.status === 'Scheduled').length },
                    { name: 'Live', value: operations.filter(o => o.status === 'In Progress').length },
                  ]}
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={10}
                  dataKey="value"
                  stroke="none"
                >
                  {COLORS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-2xl font-black text-indigo-600 tracking-tighter">
                {operations.length}
              </p>
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">Cases</p>
            </div>
          </div>
          <div className="w-full grid grid-cols-2 gap-2 mt-4">
            {['Scheduled', 'Completed', 'In Progress'].map((label, idx) => (
              <div key={label} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
