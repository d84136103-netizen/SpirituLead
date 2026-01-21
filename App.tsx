
import React, { useState } from 'react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import FICAForm from './components/FICAForm';
import HOPEForm from './components/HOPEForm';
import Library from './components/Library';
import Simulation from './components/Simulation';
import ChaplainReferral from './components/ChaplainReferral';
import { 
  LayoutDashboard, 
  FileText, 
  Heart, 
  LibraryBig, 
  Users, 
  Cross 
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DASHBOARD: return <Dashboard />;
      case AppTab.FICA: return <FICAForm />;
      case AppTab.HOPE: return <HOPEForm />;
      case AppTab.LIBRARY: return <Library />;
      case AppTab.SIMULATION: return <Simulation />;
      case AppTab.CHAPLAIN: return <ChaplainReferral />;
      default: return <Dashboard />;
    }
  };

  const navItems = [
    { id: AppTab.DASHBOARD, label: '儀表板', icon: <LayoutDashboard size={20} /> },
    { id: AppTab.FICA, label: 'FICA 工具', icon: <FileText size={20} /> },
    { id: AppTab.HOPE, label: 'HOPE 工具', icon: <Heart size={20} /> },
    { id: AppTab.LIBRARY, label: '實證資料庫', icon: <LibraryBig size={20} /> },
    { id: AppTab.SIMULATION, label: '個案模擬', icon: <Users size={20} /> },
    { id: AppTab.CHAPLAIN, label: '院牧轉介', icon: <Cross size={20} /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-indigo-400">Spiritu</span>Lead
          </h1>
          <p className="text-xs text-indigo-300 mt-1 uppercase tracking-widest font-semibold">
            Medical Spiritual Guide
          </p>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id 
                  ? 'bg-indigo-700 text-white shadow-lg' 
                  : 'text-indigo-200 hover:bg-indigo-800'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 bg-indigo-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">MS</div>
            <div>
              <p className="text-sm font-semibold">醫學生 (Student)</p>
              <p className="text-xs text-indigo-400">實習中</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        {/* Mobile Nav Overlay */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-2 z-50">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center p-2 rounded-lg ${
                activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'
              }`}
            >
              {item.icon}
              <span className="text-[10px] mt-1">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="max-w-6xl mx-auto p-4 md:p-8 pb-20 md:pb-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
