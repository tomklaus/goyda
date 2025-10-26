import React, { useState } from 'react';
import type { RegistrationData } from '../../utils/registrationStorage';
import {
  SEXUAL_EXPERIENCE_OPTIONS,
  CONDOM_PREFERENCE_OPTIONS,
  CIRCUMCISION_OPTIONS,
  FAVORITE_POSITIONS_OPTIONS,
  SEX_FREQUENCY_OPTIONS,
  GROUP_SEX_OPTIONS,
  SUBSTANCE_ATTITUDE_OPTIONS,
  FAVORITE_ACTIVITIES_OPTIONS,
  TOYS_ACCESSORIES_OPTIONS,
  LOCATION_PREFERENCES_OPTIONS,
  AFTERCARE_PREFERENCES_OPTIONS,
  FETISHES_OPTIONS,
  BDSM_ROLES_OPTIONS,
} from '../../constants/extendedRegistration';

interface RegistrationPage6Props {
  initialData?: Partial<RegistrationData>;
  onNext: (data: any) => void;
  onBack?: () => void;
  onSkip?: () => void;
}

const RegistrationPage6: React.FC<RegistrationPage6Props> = ({
  initialData = {},
  onNext,
  onBack,
  onSkip,
}) => {
  const [formData, setFormData] = useState({
    experienceLevel: initialData.sexualProfile?.experienceLevel || '',
    condomPreference: initialData.sexualProfile?.condomPreference || '',
    circumcision: initialData.sexualProfile?.circumcision || '',
    favoritePositions: initialData.sexualProfile?.favoritePositions || [],
    sexFrequency: initialData.sexualProfile?.sexFrequency || '',
    groupSex: initialData.sexualProfile?.groupSex || '',
    substanceAttitude: initialData.sexualProfile?.substanceAttitude || '',
    favoriteActivities: initialData.sexualProfile?.favoriteActivities || [],
    toysAccessories: initialData.sexualProfile?.toysAccessories || [],
    locationPreferences: initialData.sexualProfile?.locationPreferences || [],
    aftercarePreferences: initialData.sexualProfile?.aftercarePreferences || [],
    fetishes: initialData.sexualProfile?.fetishes || [],
    bdsmRoles: initialData.sexualProfile?.bdsmRoles || [],
  });

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleMultiSelectToggle = (field: keyof typeof formData, value: string) => {
    const currentValues = formData[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    handleInputChange(field, newValues);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // All fields are optional
    const sexualProfile = Object.fromEntries(
      Object.entries(formData).filter(([_, value]) => {
        if (Array.isArray(value)) return value.length > 0;
        return value !== '';
      })
    );

    onNext({ sexualProfile });
  };

  const handleSkipClick = () => {
    if (onSkip) {
      onSkip();
    } else {
      onNext({ sexualProfile: {} });
    }
  };

  return (
    <div className="registration-page registration-page-6">
      <div className="page-header">
        <h1>🔥 Сексуальний профіль</h1>
        <p className="page-subtitle">
          Деталі твоїх сексуальних уподобань допоможуть знайти сумісних партнерів. Всі поля необов'язкові та конфіденційні.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        {/* Basic Sexual Profile */}
        <section className="form-section">
          <h2>📊 Базова інформація</h2>

          <div className="form-group">
            <label>Рівень досвіду</label>
            <div className="radio-group-vertical">
              {SEXUAL_EXPERIENCE_OPTIONS.map(option => (
                <label key={option.value} className="radio-label">
                  <input
                    type="radio"
                    name="experienceLevel"
                    value={option.value}
                    checked={formData.experienceLevel === option.value}
                    onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Презервативи</label>
            <div className="radio-group-vertical">
              {CONDOM_PREFERENCE_OPTIONS.map(option => (
                <label key={option.value} className="radio-label">
                  <input
                    type="radio"
                    name="condomPreference"
                    value={option.value}
                    checked={formData.condomPreference === option.value}
                    onChange={(e) => handleInputChange('condomPreference', e.target.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Обрізання</label>
            <div className="radio-group-vertical">
              {CIRCUMCISION_OPTIONS.map(option => (
                <label key={option.value} className="radio-label">
                  <input
                    type="radio"
                    name="circumcision"
                    value={option.value}
                    checked={formData.circumcision === option.value}
                    onChange={(e) => handleInputChange('circumcision', e.target.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Бажана частота сексу</label>
            <select
              value={formData.sexFrequency}
              onChange={(e) => handleInputChange('sexFrequency', e.target.value)}
              className="form-select"
            >
              <option value="">Не вказано</option>
              {SEX_FREQUENCY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Груповий секс</label>
            <div className="radio-group-vertical">
              {GROUP_SEX_OPTIONS.map(option => (
                <label key={option.value} className="radio-label">
                  <input
                    type="radio"
                    name="groupSex"
                    value={option.value}
                    checked={formData.groupSex === option.value}
                    onChange={(e) => handleInputChange('groupSex', e.target.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Відношення до речовин під час сексу</label>
            <div className="radio-group-vertical">
              {SUBSTANCE_ATTITUDE_OPTIONS.map(option => (
                <label key={option.value} className="radio-label">
                  <input
                    type="radio"
                    name="substanceAttitude"
                    value={option.value}
                    checked={formData.substanceAttitude === option.value}
                    onChange={(e) => handleInputChange('substanceAttitude', e.target.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Favorite Positions */}
        <section className="form-section">
          <h2>💫 Улюблені пози</h2>
          <p className="section-description">Обери всі пози, які тобі подобаються</p>
          
          <div className="checkbox-group-vertical">
            {FAVORITE_POSITIONS_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.favoritePositions.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('favoritePositions', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.favoritePositions.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.favoritePositions.length}
            </div>
          )}
        </section>

        {/* Favorite Activities */}
        <section className="form-section">
          <h2>❤️ Улюблені активності</h2>
          <p className="section-description">Що тобі найбільше подобається?</p>
          
          <div className="checkbox-group-vertical">
            {FAVORITE_ACTIVITIES_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.favoriteActivities.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('favoriteActivities', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.favoriteActivities.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.favoriteActivities.length}
            </div>
          )}
        </section>

        {/* Toys and Accessories */}
        <section className="form-section">
          <h2>🎁 Іграшки та аксесуари</h2>
          <p className="section-description">Що використовуєш або хочеш спробувати?</p>
          
          <div className="checkbox-group-vertical">
            {TOYS_ACCESSORIES_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.toysAccessories.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('toysAccessories', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.toysAccessories.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.toysAccessories.length}
            </div>
          )}
        </section>

        {/* Location Preferences */}
        <section className="form-section">
          <h2>📍 Переваги локації</h2>
          <p className="section-description">Де тобі комфортно зустрічатися?</p>
          
          <div className="checkbox-group-vertical">
            {LOCATION_PREFERENCES_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.locationPreferences.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('locationPreferences', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.locationPreferences.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.locationPreferences.length}
            </div>
          )}
        </section>

        {/* Aftercare Preferences */}
        <section className="form-section">
          <h2>💆 Aftercare</h2>
          <p className="section-description">Що після сексу?</p>
          
          <div className="checkbox-group-vertical">
            {AFTERCARE_PREFERENCES_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.aftercarePreferences.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('aftercarePreferences', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.aftercarePreferences.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.aftercarePreferences.length}
            </div>
          )}
        </section>

        {/* Fetishes */}
        <section className="form-section">
          <h2>🎭 Фетиші та уподобання</h2>
          <p className="section-description">Що тебе збуджує?</p>
          
          <div className="checkbox-group-vertical">
            {FETISHES_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.fetishes.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('fetishes', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.fetishes.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.fetishes.length}
            </div>
          )}
        </section>

        {/* BDSM Roles */}
        <section className="form-section">
          <h2>⛓️ БДСМ ролі</h2>
          <p className="section-description">Якщо практикуєш БДСМ, обери свої ролі</p>
          
          <div className="checkbox-group-vertical">
            {BDSM_ROLES_OPTIONS.map(option => (
              <label key={option.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.bdsmRoles.includes(option.value)}
                  onChange={() => handleMultiSelectToggle('bdsmRoles', option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {formData.bdsmRoles.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.bdsmRoles.length}
            </div>
          )}
        </section>

        {/* Privacy Notice */}
        <section className="form-section">
          <div className="info-box">
            <div className="info-icon">🔒</div>
            <div className="info-content">
              <strong>Конфіденційність:</strong> Ця інформація видима лише користувачам, які
              увійшли в додаток. Ти можеш будь-коли змінити або приховати ці дані у налаштуваннях
              профілю.
            </div>
          </div>
        </section>

        {/* Navigation buttons */}
        <div className="form-actions">
          {onBack && (
            <button type="button" onClick={onBack} className="btn-secondary">
              ← Назад
            </button>
          )}
          <button type="button" onClick={handleSkipClick} className="btn-skip">
            Пропустити
          </button>
          <button type="submit" className="btn-primary">
            Далі →
          </button>
        </div>
      </form>

      <style jsx>{`
        .page-subtitle {
          color: #666;
          margin-top: 0.5rem;
          line-height: 1.6;
        }

        .section-description {
          color: #666;
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .form-section {
          margin-bottom: 2.5rem;
        }

        .form-section h2 {
          margin-bottom: 1rem;
          color: #333;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #333;
        }

        .form-select {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          background: white;
          cursor: pointer;
          transition: border-color 0.2s;
        }

        .form-select:focus {
          outline: none;
          border-color: #667eea;
        }

        .radio-group-vertical,
        .checkbox-group-vertical {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .radio-label,
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .radio-label:hover,
        .checkbox-label:hover {
          border-color: #667eea;
          background: #f8f9ff;
        }

        .radio-label input[type="radio"],
        .checkbox-label input[type="checkbox"] {
          width: 1.25rem;
          height: 1.25rem;
          cursor: pointer;
          flex-shrink: 0;
        }

        .radio-label input[type="radio"]:checked + span,
        .checkbox-label input[type="checkbox"]:checked + span {
          font-weight: 600;
          color: #667eea;
        }

        .selected-count {
          margin-top: 1rem;
          padding: 0.75rem;
          background: #e3f2fd;
          border-radius: 8px;
          text-align: center;
          font-weight: 600;
          color: #1976d2;
        }

        .info-box {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: #e3f2fd;
          border-left: 4px solid #2196f3;
          border-radius: 8px;
        }

        .info-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .info-content {
          flex: 1;
          line-height: 1.6;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-secondary,
        .btn-skip,
        .btn-primary {
          padding: 0.75rem 2rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }

        .btn-secondary {
          background: #e0e0e0;
          color: #333;
        }

        .btn-secondary:hover {
          background: #d0d0d0;
        }

        .btn-skip {
          background: #f5f5f5;
          color: #666;
          margin-left: auto;
        }

        .btn-skip:hover {
          background: #e0e0e0;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        @media (max-width: 768px) {
          .form-actions {
            flex-direction: column;
          }

          .btn-skip {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default RegistrationPage6;
