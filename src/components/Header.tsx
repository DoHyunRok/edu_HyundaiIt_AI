import React from 'react';
import { Currency, MainTab } from '../types';

interface HeaderProps {
  currentTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  title?: string;
  subTitle?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  isDarkMode,
  onToggleDarkMode,
  currency,
  onCurrencyChange,
  title,
  subTitle,
  showBack = false,
  onBack,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0F1115] border-b border-slate-800 h-16 flex justify-between items-center px-6 w-full text-slate-200 backdrop-blur-md">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack || (() => onSelectTab('home'))}
            aria-label="Go Back"
            className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-300"
          >
            <span className="material-symbols-outlined text-sm">
              arrow_back
            </span>
          </button>
        )}

        <div className="flex items-center gap-3">
          {!title && (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white tracking-tighter text-sm shadow-md shadow-blue-900/30">
              VY
            </div>
          )}
          <div className="flex flex-col">
            {title ? (
              <>
                <h1 className="font-semibold text-base md:text-lg tracking-tight text-white flex items-center gap-2">
                  {title}
                </h1>
                {subTitle && (
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-mono">
                    {subTitle}
                  </p>
                )}
              </>
            ) : (
              <button
                onClick={() => onSelectTab('home')}
                className="font-bold text-lg md:text-xl tracking-tight text-white hover:text-blue-400 transition-colors flex items-center gap-1.5"
              >
                UrbanFlow <span className="text-slate-500 font-normal text-xs font-mono">v4.2</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {/* Real-time Indicator Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[11px] font-mono text-slate-300">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="uppercase tracking-widest text-[10px] font-medium text-slate-400">Live Grid</span>
        </div>

        {/* Currency Switcher */}
        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value as Currency)}
          className="bg-slate-900 border border-slate-800 text-slate-200 rounded-lg text-xs font-semibold px-2.5 py-1.5 cursor-pointer focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="KRW">KRW (원)</option>
          <option value="USD">USD ($)</option>
          <option value="JPY">JPY (¥)</option>
        </select>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? '라이트 모드로 변경' : '다크 모드로 변경'}
          className="p-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-sm">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* Profile Action */}
        <button
          onClick={() => onSelectTab('profile')}
          className={`p-1.5 rounded-lg border transition-colors flex items-center justify-center ${
            currentTab === 'profile'
              ? 'bg-blue-600 border-blue-500 text-white'
              : 'border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300'
          }`}
        >
          <span className="material-symbols-outlined text-sm">
            person
          </span>
        </button>
      </div>
    </header>
  );
};

