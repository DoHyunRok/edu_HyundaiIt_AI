import { useState, useEffect, useCallback } from 'react';
import {
  MainTab,
  Currency,
  TransportMode,
  TransportOption,
  RealtimeStatus,
  TravelPreference,
  SavedTrip,
  PaymentMethod,
} from './types';
import {
  INITIAL_PREFERENCES,
  SAVED_TRIPS,
  INITIAL_PAYMENT_METHODS,
} from './data/mockData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { LiveTrafficTicker } from './components/LiveTrafficTicker';
import { HomeView } from './components/views/HomeView';
import { TripsView } from './components/views/TripsView';
import { SearchView } from './components/views/SearchView';
import { ProfileView } from './components/views/ProfileView';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<MainTab>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('voyage_dark_mode') !== 'false';
  });
  const [currency, setCurrency] = useState<Currency>('KRW');
  const [origin, setOrigin] = useState('서울');
  const [destination, setDestination] = useState('도쿄');

  const [routes, setRoutes] = useState<TransportOption[]>([]);
  const [selectedMode, setSelectedMode] = useState<TransportMode>('all');
  const [sortOption, setSortOption] = useState<'cheapest' | 'fastest'>('cheapest');
  const [isLoadingRoutes, setIsLoadingRoutes] = useState(false);

  const [realtimeData, setRealtimeData] = useState<RealtimeStatus | null>(null);
  const [preferences, setPreferences] = useState<TravelPreference[]>(INITIAL_PREFERENCES);
  const [savedTrips] = useState<SavedTrip[]>(SAVED_TRIPS);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(INITIAL_PAYMENT_METHODS);

  const [selectedBookingOption, setSelectedBookingOption] = useState<TransportOption | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Synchronize Dark Mode class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('voyage_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('voyage_dark_mode', 'false');
    }
  }, [isDarkMode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Fetch real-time traffic status ticker
  const fetchRealtimeStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/realtime-status');
      if (res.ok) {
        const data = await res.json();
        setRealtimeData(data);
      }
    } catch (err) {
      console.error('Failed to fetch realtime status', err);
    }
  }, []);

  // Fetch real-time transport options
  const fetchRoutes = useCallback(async () => {
    setIsLoadingRoutes(true);
    try {
      const params = new URLSearchParams({
        origin,
        destination,
        mode: selectedMode,
        sort: sortOption,
      });
      const res = await fetch(`/api/routes/search?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setRoutes(data.results || []);
      }
    } catch (err) {
      console.error('Failed to fetch route options', err);
    } finally {
      setIsLoadingRoutes(false);
    }
  }, [origin, destination, selectedMode, sortOption]);

  useEffect(() => {
    fetchRealtimeStatus();
    fetchRoutes();

    // Auto update live traffic every 15 seconds
    const interval = setInterval(() => {
      fetchRealtimeStatus();
      fetchRoutes();
    }, 15000);

    return () => clearInterval(interval);
  }, [fetchRealtimeStatus, fetchRoutes]);

  const handleSearchFromHome = (newOrigin: string, newDest: string) => {
    setOrigin(newOrigin);
    setDestination(newDest);
    setCurrentTab('trips');
    showToast(`'${newOrigin} ➔ ${newDest}' 실시간 최적 경로를 검색합니다.`);
  };

  const handleTogglePreference = (id: string) => {
    setPreferences((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p))
    );
  };

  const handleAddPaymentMethod = (newPay: PaymentMethod) => {
    setPaymentMethods((prev) => [...prev, newPay]);
    showToast('새 결제 수단이 성공적으로 등록되었습니다.');
  };

  const handleClearCache = () => {
    if (confirm('모든 로컬 설정 및 검색 캐시를 삭제하시겠습니까?')) {
      localStorage.clear();
      showToast('로컬 캐시가 삭제되었습니다.');
      setIsDarkMode(false);
    }
  };

  const handleConfirmBooking = (option: TransportOption) => {
    setSelectedBookingOption(null);
    showToast(`${option.provider} (${option.code}) 예약 완료! 마이 페이지에 보관됩니다.`);
  };

  // Determine title for header if in sub view
  let viewTitle: string | undefined;
  let viewSubTitle: string | undefined;
  let showBack = false;

  if (currentTab === 'trips') {
    viewTitle = `${origin} ➔ ${destination}`;
    viewSubTitle = '실시간 교통정보 & 최저가';
    showBack = true;
  } else if (currentTab === 'search') {
    viewTitle = '나의 맞춤 여행';
    viewSubTitle = 'Gemini AI Live Itinerary';
    showBack = true;
  } else if (currentTab === 'profile') {
    viewTitle = '프로필 & 설정';
    viewSubTitle = 'VOYAGE VIP';
  }

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-slate-100 flex flex-col font-sans transition-colors duration-200 selection:bg-blue-600 selection:text-white">
      {/* Live Ticker Bar */}
      <LiveTrafficTicker
        realtimeData={realtimeData}
        onRefresh={() => {
          fetchRealtimeStatus();
          fetchRoutes();
          showToast('실시간 데이터가 갱신되었습니다.');
        }}
      />

      {/* Main Sticky Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        currency={currency}
        onCurrencyChange={setCurrency}
        title={viewTitle}
        subTitle={viewSubTitle}
        showBack={showBack}
        onBack={() => setCurrentTab('home')}
      />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 shadow-2xl border border-black dark:border-white text-xs font-bold uppercase tracking-wider animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Content Body Based on Selected Tab */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomeView
            onSearch={handleSearchFromHome}
            onNavigateTab={setCurrentTab}
            preferences={preferences}
            onTogglePreference={handleTogglePreference}
          />
        )}

        {currentTab === 'trips' && (
          <TripsView
            origin={origin}
            destination={destination}
            routes={routes}
            currency={currency}
            selectedMode={selectedMode}
            onSelectMode={setSelectedMode}
            sortOption={sortOption}
            onSortChange={setSortOption}
            onSelectBooking={(option) => setSelectedBookingOption(option)}
            isLoading={isLoadingRoutes}
            onRefresh={fetchRoutes}
          />
        )}

        {currentTab === 'search' && (
          <SearchView
            currency={currency}
            onBookItem={(itemTitle, formattedCost) => {
              showToast(`'${itemTitle}' (${formattedCost}) 정보가 예약 바스켓에 추가되었습니다.`);
            }}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileView
            preferences={preferences}
            onTogglePreference={handleTogglePreference}
            savedTrips={savedTrips}
            paymentMethods={paymentMethods}
            onAddPaymentMethod={handleAddPaymentMethod}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            currency={currency}
            onCurrencyChange={setCurrency}
            onClearCache={handleClearCache}
          />
        )}
      </main>

      {/* Booking Modal */}
      {selectedBookingOption && (
        <BookingModal
          option={selectedBookingOption}
          currency={currency}
          onClose={() => setSelectedBookingOption(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {/* Fixed Bottom Navigation */}
      <BottomNav currentTab={currentTab} onSelectTab={setCurrentTab} />
    </div>
  );
}
