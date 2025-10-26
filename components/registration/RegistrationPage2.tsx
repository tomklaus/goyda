import React, { useState } from 'react';
import { COMMERCIAL_SERVICE_TYPES } from '../../constants/extendedRegistration';

interface RegistrationPage2Props {
  initialData?: {
    commercialServiceType?: 'open' | 'non-commercial' | 'commercial-only';
  };
  onNext: (data: any) => void;
  onBack: () => void;
}

const RegistrationPage2: React.FC<RegistrationPage2Props> = ({
  initialData = {},
  onNext,
  onBack,
}) => {
  const [selectedType, setSelectedType] = useState<string>(
    initialData.commercialServiceType || ''
  );
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedType) {
      setError('Будь ласка, оберіть один з варіантів');
      return;
    }

    onNext({
      commercialServiceType: selectedType,
    });
  };

  const handleSelection = (value: string) => {
    setSelectedType(value);
    setError('');
  };

  return (
    <div className="min-h-screen bg-background text-text-primary p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Твої умови гри</h1>
          <p className="text-lg mb-4">Бізнес чи задоволення? Або все одразу?</p>
          <p className="text-text-secondary">
            Давай визначимо вайб твого профілю, щоб усі одразу розуміли правила гри.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Service Type Options */}
          <div className="space-y-3">
            {COMMERCIAL_SERVICE_TYPES.map((option) => (
              <label
                key={option.value}
                className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedType === option.value
                    ? 'border-primary bg-primary bg-opacity-10'
                    : 'border-border hover:border-primary hover:border-opacity-50'
                }`}
              >
                <div className="flex items-start">
                  <input
                    type="radio"
                    name="serviceType"
                    value={option.value}
                    checked={selectedType === option.value}
                    onChange={(e) => handleSelection(e.target.value)}
                    className="mt-1 mr-3"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-lg mb-1">
                      {option.label}
                    </div>
                    {option.description && (
                      <div className="text-sm text-text-secondary">
                        {option.description}
                      </div>
                    )}
                  </div>
                </div>
              </label>
            ))}
          </div>

          {/* Info Box for Commercial Option */}
          {selectedType === 'commercial-only' && (
            <div className="bg-surface border border-primary rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-2xl mr-3">💲</span>
                <div>
                  <h3 className="font-semibold mb-1">
                    Обереш останній варіант?
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Ми додамо знак 💲 до твого ніку. Це як фейс-контроль для твоїх 
                    повідомлень: проходять лише ті, хто готовий до твоїх умов.
                  </p>
                  <p className="text-sm text-text-secondary mt-2">
                    <strong>Твій вибір — твій комфорт.</strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Info Box for Open Option */}
          {selectedType === 'open' && (
            <div className="bg-surface border border-border rounded-lg p-4">
              <p className="text-sm text-text-secondary">
                Ти відкритий до різних форматів знайомств. На наступній сторінці 
                зможеш вказати деталі комерційних послуг (необов'язково).
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3">
              <p className="text-red-500 text-sm">{error}</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-6">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 p-3 bg-surface border border-border rounded-lg hover:bg-opacity-80 transition-colors"
            >
              Назад
            </button>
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

export default RegistrationPage2;
