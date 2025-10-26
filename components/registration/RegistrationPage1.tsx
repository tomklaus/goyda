import React, { useState, useEffect } from 'react';
import { UKRAINIAN_CITIES } from '../../constants/ukrainianCities';
import { 
  ROLE_OPTIONS, 
  DATING_GOALS_OPTIONS,
  VALIDATION_CONSTRAINTS 
} from '../../constants/extendedRegistration';
import { validateBirthDate } from '../../utils/ageUtils';

interface RegistrationPage1Props {
  initialData?: {
    name?: string;
    birthDate?: string;
    email?: string;
    city?: string;
    actualLocation?: string;
    height?: number;
    weight?: number;
    penisSize?: number;
    role?: string;
    goals?: string[];
  };
  onNext: (data: any) => void;
  onBack?: () => void;
}

const RegistrationPage1: React.FC<RegistrationPage1Props> = ({
  initialData = {},
  onNext,
  onBack,
}) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    birthDate: initialData.birthDate || '',
    email: initialData.email || '',
    city: initialData.city || '',
    actualLocation: initialData.actualLocation || '',
    height: initialData.height || '',
    weight: initialData.weight || '',
    penisSize: initialData.penisSize || '',
    role: initialData.role || '',
    goals: initialData.goals || [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [citySearchTerm, setCitySearchTerm] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  // Filter cities based on search
  const filteredCities = citySearchTerm
    ? UKRAINIAN_CITIES.filter(city =>
        city.toLowerCase().includes(citySearchTerm.toLowerCase())
      )
    : UKRAINIAN_CITIES;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleGoalToggle = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal],
    }));
    // Clear goals error
    if (errors.goals) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.goals;
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Ім\'я обов\'язкове';
    } else if (formData.name.length > VALIDATION_CONSTRAINTS.name.max) {
      newErrors.name = `Максимум ${VALIDATION_CONSTRAINTS.name.max} символів`;
    }

    // Birth date validation
    if (!formData.birthDate) {
      newErrors.birthDate = 'Дата народження обов\'язкова';
    } else {
      const birthDateValidation = validateBirthDate(formData.birthDate);
      if (!birthDateValidation.valid) {
        newErrors.birthDate = birthDateValidation.error!;
      }
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email обов\'язковий';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Невалідний email';
    }

    // City validation
    if (!formData.city) {
      newErrors.city = 'Місто обов\'язкове';
    }

    // Height validation
    const height = Number(formData.height);
    if (!formData.height) {
      newErrors.height = 'Зріст обов\'язковий';
    } else if (
      height < VALIDATION_CONSTRAINTS.height.min ||
      height > VALIDATION_CONSTRAINTS.height.max
    ) {
      newErrors.height = `Зріст: ${VALIDATION_CONSTRAINTS.height.min}-${VALIDATION_CONSTRAINTS.height.max} см`;
    }

    // Weight validation
    const weight = Number(formData.weight);
    if (!formData.weight) {
      newErrors.weight = 'Вага обов\'язкова';
    } else if (
      weight < VALIDATION_CONSTRAINTS.weight.min ||
      weight > VALIDATION_CONSTRAINTS.weight.max
    ) {
      newErrors.weight = `Вага: ${VALIDATION_CONSTRAINTS.weight.min}-${VALIDATION_CONSTRAINTS.weight.max} кг`;
    }

    // Penis size validation
    const penisSize = Number(formData.penisSize);
    if (!formData.penisSize) {
      newErrors.penisSize = 'Розмір обов\'язковий';
    } else if (
      penisSize < VALIDATION_CONSTRAINTS.penisSize.min ||
      penisSize > VALIDATION_CONSTRAINTS.penisSize.max
    ) {
      newErrors.penisSize = `Розмір: ${VALIDATION_CONSTRAINTS.penisSize.min}-${VALIDATION_CONSTRAINTS.penisSize.max} см`;
    }

    // Role validation
    if (!formData.role) {
      newErrors.role = 'Роль обов\'язкова';
    }

    // Goals validation
    if (formData.goals.length === 0) {
      newErrors.goals = 'Оберіть хоча б одну мету';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext({
        ...formData,
        height: Number(formData.height),
        weight: Number(formData.weight),
        penisSize: Number(formData.penisSize),
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-text-primary p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Привіт! Давай знайомитись.</h1>
          <p className="text-text-secondary">
            Це твій перший крок до неймовірних зустрічей. Заповни анкету, 
            і наш алгоритм почне творити магію! ✨
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Як тебе називати? *
            </label>
            <p className="text-xs text-text-secondary mb-2">
              Твоє ім'я або нікнейм, під яким тебе впізнають
            </p>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full p-3 bg-surface border rounded-lg ${
                errors.name ? 'border-red-500' : 'border-border'
              }`}
              placeholder="Введіть ім'я"
              maxLength={VALIDATION_CONSTRAINTS.name.max}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
            <p className="text-xs text-text-secondary text-right mt-1">
              {formData.name.length}/{VALIDATION_CONSTRAINTS.name.max}
            </p>
          </div>

          {/* Birth Date */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Твій день народження? 🎂 *
            </label>
            <p className="text-xs text-text-secondary mb-2">
              У профілі відображається як вік (можна вибрати діапазон в налаштуваннях)
            </p>
            <input
              type="date"
              value={formData.birthDate}
              onChange={(e) => handleInputChange('birthDate', e.target.value)}
              className={`w-full p-3 bg-surface border rounded-lg ${
                errors.birthDate ? 'border-red-500' : 'border-border'
              }`}
            />
            {errors.birthDate && (
              <p className="text-red-500 text-sm mt-1">{errors.birthDate}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`w-full p-3 bg-surface border rounded-lg ${
                errors.email ? 'border-red-500' : 'border-border'
              }`}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* City with search */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Де тебе шукати? *
            </label>
            <p className="text-xs text-text-secondary mb-2">
              Твоє місто допоможе знайти людей поруч
            </p>
            <div className="relative">
              <input
                type="text"
                value={citySearchTerm || formData.city}
                onChange={(e) => {
                  setCitySearchTerm(e.target.value);
                  setShowCityDropdown(true);
                }}
                onFocus={() => setShowCityDropdown(true)}
                className={`w-full p-3 bg-surface border rounded-lg ${
                  errors.city ? 'border-red-500' : 'border-border'
                }`}
                placeholder="Почніть вводити назву міста"
              />
              {showCityDropdown && filteredCities.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-surface border border-border rounded-lg max-h-60 overflow-y-auto">
                  {filteredCities.slice(0, 10).map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        handleInputChange('city', city);
                        setCitySearchTerm('');
                        setShowCityDropdown(false);
                      }}
                      className="w-full text-left p-3 hover:bg-primary hover:bg-opacity-10 transition-colors"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city}</p>
            )}
          </div>

          {/* Actual Location (optional) */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Фактичне місцезнаходження
            </label>
            <p className="text-xs text-text-secondary mb-2">
              Не знайшов? Вибери найближче до тебе, а тут напиши як називається твоє
            </p>
            <input
              type="text"
              value={formData.actualLocation}
              onChange={(e) => handleInputChange('actualLocation', e.target.value)}
              className="w-full p-3 bg-surface border border-border rounded-lg"
              placeholder="Наприклад: Центр міста, Подол"
            />
          </div>

          {/* Physical attributes section */}
          <div className="pt-4 border-t border-border">
            <h3 className="font-semibold mb-2">Трохи про статуру:</h3>
            <p className="text-sm text-text-secondary mb-4">
              Чесність тут — твій найкращий друг. Кожен знайде свого поціновувача!
            </p>

            <div className="grid grid-cols-2 gap-4">
              {/* Height */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Зріст (см) *
                </label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => handleInputChange('height', e.target.value)}
                  className={`w-full p-3 bg-surface border rounded-lg ${
                    errors.height ? 'border-red-500' : 'border-border'
                  }`}
                  placeholder="175"
                  min={VALIDATION_CONSTRAINTS.height.min}
                  max={VALIDATION_CONSTRAINTS.height.max}
                />
                {errors.height && (
                  <p className="text-red-500 text-sm mt-1">{errors.height}</p>
                )}
              </div>

              {/* Weight */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Вага (кг) *
                </label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  className={`w-full p-3 bg-surface border rounded-lg ${
                    errors.weight ? 'border-red-500' : 'border-border'
                  }`}
                  placeholder="70"
                  min={VALIDATION_CONSTRAINTS.weight.min}
                  max={VALIDATION_CONSTRAINTS.weight.max}
                />
                {errors.weight && (
                  <p className="text-red-500 text-sm mt-1">{errors.weight}</p>
                )}
              </div>
            </div>
          </div>

          {/* Penis Size */}
          <div className="pt-4 border-t border-border">
            <h3 className="font-semibold mb-2">Розмір твого скарбу (в см) 🍆 *</h3>
            <p className="text-sm text-text-secondary mb-4">
              Будьмо відвертими — це важливий фільтр для багатьох. 
              Вкажи чесно, щоб уникнути непорозумінь і знайти ідеальний match.
            </p>
            <input
              type="number"
              value={formData.penisSize}
              onChange={(e) => handleInputChange('penisSize', e.target.value)}
              className={`w-full p-3 bg-surface border rounded-lg ${
                errors.penisSize ? 'border-red-500' : 'border-border'
              }`}
              placeholder="Розмір в см"
              min={VALIDATION_CONSTRAINTS.penisSize.min}
              max={VALIDATION_CONSTRAINTS.penisSize.max}
            />
            {errors.penisSize && (
              <p className="text-red-500 text-sm mt-1">{errors.penisSize}</p>
            )}
          </div>

          {/* Sex Role */}
          <div className="pt-4 border-t border-border">
            <label className="block text-sm font-medium mb-2">
              Хто ти в цій грі? 😈 *
            </label>
            <p className="text-sm text-text-secondary mb-3">
              Обери свою домінуючу роль, щоб одразу знайти правильного партнера
            </p>
            <div className="space-y-2">
              {ROLE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center p-3 bg-surface border border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                >
                  <input
                    type="radio"
                    name="role"
                    value={option.value}
                    checked={formData.role === option.value}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className="mr-3"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
            {errors.role && (
              <p className="text-red-500 text-sm mt-2">{errors.role}</p>
            )}
          </div>

          {/* Dating Goals */}
          <div className="pt-4 border-t border-border">
            <label className="block text-sm font-medium mb-2">
              Навіщо ти тут? 🤔 *
            </label>
            <p className="text-sm text-text-secondary mb-3">
              Серйозні стосунки, легкий флірт чи гарячі експерименти? 
              Можна обрати все, що до душі!
            </p>
            <div className="space-y-2">
              {DATING_GOALS_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex items-start p-3 bg-surface border border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={formData.goals.includes(option.value)}
                    onChange={() => handleGoalToggle(option.value)}
                    className="mr-3 mt-0.5"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
            {errors.goals && (
              <p className="text-red-500 text-sm mt-2">{errors.goals}</p>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-6">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex-1 p-3 bg-surface border border-border rounded-lg hover:bg-opacity-80 transition-colors"
              >
                Назад
              </button>
            )}
            <button
              type="submit"
              className="flex-1 p-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-focus transition-colors"
            >
              Далі
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage1;
