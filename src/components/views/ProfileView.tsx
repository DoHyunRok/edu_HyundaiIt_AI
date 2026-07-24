import React, { useState } from 'react';
import {
  TravelPreference,
  SavedTrip,
  PaymentMethod,
  Currency,
} from '../../types';

interface ProfileViewProps {
  preferences: TravelPreference[];
  onTogglePreference: (id: string) => void;
  savedTrips: SavedTrip[];
  paymentMethods: PaymentMethod[];
  onAddPaymentMethod: (method: PaymentMethod) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onClearCache: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  preferences,
  onTogglePreference,
  savedTrips,
  paymentMethods,
  onAddPaymentMethod,
  isDarkMode,
  onToggleDarkMode,
  currency,
  onCurrencyChange,
  onClearCache,
}) => {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState<'한국어' | 'English'>('한국어');
  const [showConciergeModal, setShowConciergeModal] = useState(false);
  const [showAddPayModal, setShowAddPayModal] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState('');

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardNumber) return;
    const lastDigits = newCardNumber.slice(-4) || '9988';
    onAddPaymentMethod({
      id: `pay-${Date.now()}`,
      name: `마스터카드 (끝자리 ${lastDigits})`,
      detail: '만료일 10/28',
      isDefault: false,
      type: 'card',
    });
    setNewCardNumber('');
    setShowAddPayModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 pb-28 animate-fade-in space-y-10 text-slate-200">
      {/* Hero Profile Section */}
      <section className="flex flex-col sm:flex-row items-center gap-5 p-6 bg-[#0F1115] border border-slate-800 rounded-2xl shadow-xl">
        <div className="w-20 h-20 rounded-2xl border border-slate-700 p-1 bg-slate-900 shrink-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnM8gzvqvDmbQy-DrP1jemmZ4t5ZJlOAsI4qZNxMgh0dMJDHQce3sCVHA-idomrzzQyFe8T-P1GXV8zRzdUAgRKVRNzP7Ywpfm3876BUOCUAiQztdndRk8GNC7BKZZes3UNThqllzAsnq7MGC4_58aVdAQm92wPRUOYZsB8jrM207uAIvS4-wjsHzr-RWOfUutprlKiaaGz4PUeM6BIJFCShdZNhLPxENzhBHcLgpsOC8ocZqv_q1SvYO2Jf_8RYDaqWlyjuGXP__9"
            alt="Julianne Vance"
            className="w-full h-full object-cover rounded-xl grayscale"
          />
        </div>
        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[10px] font-mono mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            VIP MEMBER
          </div>
          <h2 className="font-bold text-2xl md:text-3xl text-white">
            반가워요, 여행자님
          </h2>
          <p className="text-xs font-mono text-slate-400 mt-0.5">
            Julianne Vance | 익스플로러 엘리트 회원
          </p>
        </div>
      </section>

      {/* Travel Preferences */}
      <section className="space-y-4 bg-[#0F1115] p-6 rounded-2xl border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            여행 취향
          </h3>
          <button className="text-xs font-semibold text-blue-400 hover:text-blue-300">
            편집
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {preferences.map((pref) => (
            <span
              key={pref.id}
              onClick={() => onTogglePreference(pref.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer border transition-all ${
                pref.selected
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-900/20'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {pref.label}
            </span>
          ))}
        </div>
      </section>

      {/* Saved Trips (Asymmetric Grid) */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-2">
          저장된 여행
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Large Trip Card */}
          {savedTrips[0] && (
            <div className="md:col-span-8 group relative overflow-hidden rounded-2xl cursor-pointer border border-slate-800 bg-[#0F1115]">
              <div className="aspect-[16/9] w-full bg-slate-900">
                <img
                  src={savedTrips[0].imageUrl}
                  alt={savedTrips[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale contrast-110"
                />
              </div>
              <div className="absolute bottom-0 left-0 p-4 bg-[#0F1115]/90 backdrop-blur-md w-2/3 border-t border-r border-slate-800 rounded-tr-2xl">
                <p className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-widest">
                  {savedTrips[0].period}
                </p>
                <h4 className="font-bold text-lg md:text-xl text-white mt-0.5">
                  {savedTrips[0].title}
                </h4>
              </div>
            </div>
          )}

          {/* Small Trip Card */}
          {savedTrips[1] && (
            <div className="md:col-span-4 group relative overflow-hidden rounded-2xl cursor-pointer border border-slate-800 bg-[#0F1115]">
              <div className="aspect-square w-full bg-slate-900">
                <img
                  src={savedTrips[1].imageUrl}
                  alt={savedTrips[1].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale contrast-110"
                />
              </div>
              <div className="absolute bottom-0 left-0 p-4 bg-[#0F1115]/90 backdrop-blur-md w-full border-t border-slate-800">
                <p className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-widest">
                  {savedTrips[1].period}
                </p>
                <h4 className="font-bold text-base text-white mt-0.5">
                  {savedTrips[1].title}
                </h4>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Settings & Payments Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Methods */}
        <div className="bg-[#0F1115] p-6 rounded-2xl border border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-3 mb-4">
            결제 수단
          </h3>
          <ul className="divide-y divide-slate-800/80">
            {paymentMethods.map((pay) => (
              <li
                key={pay.id}
                className="flex items-center justify-between py-3.5 hover:bg-slate-900 px-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-blue-400">
                    {pay.type === 'applepay'
                      ? 'account_balance_wallet'
                      : 'credit_card'}
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-white">
                      {pay.name}
                    </p>
                    <p className="text-xs text-slate-400 font-mono">
                      {pay.detail}
                    </p>
                  </div>
                </div>
                {pay.isDefault && (
                  <span className="bg-blue-600/20 border border-blue-500/30 text-blue-400 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                    기본
                  </span>
                )}
              </li>
            ))}
          </ul>
          <button
            onClick={() => setShowAddPayModal(true)}
            className="w-full mt-4 flex items-center justify-center gap-2 border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            결제 수단 추가
          </button>
        </div>

        {/* App Settings */}
        <div className="bg-[#0F1115] p-6 rounded-2xl border border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-3 mb-4">
            앱 설정
          </h3>
          <ul className="divide-y divide-slate-800/80">
            {/* Notifications Toggle */}
            <li className="flex items-center justify-between py-3 px-2">
              <span className="font-semibold text-xs text-white">
                알림 (실시간 지연/게이트 변경)
              </span>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors border ${
                  notifications ? 'bg-blue-600 border-blue-500' : 'bg-slate-800 border-slate-700'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-all ${
                    notifications ? 'right-1' : 'left-1'
                  }`}
                ></div>
              </button>
            </li>

            {/* Dark Mode Toggle */}
            <li className="flex items-center justify-between py-3 px-2">
              <span className="font-semibold text-xs text-white">
                다크 모드
              </span>
              <button
                onClick={onToggleDarkMode}
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors border ${
                  isDarkMode ? 'bg-blue-600 border-blue-500' : 'bg-slate-800 border-slate-700'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-all ${
                    isDarkMode ? 'right-1' : 'left-1'
                  }`}
                ></div>
              </button>
            </li>

            {/* Currency Setting */}
            <li className="flex items-center justify-between py-3 px-2">
              <span className="font-semibold text-xs text-white">
                기본 표시 통화
              </span>
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                className="bg-slate-900 border border-slate-800 text-slate-200 rounded-lg text-xs font-semibold px-2.5 py-1 cursor-pointer focus:outline-none focus:border-blue-500"
              >
                <option value="KRW">KRW (대한민국 원)</option>
                <option value="USD">USD (미국 달러)</option>
                <option value="JPY">JPY (일본 엔)</option>
              </select>
            </li>

            {/* Privacy & Security */}
            <li className="flex items-center justify-between py-3 px-2 hover:bg-slate-900 rounded-lg cursor-pointer">
              <span className="font-semibold text-xs text-white">
                개인정보 및 보안
              </span>
              <span className="material-symbols-outlined text-slate-400 text-sm">
                lock
              </span>
            </li>

            {/* Language */}
            <li className="flex items-center justify-between py-3 px-2 hover:bg-slate-900 rounded-lg cursor-pointer">
              <span className="font-semibold text-xs text-white">
                언어
              </span>
              <button
                onClick={() =>
                  setLanguage(language === '한국어' ? 'English' : '한국어')
                }
                className="text-xs font-semibold text-blue-400 underline"
              >
                {language}
              </button>
            </li>

            {/* Clear Local Cache */}
            <li
              onClick={onClearCache}
              className="flex items-center justify-between py-3 px-2 hover:bg-red-950/30 rounded-lg cursor-pointer"
            >
              <span className="font-semibold text-xs text-red-400">
                로컬 캐시 삭제
              </span>
              <span className="material-symbols-outlined text-red-400 text-sm">
                delete_sweep
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Support Banner (Global Concierge) */}
      <section className="pt-2">
        <div className="bg-[#0F1115] border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="font-bold text-xl text-white">도움이 필요하신가요?</h3>
            <p className="text-xs text-slate-400 mt-1">
              글로벌 컨시어지가 24시간 실시간 대기 중입니다.
            </p>
          </div>
          <button
            onClick={() => setShowConciergeModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors shadow-lg shadow-blue-900/30 border border-blue-500/40"
          >
            고객 센터 문의
          </button>
        </div>
      </section>

      {/* Concierge Modal */}
      {showConciergeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0F1115] border border-slate-800 rounded-2xl p-6 max-w-md w-full relative space-y-4 text-slate-200">
            <button
              onClick={() => setShowConciergeModal(false)}
              className="absolute top-4 right-4 font-bold text-slate-400 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold uppercase text-white font-mono">
              24/7 VOYAGE CONCIERGE
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              글로벌 항공/철도 지연 대처, 비상 환불, VIP 퍼스널 의전 연결 서비스가 즉시 가동됩니다.
            </p>
            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono space-y-1 text-slate-300">
              <p>• 긴급 직통전화: +82 (0)2-1588-9900</p>
              <p>• 이메일: concierge@voyage-elite.com</p>
            </div>
            <button
              onClick={() => {
                alert('글로벌 컨시어지 담당자가 연결되었습니다.');
                setShowConciergeModal(false);
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              실시간 채팅 시작
            </button>
          </div>
        </div>
      )}

      {/* Add Payment Method Modal */}
      {showAddPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0F1115] border border-slate-800 rounded-2xl p-6 max-w-md w-full relative space-y-4 text-slate-200">
            <button
              onClick={() => setShowAddPayModal(false)}
              className="absolute top-4 right-4 font-bold text-slate-400 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold text-white">신규 결제 수단 추가</h3>
            <form onSubmit={handleAddCardSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5 font-mono">
                  카드 번호
                </label>
                <input
                  type="text"
                  placeholder="1234 - 5678 - 9012 - 3456"
                  value={newCardNumber}
                  onChange={(e) => setNewCardNumber(e.target.value)}
                  className="w-full border border-slate-800 rounded-xl p-3 text-xs bg-slate-900 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                등록 완료
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
