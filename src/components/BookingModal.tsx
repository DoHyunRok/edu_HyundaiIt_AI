import React, { useState } from 'react';
import { TransportOption, Currency } from '../types';

interface BookingModalProps {
  option: TransportOption | null;
  currency: Currency;
  onClose: () => void;
  onConfirmBooking: (option: TransportOption) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  option,
  currency,
  onClose,
  onConfirmBooking,
}) => {
  const [passengerCount, setPassengerCount] = useState(1);
  const [selectedSeat, setSelectedSeat] = useState('창가 (12A)');
  const [isBooked, setIsBooked] = useState(false);

  if (!option) return null;

  const unitSymbol = currency === 'KRW' ? '₩' : currency === 'JPY' ? '¥' : '$';
  let unitPrice = option.currentPriceUSD || option.basePriceUSD;
  if (currency === 'KRW') unitPrice = option.currentPriceKRW || option.priceKRW;
  if (currency === 'JPY') unitPrice = Math.round(unitPrice * 150);

  const totalPrice = unitPrice * passengerCount;

  const handleBooking = () => {
    setIsBooked(true);
    setTimeout(() => {
      onConfirmBooking(option);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#0F1115] border border-slate-800 rounded-2xl w-full max-w-lg p-6 relative shadow-2xl text-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {!isBooked ? (
          <div>
            <div className="border-b border-slate-800 pb-3 mb-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-600/20 border border-blue-500/30 px-2 py-0.5 rounded">
                실시간 예약 패스
              </span>
              <h2 className="text-xl md:text-2xl font-bold mt-2 text-white">
                {option.provider} • {option.code}
              </h2>
              <p className="text-xs font-mono text-slate-400 mt-0.5">
                {option.origin} ➔ {option.destination} ({option.type})
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center p-3.5 bg-slate-900 rounded-xl border border-slate-800">
                <div>
                  <p className="font-semibold text-xs text-white">출발시각 / 소요시간</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    {option.depTime} 출발 ➔ {option.arrTime} 도착 ({option.duration})
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-400 block uppercase font-mono">
                    {option.status}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    잔여 {option.availableSeats}석
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 font-mono">
                    승객 수
                  </label>
                  <select
                    value={passengerCount}
                    onChange={(e) => setPassengerCount(Number(e.target.value))}
                    className="w-full border border-slate-800 rounded-xl p-2.5 bg-slate-900 text-xs font-semibold text-white focus:outline-none focus:border-blue-500"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}명
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 font-mono">
                    좌석 지정
                  </label>
                  <select
                    value={selectedSeat}
                    onChange={(e) => setSelectedSeat(e.target.value)}
                    className="w-full border border-slate-800 rounded-xl p-2.5 bg-slate-900 text-xs font-semibold text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="창가 (12A)">창가 (12A)</option>
                    <option value="복도 (12B)">복도 (12B)</option>
                    <option value="프리미엄 창가 (2F)">프리미엄 창가 (2F)</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-blue-950/30 border border-blue-900/50 rounded-xl text-xs space-y-1 text-slate-300 font-mono">
                <p className="font-bold uppercase text-blue-400">⚡ 실시간 교통 안내</p>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  • 탑승 45분 전까지 카운터 수속을 완료해 주세요.
                  <br />• 모바일 QR 승차권이 발급되며 실시간 게이트 변경 시 알림이 전송됩니다.
                </p>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase text-slate-400">
                    최종 실시간 금액
                  </p>
                  <p className="text-xl md:text-2xl font-bold text-white">
                    {unitSymbol}
                    {totalPrice.toLocaleString()} {currency}
                  </p>
                </div>

                <button
                  onClick={handleBooking}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl font-bold uppercase text-xs tracking-wider transition-colors shadow-lg shadow-blue-900/30"
                >
                  즉시 결제 및 예약
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg shadow-blue-900/50">
              <span className="material-symbols-outlined text-2xl">check</span>
            </div>
            <h3 className="text-xl font-bold uppercase text-white">
              예약이 완료되었습니다!
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {option.provider} ({option.code}) 승차권이 발행되었습니다.
              <br />
              지정 좌석: {selectedSeat}
            </p>
            <p className="text-xs font-mono text-blue-400">
              티켓 번호: VY-{Math.floor(100000 + Math.random() * 900000)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
