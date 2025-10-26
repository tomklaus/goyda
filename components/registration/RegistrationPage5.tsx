import React, { useState } from 'react';
import type { RegistrationData } from '../../utils/registrationStorage';

interface RegistrationPage5Props {
  initialData?: Partial<RegistrationData>;
  onNext: (data: any) => void;
  onBack?: () => void;
  onSkip?: () => void;
}

const RegistrationPage5: React.FC<RegistrationPage5Props> = ({
  initialData = {},
  onNext,
  onBack,
  onSkip,
}) => {
  const [formData, setFormData] = useState({
    instagram: initialData.socials?.instagram || '',
    spotify: initialData.socials?.spotify || '',
    tiktok: initialData.socials?.tiktok || '',
    telegram: initialData.socials?.telegram || '',
    twitter: initialData.socials?.twitter || '',
    email: initialData.socials?.email || '',
    phone: initialData.socials?.phone || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    // Ukrainian phone format: +380XXXXXXXXX or 0XXXXXXXXX
    const phoneRegex = /^(\+380|0)[0-9]{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Email validation (if provided)
    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Невалідна адреса електронної пошти';
    }

    // Phone validation (if provided)
    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Невалідний номер телефону. Формат: +380XXXXXXXXX або 0XXXXXXXXX';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Only include non-empty values
    const socials = Object.fromEntries(
      Object.entries(formData).filter(([_, value]) => value.trim() !== '')
    );

    onNext({ socials });
  };

  const handleSkipClick = () => {
    if (onSkip) {
      onSkip();
    } else {
      onNext({ socials: {} });
    }
  };

  return (
    <div className="registration-page registration-page-5">
      <div className="page-header">
        <h1>🔗 Соціальні мережі та контакти</h1>
        <p className="page-subtitle">
          Додай свої соціальні мережі, щоб люди могли дізнатися про тебе більше. Всі поля необов'язкові.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <section className="form-section">
          <h2>📱 Соціальні мережі</h2>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">📷</span>
              Instagram
            </label>
            <div className="input-wrapper">
              <span className="input-prefix">@</span>
              <input
                type="text"
                value={formData.instagram}
                onChange={(e) => handleInputChange('instagram', e.target.value)}
                placeholder="username"
                maxLength={30}
                className="form-input with-prefix"
              />
            </div>
            <p className="field-hint">Твій нікнейм в Instagram без @</p>
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">🎵</span>
              Spotify
            </label>
            <input
              type="text"
              value={formData.spotify}
              onChange={(e) => handleInputChange('spotify', e.target.value)}
              placeholder="https://open.spotify.com/user/username"
              maxLength={200}
              className="form-input"
            />
            <p className="field-hint">Посилання на твій профіль Spotify</p>
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">🎬</span>
              TikTok
            </label>
            <div className="input-wrapper">
              <span className="input-prefix">@</span>
              <input
                type="text"
                value={formData.tiktok}
                onChange={(e) => handleInputChange('tiktok', e.target.value)}
                placeholder="username"
                maxLength={24}
                className="form-input with-prefix"
              />
            </div>
            <p className="field-hint">Твій нікнейм в TikTok без @</p>
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">✈️</span>
              Telegram
            </label>
            <div className="input-wrapper">
              <span className="input-prefix">@</span>
              <input
                type="text"
                value={formData.telegram}
                onChange={(e) => handleInputChange('telegram', e.target.value)}
                placeholder="username"
                maxLength={32}
                className="form-input with-prefix"
              />
            </div>
            <p className="field-hint">Твій нікнейм в Telegram без @</p>
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">𝕏</span>
              X (Twitter)
            </label>
            <div className="input-wrapper">
              <span className="input-prefix">@</span>
              <input
                type="text"
                value={formData.twitter}
                onChange={(e) => handleInputChange('twitter', e.target.value)}
                placeholder="username"
                maxLength={15}
                className="form-input with-prefix"
              />
            </div>
            <p className="field-hint">Твій нікнейм в X (Twitter) без @</p>
          </div>
        </section>

        <section className="form-section">
          <h2>📧 Прямі контакти</h2>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">📧</span>
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="example@email.com"
              maxLength={100}
              className="form-input"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
            <p className="field-hint">Електронна адреса для зв'язку</p>
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">📱</span>
              Телефон
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+380XXXXXXXXX"
              maxLength={20}
              className="form-input"
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
            <p className="field-hint">Номер телефону для зв'язку</p>
          </div>
        </section>

        <section className="form-section">
          <div className="info-box">
            <div className="info-icon">ℹ️</div>
            <div className="info-content">
              <strong>Конфіденційність:</strong> Твої контакти будуть видимі лише тим, з ким ти
              вирішиш поділитися. Ніхто не зможе побачити їх без твого дозволу.
            </div>
          </div>
        </section>

        <section className="form-section">
          <div className="warning-box">
            <div className="warning-icon">⚠️</div>
            <div className="warning-content">
              <strong>Важлива порада:</strong> Будь обережним при публікації особистих контактів.
              Рекомендуємо спочатку поспілкуватися в чаті додатка, перш ніж ділитися номером
              телефону чи іншими особистими даними.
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

        .form-section {
          margin-bottom: 2rem;
        }

        .form-section h2 {
          margin-bottom: 1.5rem;
          color: #333;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .input-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #333;
        }

        .label-icon {
          font-size: 1.25rem;
        }

        .input-wrapper {
          display: flex;
          align-items: center;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          overflow: hidden;
          transition: border-color 0.2s;
        }

        .input-wrapper:focus-within {
          border-color: #667eea;
        }

        .input-prefix {
          background: #f5f5f5;
          padding: 0.75rem 1rem;
          color: #666;
          font-weight: 600;
          border-right: 2px solid #e0e0e0;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.2s;
        }

        .form-input.with-prefix {
          border: none;
          flex: 1;
        }

        .form-input:focus {
          outline: none;
          border-color: #667eea;
        }

        .form-input.with-prefix:focus {
          outline: none;
        }

        .field-hint {
          margin-top: 0.25rem;
          font-size: 0.875rem;
          color: #999;
        }

        .error-message {
          display: block;
          margin-top: 0.25rem;
          color: #f44336;
          font-size: 0.875rem;
        }

        .info-box,
        .warning-box {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          border-radius: 8px;
        }

        .info-box {
          background: #e3f2fd;
          border-left: 4px solid #2196f3;
        }

        .warning-box {
          background: #fff3e0;
          border-left: 4px solid #ff9800;
        }

        .info-icon,
        .warning-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .info-content,
        .warning-content {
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

export default RegistrationPage5;
