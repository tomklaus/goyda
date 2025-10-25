import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  basicInfoSchema,
  physicalAttributesSchema,
  preferencesSchema,
  photosSchema,
} from '../utils/validation';
import {
  saveRegistrationData,
  loadRegistrationData,
  clearRegistrationData,
} from '../utils/storage';
import { processPhoto } from '../utils/imageProcessing';
import { UKRAINIAN_CITIES } from '../constants/ukrainianCities';
import {
  ROLE_OPTIONS,
  BODY_TYPE_OPTIONS,
  DATING_GOALS_OPTIONS,
} from '../constants/registration';
import type { OAuthData } from './LoginPage';
import type { User, PhotoObject } from '../types';
import { ChevronLeftIcon } from './icons';

interface ProfileSetupFormProps {
  oauthData: OAuthData;
  onComplete: (userData: Partial<User>) => void;
  onCancel: () => void;
}

type FormStep = 1 | 2 | 3 | 4 | 5;

interface StepData {
  // Step 1: Basic Info
  name?: string;
  birthDate?: string;
  email?: string;
  city?: string;
  actualLocation?: string;
  
  // Step 2: Physical Attributes
  height?: number;
  weight?: number;
  role?: string;
  bodyType?: string;
  
  // Step 3: Preferences
  goals?: string[];
  aboutMe?: string;
  lookingFor?: string;
  
  // Step 4: Photos
  photos?: PhotoObject[];
}

