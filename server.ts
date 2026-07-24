import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client lazily / safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Simulated real-time traffic data store with dynamic variance
const REALTIME_ROUTES_DB = [
  {
    id: 'ke703-icn-nrt',
    routeKey: 'ICN-NRT',
    origin: '서울 (ICN)',
    destination: '도쿄 (NRT)',
    mode: 'flight',
    provider: 'KOREAN AIR',
    code: 'KE703',
    type: '직항',
    basePriceUSD: 150,
    priceKRW: 205000,
    depTime: '10:10',
    arrTime: '12:35',
    duration: '2h 25m',
    status: '정상 운행',
    statusType: 'normal', // normal, scheduled, delayed, congested
    delayMinutes: 0,
    availableSeats: 14,
    gate: '112',
    terminal: 'T2',
    isBestChoice: true,
    carbonKg: 145,
  },
  {
    id: 'mm602-icn-nrt',
    routeKey: 'ICN-NRT',
    origin: '서울 (ICN)',
    destination: '도쿄 (NRT)',
    mode: 'flight',
    provider: 'PEACH AVIATION',
    code: 'MM602',
    type: '직항',
    basePriceUSD: 112,
    priceKRW: 153000,
    depTime: '07:30',
    arrTime: '10:00',
    duration: '2h 30m',
    status: '정상 운행',
    statusType: 'normal',
    delayMinutes: 0,
    availableSeats: 6,
    gate: '104',
    terminal: 'T1',
    isBestChoice: false,
    carbonKg: 150,
  },
  {
    id: 'jl92-icn-hnd',
    routeKey: 'ICN-HND',
    origin: '서울 (GMP)',
    destination: '도쿄 (HND)',
    mode: 'flight',
    provider: 'JAPAN AIRLINES',
    code: 'JL092',
    type: '직항',
    basePriceUSD: 210,
    priceKRW: 288000,
    depTime: '12:05',
    arrTime: '14:20',
    duration: '2h 15m',
    status: '정상 운행',
    statusType: 'normal',
    delayMinutes: 0,
    availableSeats: 22,
    gate: '38',
    terminal: '국제선',
    isBestChoice: false,
    carbonKg: 138,
  },
  {
    id: 'railpass-seoul-tokyo',
    routeKey: 'ICN-NRT',
    origin: '서울 (SEOUL)',
    destination: '도쿄 (TOKYO)',
    mode: 'train',
    provider: '레일 패스 환승',
    code: 'JR-FERRY-KTX',
    type: '2회 환승 (버스 + 페리 + 기차)',
    basePriceUSD: 98,
    priceKRW: 134000,
    depTime: '21:00',
    arrTime: '11:45+1',
    duration: '14h 45m',
    status: '예정됨',
    statusType: 'scheduled',
    delayMinutes: 5,
    availableSeats: 40,
    isBestChoice: false,
    carbonKg: 42,
  },
  {
    id: 'bus-express-tokyo',
    routeKey: 'ICN-NRT',
    origin: '나리타 공항',
    destination: '도쿄역 센트럴',
    mode: 'bus',
    provider: '도쿄 셔틀 고속버스',
    code: 'TYO-BUS-101',
    type: '직행 고속',
    basePriceUSD: 24,
    priceKRW: 33000,
    depTime: '13:00',
    arrTime: '14:15',
    duration: '1h 15m',
    status: '지연 (사고 12분)',
    statusType: 'delayed',
    delayMinutes: 12,
    availableSeats: 8,
    isBestChoice: false,
    carbonKg: 18,
  },
  {
    id: 'taxi-express-tokyo',
    routeKey: 'ICN-NRT',
    origin: '하네다 공항',
    destination: '신주쿠 스카이',
    mode: 'taxi',
    provider: '도쿄 스마트 택시',
    code: 'JAP-TAXI-VIP',
    type: '단독 프리미엄',
    basePriceUSD: 85,
    priceKRW: 116000,
    depTime: '실시간 배차',
    arrTime: '45분 소요',
    duration: '0h 45m',
    status: '혼잡 (할증 15%)',
    statusType: 'congested',
    delayMinutes: 8,
    availableSeats: 4,
    isBestChoice: false,
    carbonKg: 35,
  },
];

// Real-time ticker status mock generator
function generateLiveStatus() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('ko-KR', { hour12: false });
  return {
    timestamp: now.toISOString(),
    timeString,
    activeAlertsCount: 3,
    weatherAlert: '도쿄 하네다 공항 주변 미세 풍향 변화 (정상 이착륙 중)',
    exchangeRates: {
      USD_KRW: 1368.5,
      JPY_KRW: 912.4,
      USD_JPY: 150.0,
    },
    liveIncidents: [
      { id: 1, text: 'KE703 인천 공항 탑승구 112 오픈 (정시 출발)', severity: 'info' },
      { id: 2, text: '도쿄 수도고속도로 신주쿠선 출근길 체증 (소요시간 +10분)', severity: 'warning' },
      { id: 3, text: 'JR 야마노테선 전구간 정상 정시 운행율 99.8%', severity: 'success' },
    ],
  };
}

