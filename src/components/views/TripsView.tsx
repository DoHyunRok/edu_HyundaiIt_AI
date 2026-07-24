import React, { useState } from 'react';
import { TransportOption, TransportMode, Currency } from '../../types';

interface TripsViewProps {
  origin: string;
  destination: string;
  routes: TransportOption[];
  currency: Currency;
  selectedMode: TransportMode;
  onSelectMode: (mode: TransportMode) => void;
  sortOption: 'cheapest' | 'fastest';
  onSortChange: (sort: 'cheapest' | 'fastest') => void;
  onSelectBooking: (option: TransportOption) => void;
  isLoading: boolean;
  onRefresh: () => void;
}

export const TripsView: React.FC<TripsViewProps> = ({
  origin,
  destination,
  routes,
  currency,
  selectedMode,
  onSelectMode,
  sortOption,
  onSortChange,
  onSelectBooking,
  isLoading,
  onRefresh,
}) => {
  const [activeGuide, setActiveGuide] = useState(false);

  const getPriceDisplay = (option: TransportOption) => {
    const usd = option.currentPriceUSD || option.basePriceUSD;
    const krw = option.currentPriceKRW || option.priceKRW;

    if (currency === 'KRW') {
      return { val: `₩${krw.toLocaleString()}`, unit: 'KRW' };
    }
    if (currency === 'JPY') {
      return { val: `¥${Math.round(usd * 150).toLocaleString()}`, unit: 'JPY' };
    }
    return { val: `$${usd}`, unit: 'USD' };
  };

  const transportCategories = [
    {
      id: 'flight' as TransportMode,
      name: '항공',
      icon: 'flight',
      status: '정상 운행',
      statusClass: 'text-emerald-400 font-bold',
    },
    {
      id: 'train' as TransportMode,
      name: '기차',
      icon: 'train',
      status: '예정됨',
      statusClass: 'text-slate-400',
    },
    {
      id: 'bus' as TransportMode,
      name: '버스',
      icon: 'directions_bus',
      status: '지연',
      statusClass: 'text-amber-400 font-bold',
    },
    {
      id: 'taxi' as TransportMode,
      name: '택시',
      icon: 'local_taxi',
      status: '혼잡',
      statusClass: 'text-purple-400 font-bold',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-6 pb-28 animate-fade-in text-slate-200">
      {/* Route Header Info */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
        <div>
          <h2 className="font-bold text-xl md:text-2xl text-white">
            {origin} ➔ {destination}
          </h2>
          <p className="text-xs font-mono text-slate-400 mt-0.5">
            10월 24일 — 10월 30일 (실시간 탐색)
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="flex items-center gap-1.5 text-xs font-semibold border border-slate-800 bg-slate-900 rounded-lg px-3 py-1.5 hover:bg-slate-800 text-slate-300 transition-colors"
        >
          <span className="material-symbols-outlined text-sm">sync</span>
          <span>새로고침</span>
        </button>
      </div>

      {/* Filter Tabs (최저가 / 최단 시간) */}
      <div className="flex bg-[#0F1115] border border-slate-800 rounded-xl p-1 mb-6">
        <button
          onClick={() => onSortChange('cheapest')}
          className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
            sortOption === 'cheapest'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          최저가
        </button>

        <button
          onClick={() => onSortChange('fastest')}
          className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
            sortOption === 'fastest'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          최단 시간
        </button>
      </div>

      {/* Transport Mode Chips with Real-Time Status */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar mb-6">
        <button
          onClick={() => onSelectMode('all')}
          className={`flex flex-col items-center gap-1 min-w-[64px] p-2.5 rounded-xl border transition-all ${
            selectedMode === 'all'
              ? 'border-blue-500 bg-blue-600/20 text-blue-400 font-bold'
              : 'border-slate-800 bg-[#0F1115] text-slate-300 hover:border-slate-700'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">apps</span>
          <span className="text-xs font-semibold">전체</span>
          <span className="text-[9px] font-mono opacity-70">ALL</span>
        </button>

        {transportCategories.map((cat) => {
          const isSelected = selectedMode === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectMode(selectedMode === cat.id ? 'all' : cat.id)}
              className={`flex flex-col items-center gap-1 min-w-[76px] p-2.5 rounded-xl border transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-600/20 text-blue-400 font-bold'
                  : 'border-slate-800 bg-[#0F1115] text-slate-300 hover:border-slate-700'
              }`}
            >
              <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
              <span className="text-xs font-semibold">{cat.name}</span>
              <span className="text-[9px] font-mono text-slate-400">
                {cat.status}
              </span>
            </button>
          );
        })}
      </div>

      {/* Option List */}
      {isLoading ? (
        <div className="py-12 text-center space-y-3 bg-[#0F1115] border border-slate-800 rounded-2xl">
          <span className="material-symbols-outlined text-3xl animate-spin text-blue-400">sync</span>
          <p className="text-xs font-mono text-slate-400">
            실시간 교통망 및 운임 데이터를 분석 중입니다...
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {routes.map((option) => {
            const priceInfo = getPriceDisplay(option);
            const isBest = option.isBestChoice;

            return (
              <div
                key={option.id}
                onClick={() => onSelectBooking(option)}
                className={`p-5 relative transition-all duration-200 rounded-2xl cursor-pointer border ${
                  isBest
                    ? 'border-blue-500/80 bg-[#0F1115] hover:bg-[#161920] shadow-lg shadow-blue-950/20 group'
                    : 'border-slate-800 bg-[#0F1115] hover:bg-[#161920] hover:border-slate-700 group'
                }`}
              >
                {/* Best Choice Tag */}
                {isBest && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 rounded-bl-xl rounded-tr-xl text-[10px] font-bold uppercase tracking-widest font-mono">
                    최적 경로
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800 text-blue-400">
                      <span className="material-symbols-outlined text-xl">
                        {option.mode === 'flight'
                          ? 'flight'
                          : option.mode === 'train'
                          ? 'train'
                          : option.mode === 'bus'
                          ? 'directions_bus'
                          : 'local_taxi'}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">
                        {option.provider} • <span className="font-mono text-xs text-slate-400">{option.code}</span>
                      </p>
                      <p className="text-xs text-slate-400">
                        {option.type}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-extrabold text-2xl tracking-tight text-white">
                      {priceInfo.val}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">
                      {priceInfo.unit}
                    </p>
                  </div>
                </div>

                {/* Departure / Arrival Timeline Bar */}
                <div className="flex items-center justify-between mt-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                  <div className="flex-1">
                    <p className="font-bold text-lg text-white">
                      {option.depTime}
                    </p>
                    <p className="text-xs text-slate-400 font-medium">
                      {option.origin}
                    </p>
                  </div>

                  <div className="flex-1 flex flex-col items-center px-4">
                    <span className="text-[11px] font-mono text-blue-400 mb-1">{option.duration}</span>
                    <div className="w-full h-0.5 bg-slate-700 relative flex items-center justify-between">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex-1 text-right">
                    <p className="font-bold text-lg text-white">
                      {option.arrTime}
                    </p>
                    <p className="text-xs text-slate-400 font-medium">
                      {option.destination}
                    </p>
                  </div>
                </div>

                {/* Additional Metadata Footer */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs">
                  <span className="font-medium text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {option.status} (잔여 {option.availableSeats}석)
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    탄소배출 {option.carbonKg}kg CO₂
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Featured Destination Card (Tokyo Insight) */}
      <div className="mt-10 mb-6 relative h-48 group overflow-hidden rounded-2xl border border-slate-800 bg-[#0F1115] cursor-pointer">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhz8UVuXFl-6y6hvEIPuoTKn_RerVV0gq3WEpqNOCz9xZTFaHBx4Ifou4hQhNtqE0sUMbakxp4I6miE2TjrlRo7UvwxqUd4nDQTRg8SLawTcMJCdDMD2N7c-JkvFP5ni68FIFSQerpDVwqOz9Z_MSIR8-yArxkszFyM_JhBho4I7yyWxPQjZLy2WO47m6iONHsXM8q74bt4HIaKcd9qj8Y06imC9AqW1wMcI3R_JFhDXI301XByQWzhVx9iSiECt_a10l2uTO80im3')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-slate-950/70 group-hover:bg-slate-950/50 transition-colors"></div>
        <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end text-white">
          <div>
            <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded font-bold text-[10px] uppercase font-mono mb-2 inline-block">
              CITY GUIDE
            </span>
            <h3 className="font-bold text-xl">도쿄 도시 인사이트</h3>
            <p className="text-xs text-slate-300">
              현대 여행자를 위한 필수 실시간 팁
            </p>
          </div>
          <button
            onClick={() => setActiveGuide(!activeGuide)}
            className="p-2 border border-slate-700 rounded-lg bg-slate-900/80 hover:bg-blue-600 hover:border-blue-500 text-white transition-colors"
          >
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        </div>
      </div>

      {/* Modal / Guide overlay */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0F1115] border border-slate-800 rounded-2xl p-6 max-w-md w-full relative text-slate-200">
            <button
              onClick={() => setActiveGuide(false)}
              className="absolute top-4 right-4 font-bold text-slate-400 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold mb-3 text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-400">location_city</span>
              도쿄 실시간 시티 가이드
            </h3>
            <div className="text-xs text-slate-300 space-y-2 leading-relaxed mb-5 font-sans bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <p>• <strong className="text-white">스이카/파스모</strong>: 애플 페이/구글 페이에 등록 시 실시간 지하철 즉시 탑승.</p>
              <p>• <strong className="text-white">공항 익스프레스</strong>: 나리타 출발 시 N'EX 지정석 모바일 탑승권 권장.</p>
              <p>• <strong className="text-white">택시 피크</strong>: 오후 5시~8시 시부야/신주쿠 구간 지하철 이용 최적.</p>
            </div>
            <button
              onClick={() => setActiveGuide(false)}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              확인 완료
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
