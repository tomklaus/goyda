// User and Theme type definitions for goyda.men PWA

export interface PhotoObject {
  url: string;
  nsfwTags: {
    neutral: number;
    sexy: number;
    porn: number;
    hentai: number;
    drawing: number;
  };
  uploadedAt: string;
  gallery: 'public' | 'private'; // Gallery type
}

export interface PrivateGalleryAccessRequest {
  status: 'pending' | 'granted' | 'denied';
  requestedAt: string; // ISO timestamp
  respondedAt: string | null; // ISO timestamp or null
}

export interface PrivateGalleryAccess {
  [userId: string]: PrivateGalleryAccessRequest;
}

export interface CommercialSettings {
  formats?: string[]; // Service formats
  role?: string; // Role in sex for commercial
  locationFormats?: string[]; // incall, outcall, online
  geography?: string[]; // Coverage area
  availabilitySchedule?: string[];
  minNoticeHours?: number;
  minDurationMinutes?: number;
  conditions?: string[];
  protection?: string[];
  stiTestDate?: string; // YYYY-MM format
  photoConsent?: string;
  boundaries?: string; // Text description
  comfortRequirements?: string; // Text description
  rate1hr?: number; // UAH
  rate2hr?: number; // UAH
  rateNight?: number; // UAH
  outcallFee?: number; // UAH
  cancellationFee?: number; // UAH
  paymentMethods?: string[];
  transportCosts?: string;
}

export interface SexualProfile {
  experienceLevel?: string;
  condomPreference?: string;
  circumcision?: string;
  favoritePositions?: string[];
  frequencyPreference?: string;
  groupSexPreference?: string;
  substanceAttitude?: string;
  favoriteActivities?: string[];
  toysAccessories?: string[];
  locationPreferences?: string[];
  aftercarePreferences?: string[];
  fetishes?: string[];
  bdsmRoles?: string[];
}

export interface User {
  id: number;
  userId: string; // Public unique ID (10 random letters)
  oauthProvider: 'google' | 'facebook' | 'twitter' | 'telegram' | 'discord';
  oauthProviderId: string;
  email: string;
  city: string; // Selected from dropdown
  actualLocation?: string; // User's actual town if not in city list
  name: string;
  age: number;
  birthDate: string; // ISO date string
  distance: number;
  avatarUrl: string;
  isOnline: boolean;
  photos: PhotoObject[]; // Public gallery photos
  privatePhotos?: PhotoObject[]; // Private gallery photos (0-6)
  privateGalleryAccess?: PrivateGalleryAccess; // Access control for private gallery
  bio: string;
  about: string;
  lookingFor: string;
  height: number;
  weight: number;
  penisSize?: number; // In centimeters
  role: 'Актив' | 'Уні-актив' | 'Універсал' | 'Уні-пасив' | 'Пасив' | 'Тільки орал' | 'Секс не цікавить';
  bodyType?: 'Худий (Skinny)' | 'Стрункий / Підтягнутий (Slim / Toned)' | 'Спортивний (Athletic)' | 'Мускулистий (Muscular)' | 'Середній (Average)' | 'Кремезний / Збитий (Stocky / Husky)' | 'Повний / Ведмідь (Chubby / Bear)';
  relationshipStatus?: 'Вільний' | 'У стосунках' | 'У вільних стосунках' | 'У шлюбі / У цивільному партнерстві' | 'Розлучений';
  interests: string[];
  goals: string[];
  hivStatus?: 'Негативний' | 'Негативний (на PrEP)' | 'Позитивний (невизначуване навантаження, U=U)' | 'Позитивний' | 'Не знаю / Нещодавно не тестувався';
  alcohol?: 'Зовсім не вживаю' | 'Соціально / В компанії' | 'Лише по вихідних' | 'Часто';
  smoking?: 'Не курю і не люблю дим' | 'Не курю, але ставлюся нейтрально' | 'Іноді в компанії' | 'Курю сигарети регулярно' | 'Вейп / IQOS / Glo' | 'Тільки кальян' | 'Вживаю канабіс / 420 friendly' | 'Кидаю курити';
  languages: string[];
  socials: {
    instagram?: string;
    spotify?: string;
    tiktok?: string;
    telegram?: string;
    twitter?: string; // x.com
    email?: string;
    phone?: string;
  };
  // Commercial services
  commercialServiceType?: 'open' | 'non-commercial' | 'commercial-only';
  commercialSettings?: CommercialSettings;
  // Sexual profile
  sexualProfile?: SexualProfile;
  // Display preferences
  ageDisplayMode?: 'exact' | 'range'; // Default: exact
  nsfwBlurEnabled?: boolean; // Default: true
  nsfwBlurThreshold?: number; // Default: 50 (percentage)
  createdAt?: string;
  updatedAt?: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    'primary': string;
    'primary-focus': string;
    'surface': string;
    'background': string;
    'border': string;
    'text-primary': string;
    'text-secondary': string;
  };
}