// Health API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Realtime Traffic Ticker & Weather/Exchange Info
app.get('/api/realtime-status', (req, res) => {
  res.json(generateLiveStatus());
});

// Live Transport Options with dynamic price / time calculation
app.get('/api/routes/search', (req, res) => {
  const { origin = '서울', destination = '도쿄', mode = 'all', sort = 'cheapest' } = req.query;

  // Simulate small real-time dynamic variations in price/time to reflect real live updates
  const updatedRoutes = REALTIME_ROUTES_DB.map((route) => {
    // Dynamic price change by ±$2 to show live market fluctuation
    const priceFluc = Math.floor(Math.random() * 5) - 2;
    const currentPriceUSD = Math.max(20, route.basePriceUSD + priceFluc);
    const currentPriceKRW = Math.round(currentPriceUSD * 1368.5);

    return {
      ...route,
      currentPriceUSD,
      currentPriceKRW,
      lastUpdated: new Date().toLocaleTimeString('ko-KR'),
    };
  });

  let filtered = updatedRoutes;
  if (mode !== 'all') {
    filtered = filtered.filter((r) => r.mode === mode);
  }

  if (sort === 'cheapest') {
    filtered.sort((a, b) => a.currentPriceUSD - b.currentPriceUSD);
  } else if (sort === 'fastest') {
    // Convert duration to minutes
    const parseMins = (durStr: string) => {
      const match = durStr.match(/(\d+)h\s*(\d+)m/);
      if (match) return parseInt(match[1]) * 60 + parseInt(match[2]);
      return 999;
    };
    filtered.sort((a, b) => parseMins(a.duration) - parseMins(b.duration));
  }

  res.json({
    origin,
    destination,
    queryTime: new Date().toISOString(),
    totalCount: filtered.length,
    results: filtered,
  });
});

// Server-side Gemini Route Optimizer & Custom Travel Planning
app.post('/api/ai/optimize-route', async (req, res) => {
  try {
    const { origin, destination, dates, travelStyle, mode } = req.body;

    const gemini = getGeminiClient();
    if (!gemini) {
      // Fallback structured smart response if no API key present
      return res.json({
        success: true,
        source: 'smart-fallback',
        recommendation: {
          recommendedRoute: `${origin || '서울'} ➔ ${destination || '도쿄'} 최적 경로: KOREAN AIR KE703 (10:10 출발)`,
          estimatedCostUSD: 150,
          estimatedTime: '2시간 25분',
          trafficAdvice: '오전 8시 인천공항 도착 시 보안검색대 대기시간 약 15분 소요. 정시 이착륙율 98%로 가장 안정적인 선택입니다.',
          weatherCondition: '도쿄 맑음 (18°C), 여행하기 최적인 온화한 날씨입니다.',
          recommendedDayItinerary: [
            { day: 1, title: '도쿄 입국 & 시부야 탐방', details: '하네다/나리타 도착 후 고속철도 이동, 시부야 스카이 야경 관람 및 레스토랑' },
            { day: 2, title: '긴자 미술관 & 미식 투어', details: '긴자 6 빌딩 현대미술 전시, 정통 초밥 클래스' },
            { day: 3, title: '교토 신칸센 이동 및 휴양', details: '신칸센 노조미호 (2시간 15분) 타고 교토 이동 후 료칸 체크인' },
            { day: 4, title: '아라시야마 대나무 숲 & 귀국', details: '오전 산책 후 Kansai/Tokyo 공항으로 귀국' },
          ],
        },
      });
    }

    const prompt = `You are VOYAGE's premium AI travel concierge. Provide a real-time transit analysis and travel optimization in Korean.
Details:
- Departure: ${origin || '서울'}
- Destination: ${destination || '도쿄'}
- Travel Dates: ${dates || '10월 24일 ~ 10월 30일'}
- User Preferences: ${travelStyle ? travelStyle.join(', ') : '맛집, 역사, 액티비티'}
- Preferred Mode: ${mode || '항공 및 기차'}

Return a JSON object with this exact key structure:
{
  "recommendedRoute": "short summary of best transit route",
  "estimatedCostUSD": number,
  "estimatedTime": "duration string e.g. 2시간 25분",
  "trafficAdvice": "specific real-time traffic and congestion tips",
  "weatherCondition": "weather info for destination",
  "recommendedDayItinerary": [
    { "day": 1, "title": "Day 1 Title", "details": "Day 1 details" },
    { "day": 2, "title": "Day 2 Title", "details": "Day 2 details" },
    { "day": 3, "title": "Day 3 Title", "details": "Day 3 details" },
    { "day": 4, "title": "Day 4 Title", "details": "Day 4 details" }
  ]
}`;

    const response = await gemini.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text || '';
    const parsedData = JSON.parse(responseText);

    return res.json({
      success: true,
      source: 'gemini-3.6-flash',
      recommendation: parsedData,
    });
  } catch (error: any) {
    console.error('Gemini Optimization Error:', error);
    res.status(500).json({
      error: 'Failed to generate AI route recommendation',
      message: error.message,
    });
  }
});

// Vite / Static setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[VOYAGE Server] running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