const ProfileSetupForm: React.FC<ProfileSetupFormProps> = ({
  oauthData,
  onComplete,
  onCancel,
}) => {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [formData, setFormData] = useState<StepData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  // Auto-save functionality
  useEffect(() => {
    const savedData = loadRegistrationData();
    if (savedData) {
      setFormData(savedData);
      if (savedData.currentStep) {
        setCurrentStep(savedData.currentStep);
      }
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Object.keys(formData).length > 0) {
        saveRegistrationData({ ...formData, currentStep });
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(interval);
  }, [formData, currentStep]);

  const getSchemaForStep = (step: FormStep) => {
    switch (step) {
      case 1: return basicInfoSchema;
      case 2: return physicalAttributesSchema;
      case 3: return preferencesSchema;
      case 4: return photosSchema;
      default: return null;
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    resolver: currentStep <= 4 ? yupResolver(getSchemaForStep(currentStep)!) : undefined,
    defaultValues: formData,
    mode: 'onChange',
  });

  // Update form values when formData changes or step changes
  useEffect(() => {
    reset(formData);
  }, [currentStep, formData, reset]);

  const handleNext = (data: any) => {
    const updatedData = { ...formData, ...data };
    setFormData(updatedData);
    saveRegistrationData({ ...updatedData, currentStep: currentStep + 1 });
    
    if (currentStep < 5) {
      setCurrentStep((prev) => (prev + 1) as FormStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as FormStep);
    } else {
      onCancel();
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Calculate age from birthDate
      const birthDate = new Date(formData.birthDate!);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      const userData: Partial<User> = {
        oauthProvider: oauthData.provider,
        oauthProviderId: oauthData.providerId,
        email: formData.email!,
        name: formData.name!,
        birthDate: formData.birthDate!,
        age,
        city: formData.city!,
        actualLocation: formData.actualLocation,
        height: formData.height!,
        weight: formData.weight!,
        role: formData.role!,
        bodyType: formData.bodyType,
        goals: formData.goals!.join(','),
        aboutMe: formData.aboutMe,
        lookingFor: formData.lookingFor,
        photos: formData.photos!,
      };

      clearRegistrationData();
      onComplete(userData);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Помилка при створенні профілю. Спробуйте ще раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhotoUpload = async (files: FileList) => {
    setUploadingPhotos(true);
    try {
      const currentPhotos = formData.photos || [];
      const remainingSlots = 6 - currentPhotos.length;
      const filesToProcess = Array.from(files).slice(0, remainingSlots);

      const uploadPromises = filesToProcess.map((file) => processPhoto(file));
      const newPhotos = await Promise.all(uploadPromises);

      const updatedPhotos = [...currentPhotos, ...newPhotos];
      setFormData({ ...formData, photos: updatedPhotos });
      setValue('photos', updatedPhotos);
    } catch (error) {
      console.error('Error uploading photos:', error);
      alert('Помилка при завантаженні фото. Спробуйте ще раз.');
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handlePhotoDelete = (index: number) => {
    const updatedPhotos = formData.photos?.filter((_, i) => i !== index) || [];
    setFormData({ ...formData, photos: updatedPhotos });
    setValue('photos', updatedPhotos);
  };

  const handlePhotoReorder = (fromIndex: number, toIndex: number) => {
    const photos = [...(formData.photos || [])];
    const [moved] = photos.splice(fromIndex, 1);
    photos.splice(toIndex, 0, moved);
    setFormData({ ...formData, photos });
    setValue('photos', photos);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-2 mb-6">
      {[1, 2, 3, 4, 5].map((step) => (
        <div
          key={step}
          className={`h-2 rounded-full transition-all ${
            step === currentStep
              ? 'w-8 bg-primary'
              : step < currentStep
              ? 'w-2 bg-primary'
              : 'w-2 bg-border'
          }`}
        />
      ))}
    </div>
  );

  const renderStep1 = () => (
    <form onSubmit={handleSubmit(handleNext)} className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Основна інформація</h2>

      <div>
        <label className="block text-sm font-medium mb-1">Ім'я *</label>
        <input
          type="text"
          {...register('name')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          placeholder="Введіть ваше ім'я"
          defaultValue={formData.name || oauthData.name}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Дата народження *</label>
        <input
          type="date"
          {...register('birthDate')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          defaultValue={formData.birthDate}
        />
        {errors.birthDate && (
          <p className="text-red-500 text-sm mt-1">{errors.birthDate.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email *</label>
        <input
          type="email"
          {...register('email')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          placeholder="your@email.com"
          defaultValue={formData.email || oauthData.email}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Місто *</label>
        <select
          {...register('city')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          defaultValue={formData.city}
        >
          <option value="">Оберіть місто</option>
          {UKRAINIAN_CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        {errors.city && (
          <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Фактичне місцезнаходження (якщо відрізняється)
        </label>
        <input
          type="text"
          {...register('actualLocation')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          placeholder="Наприклад: Центр міста, Подол"
          defaultValue={formData.actualLocation}
        />
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="button"
          onClick={handleBack}
          className="flex-1 p-3 bg-surface border border-border rounded-lg"
        >
          Назад
        </button>
        <button
          type="submit"
          className="flex-1 p-3 bg-primary text-white rounded-lg font-medium"
        >
          Далі
        </button>
      </div>
    </form>
  );

  const renderStep2 = () => (
    <form onSubmit={handleSubmit(handleNext)} className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Фізичні дані</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Зріст (см) *</label>
          <input
            type="number"
            {...register('height')}
            className="w-full p-3 bg-surface border border-border rounded-lg"
            placeholder="175"
            defaultValue={formData.height}
          />
          {errors.height && (
            <p className="text-red-500 text-sm mt-1">{errors.height.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Вага (кг) *</label>
          <input
            type="number"
            {...register('weight')}
            className="w-full p-3 bg-surface border border-border rounded-lg"
            placeholder="70"
            defaultValue={formData.weight}
          />
          {errors.weight && (
            <p className="text-red-500 text-sm mt-1">{errors.weight.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Роль у сексі *</label>
        <select
          {...register('role')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          defaultValue={formData.role}
        >
          <option value="">Оберіть роль</option>
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.role && (
          <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Тип статури</label>
        <select
          {...register('bodyType')}
          className="w-full p-3 bg-surface border border-border rounded-lg"
          defaultValue={formData.bodyType}
        >
          <option value="">Оберіть тип (необов'язково)</option>
          {BODY_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="button"
          onClick={handleBack}
          className="flex-1 p-3 bg-surface border border-border rounded-lg"
        >
          Назад
        </button>
        <button
          type="submit"
          className="flex-1 p-3 bg-primary text-white rounded-lg font-medium"
        >
          Далі
        </button>
      </div>
    </form>
  );

  const renderStep3 = () => {
    const selectedGoals = watch('goals') || formData.goals || [];

    return (
      <form onSubmit={handleSubmit(handleNext)} className="space-y-4">
        <h2 className="text-2xl font-bold mb-4">Ваші інтереси</h2>

        <div>
          <label className="block text-sm font-medium mb-2">Мета знайомства *</label>
          <div className="space-y-2">
            {DATING_GOALS_OPTIONS.map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  value={option.value}
                  checked={selectedGoals.includes(option.value)}
                  onChange={(e) => {
                    const newGoals = e.target.checked
                      ? [...selectedGoals, option.value]
                      : selectedGoals.filter((g: string) => g !== option.value);
                    setValue('goals', newGoals);
                    setFormData({ ...formData, goals: newGoals });
                  }}
                  className="w-5 h-5"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {errors.goals && (
            <p className="text-red-500 text-sm mt-1">{errors.goals.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Про себе <span className="text-text-secondary">(необов'язково, макс. 500 символів)</span>
          </label>
          <textarea
            {...register('aboutMe')}
            className="w-full p-3 bg-surface border border-border rounded-lg h-24 resize-none"
            placeholder="Розкажіть трохи про себе..."
            maxLength={500}
            defaultValue={formData.aboutMe}
          />
          <p className="text-sm text-text-secondary text-right">
            {watch('aboutMe')?.length || 0} / 500
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Що шукаю <span className="text-text-secondary">(необов'язково, макс. 500 символів)</span>
          </label>
          <textarea
            {...register('lookingFor')}
            className="w-full p-3 bg-surface border border-border rounded-lg h-24 resize-none"
            placeholder="Опишіть, кого ви шукаєте..."
            maxLength={500}
            defaultValue={formData.lookingFor}
          />
          <p className="text-sm text-text-secondary text-right">
            {watch('lookingFor')?.length || 0} / 500
          </p>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex-1 p-3 bg-surface border border-border rounded-lg"
          >
            Назад
          </button>
          <button
            type="submit"
            className="flex-1 p-3 bg-primary text-white rounded-lg font-medium"
          >
            Далі
          </button>
        </div>
      </form>
    );
  };

  const renderStep4 = () => {
    const photos = formData.photos || [];

    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold mb-4">Додайте фото</h2>
        <p className="text-text-secondary">
          Додайте від 1 до 6 фотографій. Перше фото буде вашим аватаром.
        </p>

        <div className="grid grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <div key={index} className="relative aspect-square">
              <img
                src={photo.url}
                alt={`Фото ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
              {index === 0 && (
                <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
                  Аватар
                </div>
              )}
              <button
                type="button"
                onClick={() => handlePhotoDelete(index)}
                className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center"
              >
                ×
              </button>
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => handlePhotoReorder(index, 0)}
                  className="absolute bottom-2 right-2 bg-surface text-xs px-2 py-1 rounded"
                >
                  Зробити аватаром
                </button>
              )}
            </div>
          ))}

          {photos.length < 6 && (
            <label className="aspect-square border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                multiple
                onChange={(e) => e.target.files && handlePhotoUpload(e.target.files)}
                className="hidden"
                disabled={uploadingPhotos}
              />
              <span className="text-4xl text-text-secondary mb-2">+</span>
              <span className="text-sm text-text-secondary">
                {uploadingPhotos ? 'Завантаження...' : 'Додати фото'}
              </span>
            </label>
          )}
        </div>

        {photos.length === 0 && (
          <p className="text-red-500 text-sm">Додайте мінімум 1 фотографію</p>
        )}

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex-1 p-3 bg-surface border border-border rounded-lg"
            disabled={uploadingPhotos}
          >
            Назад
          </button>
          <button
            type="button"
            onClick={() => {
              if (photos.length >= 1) {
                handleNext({ photos });
              }
            }}
            className="flex-1 p-3 bg-primary text-white rounded-lg font-medium disabled:opacity-50"
            disabled={photos.length === 0 || uploadingPhotos}
          >
            Далі
          </button>
        </div>
      </div>
    );
  };

  const renderStep5 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Перевірте дані</h2>

      <div className="space-y-4">
        <div className="bg-surface p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Основна інформація</h3>
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="text-primary text-sm"
            >
              Редагувати
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p><strong>Ім'я:</strong> {formData.name}</p>
            <p><strong>Дата народження:</strong> {formData.birthDate}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Місто:</strong> {formData.city}</p>
            {formData.actualLocation && (
              <p><strong>Фактичне місце:</strong> {formData.actualLocation}</p>
            )}
          </div>
        </div>

        <div className="bg-surface p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Фізичні дані</h3>
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="text-primary text-sm"
            >
              Редагувати
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p><strong>Зріст:</strong> {formData.height} см</p>
            <p><strong>Вага:</strong> {formData.weight} кг</p>
            <p><strong>Роль:</strong> {formData.role}</p>
            {formData.bodyType && <p><strong>Тип статури:</strong> {formData.bodyType}</p>}
          </div>
        </div>

        <div className="bg-surface p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Інтереси</h3>
            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="text-primary text-sm"
            >
              Редагувати
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p><strong>Мета:</strong> {formData.goals?.join(', ')}</p>
            {formData.aboutMe && <p><strong>Про себе:</strong> {formData.aboutMe}</p>}
            {formData.lookingFor && <p><strong>Що шукаю:</strong> {formData.lookingFor}</p>}
          </div>
        </div>

        <div className="bg-surface p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Фотографії ({formData.photos?.length})</h3>
            <button
              type="button"
              onClick={() => setCurrentStep(4)}
              className="text-primary text-sm"
            >
              Редагувати
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {formData.photos?.map((photo, index) => (
              <img
                key={index}
                src={photo.url}
                alt={`Фото ${index + 1}`}
                className="w-full aspect-square object-cover rounded"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="button"
          onClick={handleBack}
          className="flex-1 p-3 bg-surface border border-border rounded-lg"
          disabled={isSubmitting}
        >
          Назад
        </button>
        <button
          type="button"
          onClick={handleFinalSubmit}
          className="flex-1 p-3 bg-primary text-white rounded-lg font-medium disabled:opacity-50"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Створення профілю...' : 'Завершити реєстрацію'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div className="max-w-2xl mx-auto p-4 py-8">
        {renderStepIndicator()}
        
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
        {currentStep === 5 && renderStep5()}
      </div>
    </div>
  );
};

export default ProfileSetupForm;
