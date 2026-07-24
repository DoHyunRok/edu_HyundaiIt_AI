import React from 'react';
import { MainTab } from '../types';

interface BottomNavProps {
  currentTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  const navItems: { id: MainTab; label: string; icon: string }[] = [
    { id: 'home', label: '홈', icon: 'home' },
    { id: 'trips', label: '여행', icon: 'event_note' },
    { id: 'search', label: '검색', icon: 'search' },
    { id: 'profile', label: '프로필', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 bg-[#0F1115]/90 backdrop-blur-md border-t border-slate-800 transition-colors duration-200">
      {navItems.map((item) => {
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center w-full h-full relative transition-all duration-150 ${
              isActive
                ? 'text-blue-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isActive && (
              <div className="absolute top-0 w-8 h-0.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
            )}
            <span
              className={`material-symbols-outlined text-xl ${
                isActive ? 'fill-1' : ''
              }`}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-medium tracking-tight mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
