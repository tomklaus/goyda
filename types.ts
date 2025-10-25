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
  photos: PhotoObject[]; // Array of photo objects with URLs and NSFW tags
  bio: string;
  about: string;
  lookingFor: string;
  height: number;
  weight: number;
  role: 'Актив' | 'Уні-актив' | 'Уні-пассив' | 'Пассив' | 'Тільки орал';
  bodyType?: 'Худий' | 'Спортивний' | 'Середній' | 'Повний' | 'Ведмідь' | 'Мускулистий';
  relationshipStatus: 'Холостий' | 'У відносинах' | 'У відкритих відносинах' | 'Одружений' | 'Все складно';
  interests: string[];
  goals: string[];
  hivStatus?: 'Негативний' | 'Позитивний' | 'Не визначений' | 'Волію не говорити';
  alcohol?: 'Не вживаю' | 'Соціально' | 'Часто' | 'Волію не говорити';
  smoking?: 'Не курю' | 'Соціально' | 'Курю' | 'Волію не говорити';
  languages: string[];
  socials: {
    instagram?: string;
    spotify?: string;
    tiktok?: string;
    telegram?: string;
    email?: string;
    phone?: string;
  };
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
