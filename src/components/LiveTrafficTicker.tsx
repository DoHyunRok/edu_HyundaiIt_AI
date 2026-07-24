import React, { useState, useEffect } from 'react';
import { RealtimeStatus } from '../types';

interface LiveTrafficTickerProps {
  realtimeData: RealtimeStatus | null;
  onRefresh: () => void;
}

export const LiveTrafficTicker: React.FC<LiveTrafficTickerProps> = ({
  realtimeData,
  onRefresh,
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!realtimeData?.liveIncidents?.length) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % realtimeData.liveIncidents.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [realtimeData]);

  if (!realtimeData) return null;

  const currentIncident = realtimeData.liveIncidents[index] || realtimeData.liveIncidents[0];

  return (
    <div className="bg-[#0A0B0D] text-slate-300 border-b border-slate-800 text-xs font-mono">
      {/* Real-time Exchange Rates Banner */}
      <div className="px-4 py-1.5 bg-blue-950/40 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-blue-600/30 text-blue-300 font-bold text-[10px] uppercase rounded border border-blue-500/40">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
            💱 실시간 환율 (KRW)
          </span>
          <span className="text-[11px] text-slate-400 font-sans hidden sm:inline">
            기준시각 {realtimeData.timeString}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-[11px] font-mono">
          <div className="flex items-center gap-1.5 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
            <span className="text-slate-400 text-[10px]">USD</span>
            <span className="text-emerald-400 font-bold">
              ₩{realtimeData.exchangeRates.USD_KRW.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
            <span className="text-slate-400 text-[10px]">100 JPY</span>
            <span className="text-emerald-400 font-bold">
              ₩{realtimeData.exchangeRates.JPY_KRW.toLocaleString()}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
            <span className="text-slate-400 text-[10px]">1 EUR</span>
            <span className="text-emerald-400 font-bold">₩1,485.2</span>
          </div>
        </div>
      </div>

      {/* Main Ticker: Traffic Alerts */}
      <div className="py-2 px-4 md:px-6 flex justify-between items-center text-xs">
        <div className="flex items-center gap-2 overflow-hidden truncate">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 font-bold text-[10px] uppercase rounded tracking-wider shrink-0">
            LIVE FEED
          </span>
          <span className="truncate text-slate-300 text-[11px]">
            <span className="text-slate-500">[{realtimeData.timeString}]</span> {currentIncident?.text}
          </span>
        </div>

        <button
          onClick={onRefresh}
          className="text-slate-400 hover:text-white hover:rotate-180 transition-all duration-500 p-0.5 shrink-0 ml-2"
          title="실시간 환율 및 교통 상태 새로고침"
        >
          <span className="material-symbols-outlined text-sm">refresh</span>
        </button>
      </div>
    </div>
  );
};
