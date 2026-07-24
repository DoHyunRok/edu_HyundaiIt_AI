export type TransportMode = 'all' | 'flight' | 'train' | 'bus' | 'taxi';

export type StatusType = 'normal' | 'scheduled' | 'delayed' | 'congested';

export interface TransportOption {
  id: string;
  routeKey: string;
  origin: string;
  destination: string;
  mode: 'flight' | 'train' | 'bus' | 'taxi';
  provider: string;
  code: string;
  type: string;
  basePriceUSD: number;
  currentPriceUSD?: number;
  priceKRW: number;
  currentPriceKRW?: number;
  depTime: string;
  arrTime: string;
  duration: string;
  status: string;
  statusType: StatusType;
  delayMinutes: number;
  availableSeats: number;
  gate?: string;
  terminal?: string;
  isBestChoice?: boolean;
  carbonKg: number;
  lastUpdated?: string;
}

export interface LiveIncident {
  id: number;
  text: string;
  severity: 'info' | 'warning' | 'success';
}

export interface RealtimeStatus {
  timestamp: string;
  timeString: string;
  activeAlertsCount: number;
  weatherAlert: string;
  exchangeRates: {
    USD_KRW: number;
    JPY_KRW: number;
    USD_JPY: number;
  };
  liveIncidents: LiveIncident[];
}

export interface SavedTrip {
  id: string;
  period: string;
  title: string;
  imageUrl: string;
  status: 'planning' | 'confirmed' | 'completed';
  statusText: string;
  aspect: 'landscape' | 'square';
}

export interface PaymentMethod {
  id: string;
  name: string;
  detail: string;
  isDefault: boolean;
  type: 'card' | 'applepay' | 'kakaopay';
}

export interface TravelPreference {
  id: string;
  label: string;
  selected: boolean;
}

export interface ItineraryItem {
  day: number;
  time: string;
  title: string;
  details: string;
  location: string;
  transitMode: 'flight' | 'train' | 'bus' | 'taxi' | 'walk';
  transitDuration: string;
  liveTrafficStatus: string;
  estimatedCostUSD: number;
  imageUrl?: string;
}

export type Currency = 'USD' | 'KRW' | 'JPY';
export type MainTab = 'home' | 'trips' | 'search' | 'profile';
