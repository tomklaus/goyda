// Fix: Create User and Theme type definitions.
export interface User {
  id: number;
  name: string;
  age: number;
  distance: number;
  avatarUrl: string;
  isOnline: boolean;
  photos: string[];
  bio: string;
  about: string;
  lookingFor: string;
  height: number;
  weight: number;
  role: 'Актив' | 'Уні-актив' | 'Уні-пассив' | 'Пассив' | 'Тільки орал';
  bodyType: 'Худий' | 'Спортивний' | 'Середній' | 'Повний' | 'Ведмідь' | 'Мускулистий';
  relationshipStatus: 'Холостий' | 'У відносинах' | 'У відкритих відносинах' | 'Одружений' | 'Все складно';
  interests: string[];
  goals: string[];
  hivStatus: 'Негативний' | 'Позитивний' | 'Не визначений' | 'Волію не говорити';
  alcohol: 'Не вживаю' | 'Соціально' | 'Часто' | 'Волію не говорити';
  smoking: 'Не курю' | 'Соціально' | 'Курю' | 'Волію не говорити';
  languages: string[];
  socials: {
    instagram?: string;
    spotify?: string;
    tiktok?: string;
    telegram?: string;
    email?: string;
    phone?: string;
  };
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
