// Registration constants for goyda.men PWA

// Role in sex options
export const ROLE_OPTIONS = [
  { value: 'Актив', label: 'Актив' },
  { value: 'Уні-актив', label: 'Уні-актив' },
  { value: 'Уні-пассив', label: 'Уні-пассив' },
  { value: 'Пассив', label: 'Пассив' },
  { value: 'Тільки орал', label: 'Тільки орал' },
];

// Body type options (optional)
export const BODY_TYPE_OPTIONS = [
  { value: 'Худий', label: 'Худий' },
  { value: 'Спортивний', label: 'Спортивний' },
  { value: 'Середній', label: 'Середній' },
  { value: 'Повний', label: 'Повний' },
  { value: 'Ведмідь', label: 'Ведмідь' },
  { value: 'Мускулистий', label: 'Мускулистий' },
];

// Dating goals options (multi-select)
export const DATING_GOALS_OPTIONS = [
  { value: 'Дружба', label: 'Дружба' },
  { value: 'Романтичні стосунки', label: 'Романтичні стосунки' },
  { value: 'Casual зустрічі', label: 'Casual зустрічі' },
  { value: 'Довгострокові стосунки', label: 'Довгострокові стосунки' },
  { value: 'Networking', label: 'Networking' },
  { value: 'BDSM', label: 'BDSM' },
  { value: 'Чат і спілкування', label: 'Чат і спілкування' },
];

// Validation constraints
export const VALIDATION_CONSTRAINTS = {
  name: {
    min: 1,
    max: 50,
  },
  age: {
    min: 18,
    max: 100,
  },
  height: {
    min: 140,
    max: 220,
  },
  weight: {
    min: 40,
    max: 200,
  },
  about: {
    max: 500,
  },
  lookingFor: {
    max: 500,
  },
  photos: {
    min: 1,
    max: 6,
    maxFileSize: 10 * 1024 * 1024, // 10 MB in bytes
    allowedFormats: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
  },
};

// ImgBB configuration
export const IMGBB_CONFIG = {
  apiKey: 'fa4f01b7aa9bf5e94bfc3a4b30d94f0f',
  uploadUrl: 'https://api.imgbb.com/1/upload',
};

// OAuth providers
export const OAUTH_PROVIDERS = [
  { id: 'google', name: 'Google', color: '#DB4437' },
  { id: 'facebook', name: 'Facebook', color: '#4267B2' },
  { id: 'twitter', name: 'X.com', color: '#000000' },
  { id: 'telegram', name: 'Telegram', color: '#0088CC' },
  { id: 'discord', name: 'Discord', color: '#5865F2' },
];

// Form step titles
export const FORM_STEPS = [
  { id: 1, title: 'Основна інформація', description: 'Ім\'я, дата народження, місто' },
  { id: 2, title: 'Фізичні дані', description: 'Зріст, вага, роль' },
  { id: 3, title: 'Цілі та інтереси', description: 'Чого шукаєте, про себе' },
  { id: 4, title: 'Фотографії', description: 'Додайте мінімум 1 фото' },
  { id: 5, title: 'Перевірка', description: 'Перегляньте дані' },
];

// LocalStorage keys
export const STORAGE_KEYS = {
  registrationData: 'goyda_registration_data',
  registrationTimestamp: 'goyda_registration_timestamp',
  isLoggedIn: 'isLoggedIn',
  currentUser: 'goyda_current_user',
};

// Auto-save interval (30 seconds)
export const AUTO_SAVE_INTERVAL = 30 * 1000;

// Abandoned registration cleanup (7 days)
export const ABANDONED_REGISTRATION_DAYS = 7;
