import React, { useState } from 'react';
import { User } from '../../types';
import { NSFW_BLUR_DEFAULTS } from '../../constants/extendedRegistration';
import './UserSettings.css';

interface UserSettingsProps {
  user: User;
  onSave: (settings: Partial<User>) => Promise<void>;
  onClose: () => void;
}

const UserSettings: React.FC<UserSettingsProps> = ({ user, onSave, onClose }) => {
  const [ageDisplayMode, setAgeDisplayMode] = useState<'exact' | 'range'>(
    user.ageDisplayMode || 'exact'
  );
  const [nsfwBlurEnabled, setNsfwBlurEnabled] = useState<boolean>(
    user.nsfwBlurEnabled ?? NSFW_BLUR_DEFAULTS.enabled
  );
  const [nsfwBlurThreshold, setNsfwBlurThreshold] = useState<number>(
    user.nsfwBlurThreshold ?? NSFW_BLUR_DEFAULTS.threshold
  );
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave({
        ageDisplayMode,
        nsfwBlurEnabled,
        nsfwBlurThreshold,
      });
      onClose();
    } catch (error) {
      console.error('Failed to save settings:', error);
      alert('Помилка збереження налаштувань');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Налаштування</h2>
          <button className="close-button" onClick={onClose} aria-label="Закрити">
            ✕
          </button>
        </div>

        <div className="settings-content">
          {/* Age Display Setting */}
          <div className="setting-section">
            <h3>Відображення віку</h3>
            <p className="setting-description">
              Оберіть, як відображатиметься ваш вік для інших користувачів
            </p>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="ageDisplay"
                  value="exact"
                  checked={ageDisplayMode === 'exact'}
                  onChange={() => setAgeDisplayMode('exact')}
                />
                <div className="radio-content">
                  <span className="radio-label">Точний вік</span>
                  <span className="radio-description">Показувати точну кількість років</span>
                </div>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="ageDisplay"
                  value="range"
                  checked={ageDisplayMode === 'range'}
                  onChange={() => setAgeDisplayMode('range')}
                />
                <div className="radio-content">
                  <span className="radio-label">Діапазон віку</span>
                  <span className="radio-description">
                    Показувати віковий діапазон (напр. 25-30)
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* NSFW Blur Setting */}
          <div className="setting-section">
            <h3>Розмиття NSFW контенту</h3>
            <p className="setting-description">
              Автоматичне розмиття фото з явним сексуальним контентом
            </p>
            <div className="toggle-setting">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={nsfwBlurEnabled}
                  onChange={(e) => setNsfwBlurEnabled(e.target.checked)}
                />
                <span className="toggle-switch"></span>
                <span className="toggle-text">
                  {nsfwBlurEnabled ? 'Увімкнено' : 'Вимкнено'}
                </span>
              </label>
            </div>

            {/* Threshold Slider (only shown when blur is enabled) */}
            {nsfwBlurEnabled && (
              <div className="threshold-setting">
                <label className="slider-label">
                  <span>Поріг розмиття: {nsfwBlurThreshold}%</span>
                  <span className="slider-hint">
                    Нижче = більше фото буде розмито
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={nsfwBlurThreshold}
                  onChange={(e) => setNsfwBlurThreshold(parseInt(e.target.value))}
                  className="threshold-slider"
                />
                <div className="slider-labels">
                  <span>Чутливо (0%)</span>
                  <span>Стандарт (50%)</span>
                  <span>Розслаблено (100%)</span>
                </div>
                <div className="threshold-explanation">
                  <p>
                    <strong>Як це працює:</strong> Фото аналізуються на вміст порнографічного та сексуального контенту.
                    Якщо їх сумарний показник перевищує обраний поріг, фото розмивається автоматично.
                  </p>
                  <ul>
                    <li><strong>0-30%:</strong> Розмиває майже всі відверті фото</li>
                    <li><strong>40-60%:</strong> Збалансований режим (рекомендовано)</li>
                    <li><strong>70-100%:</strong> Розмиває тільки явну порнографію</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="info-box">
            <span className="info-icon">ℹ️</span>
            <p>
              Ці налаштування впливають лише на те, як контент відображається для вас.
              Ваш профіль для інших залишається незмінним згідно з їхніми налаштуваннями.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-footer">
          <button className="cancel-button" onClick={onClose} disabled={isSaving}>
            Скасувати
          </button>
          <button className="save-button" onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Збереження...' : 'Зберегти'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserSettings;
