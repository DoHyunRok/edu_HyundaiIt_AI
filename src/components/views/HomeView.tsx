import React, { useState } from 'react';
import { TravelPreference, MainTab } from '../../types';

interface HomeViewProps {
  onSearch: (origin: string, destination: string, style: string[]) => void;
  onNavigateTab: (tab: MainTab) => void;
  preferences: TravelPreference[];
  onTogglePreference: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSearch,
  onNavigateTab,
  preferences,
  onTogglePreference,
}) => {
  const [origin, setOrigin] = useState('서울');
  const [destination, setDestination] = useState('도쿄');
  const [depDate, setDepDate] = useState('10월 12일 (토)');
  const [retDate, setRetDate] = useState('10월 19일 (토)');

  const handleSearchSubmit = () => {
    const selectedStyles = preferences.filter((p) => p.selected).map((p) => p.label);
    onSearch(origin, destination, selectedStyles);
  };

  const recentSearches = [
    { city: 'Paris, France', timeAgo: '2시간 전 검색' },
    { city: 'Oslo, Norway', timeAgo: '1일 전 검색' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 pb-28 animate-fade-in text-slate-200">
      {/* Hero Section */}
      <section className="py-4 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span>UrbanFlow Smart Routing</span>
        </div>
        <h2 className="font-bold text-3xl md:text-5xl tracking-tight leading-tight text-white">
          어디로 떠나볼까요?
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-lg">
          당신만의 여정을 정의하세요. 실시간 교통망과 최적 동선은 AI가 분석합니다.
        </p>
      </section>

      {/* Search Form Layout */}
      <div className="space-y-6 mt-6">
        {/* Origin & Destination Inputs */}
        <div className="bg-[#0F1115] border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl">
          <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
            Search Route
          </label>
          <div className="relative">
            <div className="absolute left-3.5 top-3.5 w-3.5 h-3.5 rounded-full border-2 border-blue-500"></div>
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="출발지"
              className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm md:text-base font-semibold text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="relative">
            <div className="absolute left-3.5 top-3.5 w-3.5 h-3.5 rounded-sm border-2 border-orange-500"></div>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="도착지"
              className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm md:text-base font-semibold text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Date Selection Bento Grid */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              const d = prompt('가는 날을 입력하세요:', depDate);
              if (d) setDepDate(d);
            }}
            className="bento-card p-5 flex flex-col justify-between h-32 group text-left border border-slate-800 bg-[#0F1115] hover:border-blue-500/50 transition-all rounded-xl"
          >
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 group-hover:text-blue-400">
              가는 날
            </span>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl text-white">
                {depDate.split(' ')[0]} {depDate.split(' ')[1] || ''}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {depDate.includes('(') ? depDate.substring(depDate.indexOf('(')) : '토요일'}
              </span>
            </div>
          </button>

          <button
            onClick={() => {
              const d = prompt('오는 날을 입력하세요:', retDate);
              if (d) setRetDate(d);
            }}
            className="bento-card p-5 flex flex-col justify-between h-32 group text-left border border-slate-800 bg-[#0F1115] hover:border-blue-500/50 transition-all rounded-xl"
          >
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 group-hover:text-blue-400">
              오는 날
            </span>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl text-white">
                {retDate.split(' ')[0]} {retDate.split(' ')[1] || ''}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {retDate.includes('(') ? retDate.substring(retDate.indexOf('(')) : '토요일'}
              </span>
            </div>
          </button>
        </div>

        {/* Visual Content (Atmospheric Airport Architecture) */}
        <div className="w-full aspect-[16/9] md:aspect-[21/9] relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0F1115]">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG6uHAGMPC1DBeub2TVcut799A721HRBEsYkvWn9z0vNiDccc-y0bbrArJrWdiH5kluMojHNxx32FjVBVkdXXqUQwKLTDyIepeepRyhIHM9cSq79TIjZrHBLxE6FCAXC0M-Rr77j_h2R2jKqokAU-F41ujWvD8JJn1-_HR9YTfTyLJDeD0WqfBLoRv3O_BAnS1PeQJJbDlJ1Y3OeFnVqJe90-Zx-Xh_lukLwOn6UuQMA-8kThHPGPQRb9AlrkIuy7Y0Y0Rw3J8sdYz"
            alt="Minimalist airport terminal"
            className="w-full h-full object-cover grayscale brightness-90 contrast-110 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-black/30 to-transparent"></div>
          <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 block font-mono">
                GLOBAL TERMINAL GRID
              </span>
              <span className="text-sm font-bold text-white uppercase tracking-wider">
                실시간 추천: 도쿄 (TYO)
              </span>
            </div>
            <span className="material-symbols-outlined text-slate-300 hover:text-white cursor-pointer hover:scale-110 transition-all p-2 bg-slate-900/80 rounded-lg border border-slate-700">
              open_in_full
            </span>
          </div>
        </div>

        {/* Travel Style Chips */}
        <section className="space-y-3 bg-[#0F1115] p-5 rounded-2xl border border-slate-800">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            취향 필터
          </h3>
          <div className="flex flex-wrap gap-2">
            {preferences.map((pref) => (
              <button
                key={pref.id}
                onClick={() => onTogglePreference(pref.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                  pref.selected
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-900/20'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {pref.label}
              </button>
            ))}
          </div>
        </section>

        {/* Primary CTA */}
        <button
          onClick={handleSearchSubmit}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-xl flex justify-between items-center group transition-all duration-200 text-base uppercase tracking-widest shadow-lg shadow-blue-900/30 border border-blue-500/50"
        >
          <span>최적 경로 계산하기</span>
          <span className="material-symbols-outlined text-2xl group-hover:translate-x-1.5 transition-transform">
            arrow_forward
          </span>
        </button>
      </div>

      {/* Recent Searches Section */}
      <section className="mt-10 mb-6 border-t border-slate-800/80 pt-6">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">
          최근 검색 기록
        </h3>
        <div className="divide-y divide-slate-800/60 bg-[#0F1115] border border-slate-800 rounded-xl overflow-hidden">
          {recentSearches.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                setDestination(item.city.split(',')[0]);
                handleSearchSubmit();
              }}
              className="py-3.5 px-4 flex justify-between items-center cursor-pointer hover:bg-slate-900 transition-colors"
            >
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-white">
                  {item.city}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  {item.timeAgo}
                </span>
              </div>
              <span className="material-symbols-outlined text-slate-500 text-sm">
                north_east
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
