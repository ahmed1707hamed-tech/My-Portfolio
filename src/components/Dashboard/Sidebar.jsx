import React, { memo } from 'react';
import { Briefcase, Code, User, LogOut, Home, Info, Award, Phone, BarChart3, Navigation, Link as LinkIcon } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const TABS = [
  { id: 'analytics', icon: <BarChart3 className="w-5 h-5 text-blue-400" /> },
  { id: 'navbar', icon: <Navigation className="w-5 h-5" /> },
  { id: 'home', icon: <Home className="w-5 h-5" /> },
  { id: 'about', icon: <Info className="w-5 h-5" /> },
  { id: 'skills', icon: <Code className="w-5 h-5" /> },
  { id: 'projects', icon: <Briefcase className="w-5 h-5" /> },
  { id: 'certifications', icon: <Award className="w-5 h-5" /> },
  { id: 'socials', icon: <LinkIcon className="w-5 h-5" /> },
  { id: 'contact', icon: <Phone className="w-5 h-5" /> },
  { id: 'profile', icon: <User className="w-5 h-5" /> }
];

const Sidebar = ({ activeTab, setActiveTab, handleLogout }) => {
  const { t } = useLanguage();

  return (
    <aside className="w-64 bg-[#131b2c] border-e border-[#1e293b] min-h-screen fixed start-0 top-0 flex flex-col z-20 overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-[#1e293b] bg-[#0a0f1c]/50">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <span className="text-[#14f195]">{t.admin.cms}</span>{t.admin.adminTitle}
        </h1>
        <p className="text-xs text-gray-400 mt-2">{t.admin.manageSubtitle}</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto w-full custom-scrollbar">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors focus:outline-none ${
                isActive 
                  ? 'bg-[#14f195]/10 text-[#14f195] border border-[#14f195]/20 shadow-inner shadow-[#14f195]/5' 
                  : 'text-gray-400 hover:bg-[#1e293b] hover:text-gray-100 border border-transparent'
              }`}
            >
              {tab.icon}
              {t.admin.tabs[tab.id]}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#1e293b] bg-[#0a0f1c]/50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl font-bold border border-transparent hover:border-red-500/20 transition-colors shadow-sm focus:outline-none"
        >
          <LogOut className="w-5 h-5" />
          {t.admin.logout}
        </button>
      </div>
    </aside>
  );
};

export default memo(Sidebar);
