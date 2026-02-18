
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ScheduleList } from './components/ScheduleList';
import { OperationForm } from './components/OperationForm';
import { AIConsultant } from './components/AIConsultant';
import { MobileNav } from './components/MobileNav';
import { Operation } from './types';

const INITIAL_DATA: Operation[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'John Doe',
    mobileNumber: '01712345678',
    surgeonName: 'Dr. Hasan Ali',
    procedure: 'Tonsillectomy',
    startTime: new Date().toISOString(),
    status: 'Scheduled',
    priority: 'Routine',
    notes: 'History of asthma.',
    otAmount: 15000
  },
  {
    id: '2',
    patientId: 'p2',
    patientName: 'Jane Roe',
    mobileNumber: '01887654321',
    surgeonName: 'Dr. Hasan Ali',
    procedure: 'Septoplasty',
    startTime: new Date(Date.now() + 3600000).toISOString(),
    status: 'In Progress',
    priority: 'Urgent',
    notes: 'Severe nasal obstruction.',
    otAmount: 25000
  },
  {
    id: '3',
    patientId: 'p3',
    patientName: 'Robert Smith',
    mobileNumber: '01998877665',
    surgeonName: 'Dr. Hasan Ali',
    procedure: 'FESS',
    startTime: new Date(Date.now() + 7200000).toISOString(),
    status: 'Scheduled',
    priority: 'Routine',
    notes: 'Bilateral chronic sinusitis.',
    otAmount: 35000
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'add' | 'ai'>('dashboard');
  const [operations, setOperations] = useState<Operation[]>(INITIAL_DATA);

  const sortedOperations = useMemo(() => {
    return [...operations].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }, [operations]);

  const addOperation = (op: Operation) => {
    setOperations(prev => [...prev, op]);
    setActiveTab('schedule');
  };

  const updateStatus = (id: string, status: Operation['status']) => {
    setOperations(prev => prev.map(op => op.id === id ? { ...op, status } : op));
  };

  const deleteOperation = (id: string) => {
    setOperations(prev => prev.filter(op => op.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 pb-24 lg:pb-10 p-4 md:p-8 lg:p-10 overflow-auto">
        <header className="mb-6 lg:mb-8 flex flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl lg:hidden flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-100">
              HA
            </div>
            <div>
              <h1 className="text-xl lg:text-3xl font-black text-slate-900 tracking-tighter">Dr. Hasan Ali</h1>
              <p className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Surgical Operations</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live</p>
              <p className="text-lg font-black text-indigo-600 leading-none">{operations.filter(o => o.status === 'In Progress').length}</p>
            </div>
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-slate-900 flex items-center justify-center text-white font-bold shadow-lg">
              <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard operations={sortedOperations} />}
          {activeTab === 'schedule' && (
            <ScheduleList 
              operations={sortedOperations} 
              updateStatus={updateStatus} 
              deleteOperation={deleteOperation} 
            />
          )}
          {activeTab === 'add' && <OperationForm onSubmit={addOperation} operations={operations} />}
          {activeTab === 'ai' && <AIConsultant operations={sortedOperations} />}
        </div>
      </main>

      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
