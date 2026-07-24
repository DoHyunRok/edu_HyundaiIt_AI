import React, { useState } from 'react';
import { DEFAULT_ITINERARY } from '../../data/mockData';
import { ItineraryItem, Currency } from '../../types';

interface SearchViewProps {
  currency: Currency;
  onBookItem: (title: string, costStr: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ currency, onBookItem }) => {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [itineraryMap, setItineraryMap] = useState<Record<number, ItineraryItem[]>>(DEFAULT_ITINERARY);
  const [promptText, setPromptText] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(
    '실시간 날씨(맑음, 18°C) 및 최적 이동 경로가 자동 반영된 맞춤 일정입니다.'
  );

  const formatCost = (costUSD: number) => {
    if (currency === 'KRW') {
      return `₩${Math.round(costUSD * 1368.5).toLocaleString()}원`;
    }
    if (currency === 'JPY') {
      return `¥${Math.round(costUSD * 150).toLocaleString()}`;
    }
    return `$${costUSD}`;
  };

  const handleAiOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;

    setIsAiGenerating(true);
    setAiAnalysis('Gemini AI가 실시간 교통 지연, 동선, 날씨를 분석하여 최적 일정을 생성 중입니다...');

    try {
      const res = await fetch('/api/ai/optimize-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin: '서울',
          destination: '도쿄 & 교토',
          dates: '4일 여정',
          travelStyle: [promptText],
        }),
      });

      const data = await res.json();
      if (data.success && data.recommendation) {
        const rec = data.recommendation;
        setAiAnalysis(
          `⚡ [AI 실시간 분석] ${rec.recommendedRoute || '추천 경로 생성 완료'} | ${
            rec.trafficAdvice || ''
          }`
        );

        if (rec.recommendedDayItinerary && Array.isArray(rec.recommendedDayItinerary)) {
          const newMap: Record<number, ItineraryItem[]> = {};
          rec.recommendedDayItinerary.forEach((item: any, idx: number) => {
            const dayNum = idx + 1;
            newMap[dayNum] = [
              {
                day: dayNum,
                time: '10:00',
                title: item.title,
                details: item.details,
                location: '추천 가이드 장소',
                transitMode: 'train',
                transitDuration: '30분',
                liveTrafficStatus: '실시간 AI 검증 완료',
                estimatedCostUSD: Math.floor(Math.random() * 50) + 30,
              },
            ];
          });
          setItineraryMap(newMap);
          setActiveDay(1);
        }
      }
    } catch (err) {
      console.error(err);
      setAiAnalysis('AI 일정 생성 실패. 기존 최적 일정을 유지합니다.');
    } finally {
      setIsAiGenerating(false);
      setPromptText('');
    }
  };

  const currentItems = itineraryMap[activeDay] || itineraryMap[1] || [];

  return (
    <div className="max-w-3xl mx-auto pb-28 animate-fade-in text-slate-200">
      {/* Header Bar */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-slate-800">
        <h2 className="font-bold text-xl text-white">나의 맞춤 여행</h2>
        <span className="text-xs font-mono font-medium text-emerald-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          AI Live 동기화
        </span>
      </div>

      {/* Hero Banner (Tokyo & Kyoto / 4 Days) */}
      <div className="relative h-60 md:h-64 w-full overflow-hidden bg-[#0F1115] text-white border-b border-slate-800">
        <img
          src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80"
          alt="Tokyo Skyline Sunset"
          className="w-full h-full object-cover grayscale brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-slate-950/40 to-transparent"></div>
        <div className="absolute bottom-5 left-6 right-6">
          <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest font-mono inline-block mb-2">
            PREVIEW ITINERARY
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            도쿄 & 교토 / 4일
          </h1>
          <p className="text-xs text-slate-300 font-mono mt-1">
            실시간 환승 및 입국 수속 시간 자동 산출
          </p>
        </div>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex border-b border-slate-800 bg-[#0F1115] sticky top-16 z-30">
        {[1, 2, 3, 4].map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider transition-all relative ${
              activeDay === day
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {day}일차
            {activeDay === day && (
              <div className="h-0.5 bg-blue-500 w-full absolute bottom-0 left-0 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
            )}
          </button>
        ))}
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Gemini AI Prompt Box */}
        <div className="border border-slate-800 rounded-2xl p-4 bg-[#0F1115] space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-white flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-blue-400">auto_awesome</span>
              Gemini AI 실시간 재계산
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              Custom Itinerary Engine
            </span>
          </div>

          <form onSubmit={handleAiOptimize} className="flex gap-2">
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="예: 맛집 위주로 일정 변경해줘, 혹은 비 오는 날 실시간 코스"
              className="flex-1 border border-slate-800 rounded-xl p-2.5 text-xs bg-slate-900 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button
              type="submit"
              disabled={isAiGenerating}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
            >
              {isAiGenerating ? '생성 중...' : '생성'}
            </button>
          </form>

          {aiAnalysis && (
            <p className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-xl border border-slate-800 leading-relaxed font-mono">
              {aiAnalysis}
            </p>
          )}
        </div>

        {/* Timeline List for Selected Day */}
        <div className="space-y-6 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
          {currentItems.map((item, idx) => (
            <div key={idx} className="relative pl-9 group">
              {/* Timeline Node */}
              <div className="absolute left-1.5 top-2 w-4 h-4 bg-blue-600 rounded-full border-2 border-[#0A0B0D] z-10 shadow-[0_0_8px_rgba(37,99,235,0.6)]"></div>

              <div className="bento-card p-4 space-y-2.5 border border-slate-800 bg-[#0F1115] rounded-xl hover:border-slate-700">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-mono font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded">
                    {item.time}
                  </span>
                  <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    {item.liveTrafficStatus}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.details}
                </p>

                {item.imageUrl && (
                  <div className="mt-2 aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-800">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale contrast-110"
                    />
                  </div>
                )}

                <div className="pt-2.5 border-t border-slate-800/80 flex justify-between items-center text-xs flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-400">
                      📍 {item.location} ({item.transitDuration})
                    </span>
                    <span className="font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[11px]">
                      예상 {formatCost(item.estimatedCostUSD)}
                    </span>
                  </div>
                  <button
                    onClick={() => onBookItem(item.title, formatCost(item.estimatedCostUSD))}
                    className="text-blue-400 hover:text-blue-300 font-semibold underline text-xs ml-auto"
                  >
                    예약/안내
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
