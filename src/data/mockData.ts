import { SavedTrip, PaymentMethod, TravelPreference, ItineraryItem } from '../types';

export const INITIAL_PREFERENCES: TravelPreference[] = [
  { id: 'pref-1', label: '나홀로 여행', selected: true },
  { id: 'pref-2', label: '창가 좌석', selected: false },
  { id: 'pref-3', label: '채식 식단', selected: true },
  { id: 'pref-4', label: '부티크 호텔', selected: false },
  { id: 'pref-5', label: '기내 수하물만', selected: true },
  { id: 'pref-6', label: '맛집 탐방', selected: true },
  { id: 'pref-7', label: '역사 탐방', selected: false },
  { id: 'pref-8', label: '자연 휴양', selected: true },
];

export const SAVED_TRIPS: SavedTrip[] = [
  {
    id: 'trip-zermatt',
    period: '2024 겨울',
    title: '체르마트 숙박',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDqmOww-j1u7NtKuZnQEoCM9kRXYAzqtzo3p7h_jdWQ0iY_ZR-BamYjv1JSArYgCkMJDCewWGdfFHj9AKJW8yNBXjGLeGF55jwuHO0gmDpqxyyRZjTRzVfrcThXMrrNy5gxZYLdhY1CrqytFKXjxoOMOQLJohVHNjM45jnzOq1sXMVmVU5fOct7ugXVTGscNIRL03P-Z0Nm8NtXMA8udtHSTMAq5nsk3iCjvm09O8Hn4FPw04axXWyaVownAs5BhZJuVapjzkLmSa-E',
    status: 'confirmed',
    statusText: '확정됨',
    aspect: 'landscape',
  },
  {
    id: 'trip-kyoto',
    period: '계획됨',
    title: '교토 휴양',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA7TDOy6kdqUBgqcbTlh_20t_n-30Wdx6gPlWP-r5rPdLs7-IL1jwksQGAHuRlBDcf94c6AcvAfhSOvKjiiCKfiarPvesXFqYidyO-kDzVtNDyHCdUMRXLuH9Lm-C-4YYPPpxq-derfngCP5Lta23yowYxsi0oygNOdGs7RayONjzADRcA7x8Tor4mMM9EJBhJTNZbz6CfOfl-UGb2EPOKWKTgubFmX5Yt1XzCLW6MiaSRkYhQhLx3Tm5WbSXV3XxUy9mYgIgXXnJ6B',
    status: 'planning',
    statusText: '계획됨',
    aspect: 'square',
  },
];

export const INITIAL_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'pay-1',
    name: '비자 (끝자리 8842)',
    detail: '만료일 12/26',
    isDefault: true,
    type: 'card',
  },
  {
    id: 'pay-2',
    name: '애플 페이 연결됨',
    detail: 'Quick Contactless Pay',
    isDefault: false,
    type: 'applepay',
  },
  {
    id: 'pay-3',
    name: '카카오페이 간편결제',
    detail: '자동 환율 변환 적용',
    isDefault: false,
    type: 'kakaopay',
  },
];

export const DEFAULT_ITINERARY: Record<number, ItineraryItem[]> = {
  1: [
    {
      day: 1,
      time: '09:30',
      title: '인천국제공항(ICN) 출발 ➔ 도쿄 나리타(NRT) 도착',
      details: 'KE703 대한항공 직항 탑승. 입국 수속 및 QR 승차권 발권 완료.',
      location: '인천공항 제2터미널',
      transitMode: 'flight',
      transitDuration: '2시간 25분',
      liveTrafficStatus: '정상 운행 (정시 이착륙율 99%)',
      estimatedCostUSD: 150,
      imageUrl:
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    },
    {
      day: 1,
      time: '13:15',
      title: "나리타 익스프레스(N'EX) ➔ 시부야역",
      details: '지정석 지정 탑승. 와이파이 이용 가능 및 캐리어 전용 보관함 지정.',
      location: '나리타 공항 지하 1층',
      transitMode: 'train',
      transitDuration: '1시간 10분',
      liveTrafficStatus: '원활 (지연 없음)',
      estimatedCostUSD: 22,
    },
    {
      day: 1,
      time: '15:00',
      title: '시부야 스카이 전망대 관람 & 카페',
      details: '360도 도쿄 파노라마 전망 및 47층 루프탑 스카이 스테이지 체험.',
      location: '시부야 스크램블 스퀘어 45층',
      transitMode: 'walk',
      transitDuration: '도보 5분',
      liveTrafficStatus: '대기시간 약 10분',
      estimatedCostUSD: 18,
    },
  ],
  2: [
    {
      day: 2,
      time: '10:00',
      title: '긴자 6 & 현대 미술갤러리',
      details: '도쿄 중심가 문화 공간과 최고급 티 하우스 방문.',
      location: '긴자 6Chome',
      transitMode: 'train',
      transitDuration: '15분 (지하철 긴자선)',
      liveTrafficStatus: '지하철 원활',
      estimatedCostUSD: 15,
    },
    {
      day: 2,
      time: '14:00',
      title: '도쿄 타워 미식 레스토랑 & 롯폰기 야경',
      details: '미슐랭 1스타 가이세키 코스 요리 및 도쿄 타워 야간 출사.',
      location: '롯폰기 힐스',
      transitMode: 'taxi',
      transitDuration: '12분',
      liveTrafficStatus: '도로 약간 혼잡 (+3분)',
      estimatedCostUSD: 85,
    },
  ],
  3: [
    {
      day: 3,
      time: '08:30',
      title: '도쿄역 ➔ 교토역 (도카이도 신칸센 노조미호)',
      details: '시속 285km 초고속 이동. 후지산 좌석(E석) 지정 사전 예약완료.',
      location: '도쿄역 14번 승강장',
      transitMode: 'train',
      transitDuration: '2시간 15분',
      liveTrafficStatus: '정상 정시 운행',
      estimatedCostUSD: 95,
    },
    {
      day: 3,
      time: '12:00',
      title: '교토 전통 료칸 체크인 및 온천 휴양',
      details: '아라시야마 대나무 숲 근처 미슐랭 인정 전통 료칸 1박.',
      location: '교토 아라시야마',
      transitMode: 'bus',
      transitDuration: '20분',
      liveTrafficStatus: '버스 관광객 혼잡 (+8분)',
      estimatedCostUSD: 240,
    },
  ],
  4: [
    {
      day: 4,
      time: '09:00',
      title: '아라시야마 치쿠린 산책 & 텐류지 절 탐방',
      details: '고요한 아침 시간 대나무 숲 산책 및 연못 정원 감상.',
      location: '아라시야마',
      transitMode: 'walk',
      transitDuration: '도보 10분',
      liveTrafficStatus: '쾌적함',
      estimatedCostUSD: 10,
    },
    {
      day: 4,
      time: '14:30',
      title: '간사이 국제공항(KIX) ➔ 귀국',
      details: '특급 하루카 열차 이용 후 공항 이동 및 귀국 항공편 탑승.',
      location: '간사이 공항',
      transitMode: 'train',
      transitDuration: '1시간 15분',
      liveTrafficStatus: '원활',
      estimatedCostUSD: 120,
    },
  ],
};
