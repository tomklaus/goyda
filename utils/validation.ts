import * as yup from 'yup';
import { VALIDATION_CONSTRAINTS, DATING_GOALS_OPTIONS } from '../constants/registration';

/**
 * Calculate age from birth date
 */
export const calculateAge = (birthDate: Date | string): number => {
  const birth = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

/**
 * Validation schema for Step 1: Basic Information
 */
export const basicInfoSchema = yup.object({
  name: yup
    .string()
    .required("Ім'я обов'язкове")
    .min(VALIDATION_CONSTRAINTS.name.min, "Ім'я не може бути порожнім")
    .max(VALIDATION_CONSTRAINTS.name.max, `Ім'я не може бути довшим за ${VALIDATION_CONSTRAINTS.name.max} символів`),
  
  birthDate: yup
    .date()
    .required("Дата народження обов'язкова")
    .max(new Date(), "Дата народження не може бути в майбутньому")
    .test('age-18', 'Вам має бути 18+ років для реєстрації', (value) => {
      if (!value) return false;
      const age = calculateAge(value);
      return age >= VALIDATION_CONSTRAINTS.age.min;
    })
    .test('age-realistic', 'Будь ласка, вкажіть реальну дату народження', (value) => {
      if (!value) return false;
      const age = calculateAge(value);
      return age <= VALIDATION_CONSTRAINTS.age.max;
    }),
  
  email: yup
    .string()
    .required("Email обов'язковий")
    .email("Невірний формат email"),
  
  city: yup
    .string()
    .required("Оберіть місто зі списку"),
  
  actualLocation: yup
    .string()
    .max(100, "Максимум 100 символів")
    .optional(),
});

/**
 * Validation schema for Step 2: Physical Attributes
 */
export const physicalAttributesSchema = yup.object({
  height: yup
    .number()
    .required("Вкажіть зріст")
    .min(VALIDATION_CONSTRAINTS.height.min, `Зріст має бути від ${VALIDATION_CONSTRAINTS.height.min} см`)
    .max(VALIDATION_CONSTRAINTS.height.max, `Зріст має бути до ${VALIDATION_CONSTRAINTS.height.max} см`)
    .integer("Зріст має бути цілим числом"),
  
  weight: yup
    .number()
    .required("Вкажіть вагу")
    .min(VALIDATION_CONSTRAINTS.weight.min, `Вага має бути від ${VALIDATION_CONSTRAINTS.weight.min} кг`)
    .max(VALIDATION_CONSTRAINTS.weight.max, `Вага має бути до ${VALIDATION_CONSTRAINTS.weight.max} кг`)
    .integer("Вага має бути цілим числом"),
  
  role: yup
    .string()
    .required("Оберіть роль у сексі")
    .oneOf(
      ['Актив', 'Уні-актив', 'Уні-пассив', 'Пассив', 'Тільки орал'],
      "Оберіть роль зі списку"
    ),
  
  bodyType: yup
    .string()
    .optional()
    .oneOf(
      ['Худий', 'Спортивний', 'Середній', 'Повний', 'Ведмідь', 'Мускулистий', ''],
      "Оберіть тип тіла зі списку"
    ),
});

/**
 * Validation schema for Step 3: Preferences & Goals
 */
export const preferencesSchema = yup.object({
  goals: yup
    .array()
    .of(yup.string())
    .min(1, "Оберіть принаймні одну ціль знайомства")
    .required("Цілі знайомства обов'язкові"),
  
  about: yup
    .string()
    .max(VALIDATION_CONSTRAINTS.about.max, `Максимум ${VALIDATION_CONSTRAINTS.about.max} символів`)
    .optional(),
  
  lookingFor: yup
    .string()
    .max(VALIDATION_CONSTRAINTS.lookingFor.max, `Максимум ${VALIDATION_CONSTRAINTS.lookingFor.max} символів`)
    .optional(),
});

/**
 * Validation schema for Step 4: Photos
 */
export const photosSchema = yup.object({
  photos: yup
    .array()
    .of(
      yup.object({
        url: yup.string().required(),
        nsfwTags: yup.object({
          neutral: yup.number().required(),
          sexy: yup.number().required(),
          porn: yup.number().required(),
          hentai: yup.number().required(),
          drawing: yup.number().required(),
        }).required(),
        uploadedAt: yup.string().required(),
      })
    )
    .min(VALIDATION_CONSTRAINTS.photos.min, `Додайте принаймні ${VALIDATION_CONSTRAINTS.photos.min} фото`)
    .max(VALIDATION_CONSTRAINTS.photos.max, `Максимум ${VALIDATION_CONSTRAINTS.photos.max} фото`)
    .required("Фото обов'язкові"),
});

/**
 * Combined validation schema for complete registration
 */
export const completeRegistrationSchema = yup.object({
  ...basicInfoSchema.fields,
  ...physicalAttributesSchema.fields,
  ...preferencesSchema.fields,
  ...photosSchema.fields,
});

/**
 * Validate file for photo upload
 */
export const validatePhotoFile = (file: File): { valid: boolean; error?: string } => {
  // Check file size
  if (file.size > VALIDATION_CONSTRAINTS.photos.maxFileSize) {
    return {
      valid: false,
      error: `Файл занадто великий (макс. ${VALIDATION_CONSTRAINTS.photos.maxFileSize / (1024 * 1024)} МБ)`,
    };
  }
  
  // Check file type
  if (!VALIDATION_CONSTRAINTS.photos.allowedFormats.includes(file.type)) {
    return {
      valid: false,
      error: "Підтримуються лише JPG, PNG, WEBP",
    };
  }
  
  return { valid: true };
};

/**
 * Validate if user is 18+ based on birthdate
 */
export const isAgeValid = (birthDate: Date | string): boolean => {
  const age = calculateAge(birthDate);
  return age >= 18;
};

/**
 * Format date for display
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Get character count for textarea
 */
export const getCharacterCount = (text: string, max: number): string => {
  return `${text.length}/${max}`;
};

/**
 * Check if character limit is exceeded
 */
export const isCharacterLimitExceeded = (text: string, max: number): boolean => {
  return text.length > max;
};
