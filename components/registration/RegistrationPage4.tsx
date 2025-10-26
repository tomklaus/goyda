import React, { useState } from 'react';
import type { RegistrationData } from '../../utils/registrationStorage';
import {
  BODY_TYPE_OPTIONS,
  RELATIONSHIP_STATUS_OPTIONS,
  INTERESTS_CATEGORIES,
  HIV_STATUS_OPTIONS,
  ALCOHOL_OPTIONS,
  SMOKING_OPTIONS,
  LANGUAGE_OPTIONS,
} from '../../constants/extendedRegistration';

interface RegistrationPage4Props {
  initialData?: Partial<RegistrationData>;
  onNext: (data: any) => void;
  onBack?: () => void;
  onSkip?: () => void;
}

const RegistrationPage4: React.FC<RegistrationPage4Props> = ({
  initialData = {},
  onNext,
  onBack,
  onSkip,
}) => {
  const [formData, setFormData] = useState({
    about: initialData.about || '',
    lookingFor: initialData.lookingFor || '',
    bodyType: initialData.bodyType || '',
    relationshipStatus: initialData.relationshipStatus || '',
    interests: initialData.interests || [],
    hivStatus: initialData.hivStatus || '',
    alcohol: initialData.alcohol || '',
    smoking: initialData.smoking || '',
    languages: initialData.languages || [],
    customLanguage: '',
  });

  const [showCustomLanguage, setShowCustomLanguage] = useState(
    formData.languages.some(lang => !LANGUAGE_OPTIONS.map(o => o.value).includes(lang))
  );

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleInterestToggle = (tag: string) => {
    const newInterests = formData.interests.includes(tag)
      ? formData.interests.filter(t => t !== tag)
      : [...formData.interests, tag];
    handleInputChange('interests', newInterests);
  };

  const handleLanguageToggle = (lang: string) => {
    if (lang === 'Інша') {
      setShowCustomLanguage(!showCustomLanguage);
      if (showCustomLanguage) {
        // Remove custom language
        const newLanguages = formData.languages.filter(l =>
          LANGUAGE_OPTIONS.map(o => o.value).includes(l)
        );
        handleInputChange('languages', newLanguages);
        handleInputChange('customLanguage', '');
      }
      return;
    }

    const newLanguages = formData.languages.includes(lang)
      ? formData.languages.filter(l => l !== lang)
      : [...formData.languages, lang];
    handleInputChange('languages', newLanguages);
  };

  const handleAddCustomLanguage = () => {
    if (formData.customLanguage.trim()) {
      const newLanguages = [...formData.languages, formData.customLanguage.trim()];
      handleInputChange('languages', newLanguages);
      handleInputChange('customLanguage', '');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // All fields are optional, so no validation needed
    const dataToSubmit = {
      about: formData.about,
      lookingFor: formData.lookingFor,
      bodyType: formData.bodyType,
      relationshipStatus: formData.relationshipStatus,
      interests: formData.interests,
      hivStatus: formData.hivStatus,
      alcohol: formData.alcohol,
      smoking: formData.smoking,
      languages: formData.languages,
    };

    onNext(dataToSubmit);
  };

  const handleSkipClick = () => {
    if (onSkip) {
      onSkip();
    } else {
      // If no skip handler, just go next with empty data
      onNext({});
    }
  };

  return (
    <div className="registration-page registration-page-4">
      <div className="page-header">
        <h1>✨ Про мене</h1>
        <p className="page-subtitle">
          Розкажи більше про себе. Всі поля необов'язкові — заповнюй те, чим хочеш поділитися.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        {/* About Me */}
        <section className="form-section">
          <h2>📝 Про мене</h2>
          <div className="form-group">
            <label>Розкажи про себе</label>
            <textarea
              value={formData.about}
              onChange={(e) => handleInputChange('about', e.target.value)}
              placeholder="Хто ти, чим захоплюєшся, що любиш робити у вільний час..."
              maxLength={1000}
              rows={6}
              className="form-textarea"
            />
            <div className="character-counter">
              {formData.about.length} / 1000
            </div>
          </div>
        </section>

        {/* Looking For */}
        <section className="form-section">
          <h2>🔍 Кого шукаю</h2>
          <div className="form-group">
            <label>Опиши свого ідеального партнера</label>
            <textarea
              value={formData.lookingFor}
              onChange={(e) => handleInputChange('lookingFor', e.target.value)}
              placeholder="Які якості важливі, що подобається, з ким хочеш познайомитися..."
              maxLength={1000}
              rows={6}
              className="form-textarea"
            />
            <div className="character-counter">
              {formData.lookingFor.length} / 1000
            </div>
          </div>
        </section>

        {/* Physical and Lifestyle */}
        <section className="form-section">
          <h2>🏃 Фізичні дані та стиль життя</h2>
          
          <div className="form-group">
            <label>Тип тілобудови</label>
            <select
              value={formData.bodyType}
              onChange={(e) => handleInputChange('bodyType', e.target.value)}
              className="form-select"
            >
              <option value="">Не вказано</option>
              {BODY_TYPE_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Статус стосунків</label>
            <select
              value={formData.relationshipStatus}
              onChange={(e) => handleInputChange('relationshipStatus', e.target.value)}
              className="form-select"
            >
              <option value="">Не вказано</option>
              {RELATIONSHIP_STATUS_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>ВІЛ-статус</label>
            <select
              value={formData.hivStatus}
              onChange={(e) => handleInputChange('hivStatus', e.target.value)}
              className="form-select"
            >
              <option value="">Не вказано</option>
              {HIV_STATUS_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Алкоголь</label>
            <select
              value={formData.alcohol}
              onChange={(e) => handleInputChange('alcohol', e.target.value)}
              className="form-select"
            >
              <option value="">Не вказано</option>
              {ALCOHOL_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Куріння</label>
            <select
              value={formData.smoking}
              onChange={(e) => handleInputChange('smoking', e.target.value)}
              className="form-select"
            >
              <option value="">Не вказано</option>
              {SMOKING_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Interests and Hobbies */}
        <section className="form-section">
          <h2>🎯 Інтереси та хобі</h2>
          <p className="section-description">
            Обери теги, які тебе характеризують. Це допоможе знайти спільні теми для розмов.
          </p>

          <div className="interests-container">
            {INTERESTS_CATEGORIES.map(category => (
              <div key={category.title} className="interest-category">
                <h3 className="category-title">
                  <span className="category-emoji">{category.emoji}</span>
                  {category.title}
                </h3>
                <div className="tag-grid">
                  {category.tags.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      className={`tag-button ${formData.interests.includes(tag) ? 'selected' : ''}`}
                      onClick={() => handleInterestToggle(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {formData.interests.length > 0 && (
            <div className="selected-count">
              Обрано: {formData.interests.length} {formData.interests.length === 1 ? 'інтерес' : 'інтересів'}
            </div>
          )}
        </section>

        {/* Languages */}
        <section className="form-section">
          <h2>🌍 Мови</h2>
          <p className="section-description">
            Які мови ти знаєш?
          </p>

          <div className="checkbox-grid">
            {LANGUAGE_OPTIONS.map(lang => (
              <label key={lang.value} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={
                    lang.value === 'Інша'
                      ? showCustomLanguage
                      : formData.languages.includes(lang.value)
                  }
                  onChange={() => handleLanguageToggle(lang.value)}
                />
                <span>{lang.label}</span>
              </label>
            ))}
          </div>

          {showCustomLanguage && (
            <div className="form-group custom-language">
              <label>Інша мова</label>
              <div className="input-with-button">
                <input
                  type="text"
                  value={formData.customLanguage}
                  onChange={(e) => handleInputChange('customLanguage', e.target.value)}
                  placeholder="Введи назву мови"
                  maxLength={50}
                  className="form-input"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomLanguage();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddCustomLanguage}
                  className="btn-add"
                  disabled={!formData.customLanguage.trim()}
                >
                  Додати
                </button>
              </div>
            </div>
          )}

          {formData.languages.length > 0 && (
            <div className="selected-languages">
              {formData.languages.map((lang, index) => (
                <span key={index} className="language-tag">
                  {lang}
                  <button
                    type="button"
                    className="remove-tag"
                    onClick={() => {
                      const newLanguages = formData.languages.filter(l => l !== lang);
                      handleInputChange('languages', newLanguages);
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Info Box */}
        <section className="form-section">
          <div className="info-box">
            <div className="info-icon">💡</div>
            <div className="info-content">
              <strong>Чому це важливо?</strong> Детальний профіль допомагає знайти справді цікавих
              людей з подібними інтересами. Не соромся ділитися — це зробить твій профіль
              помітнішим та привабливішим.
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
        }

        .section-description {
          color: #666;
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .form-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
          resize: vertical;
          transition: border-color 0.2s;
        }

        .form-textarea:focus {
          outline: none;
          border-color: #667eea;
        }

        .character-counter {
          text-align: right;
          font-size: 0.875rem;
          color: #999;
          margin-top: 0.25rem;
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

        .interests-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .interest-category {
          background: #f9f9f9;
          padding: 1.5rem;
          border-radius: 12px;
        }

        .category-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          font-size: 1.125rem;
          font-weight: 600;
        }

        .category-emoji {
          font-size: 1.5rem;
        }

        .tag-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tag-button {
          background: white;
          border: 2px solid #e0e0e0;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tag-button:hover {
          border-color: #667eea;
          background: #f0f4ff;
        }

        .tag-button.selected {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #667eea;
          color: white;
          font-weight: 600;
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

        .checkbox-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 0.75rem;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          transition: background 0.2s;
        }

        .checkbox-label:hover {
          background: #f5f5f5;
        }

        .checkbox-label input[type="checkbox"] {
          width: 1.25rem;
          height: 1.25rem;
          cursor: pointer;
        }

        .custom-language {
          margin-top: 1rem;
        }

        .input-with-button {
          display: flex;
          gap: 0.5rem;
        }

        .form-input {
          flex: 1;
          padding: 0.75rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.2s;
        }

        .form-input:focus {
          outline: none;
          border-color: #667eea;
        }

        .btn-add {
          background: #4caf50;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-add:hover:not(:disabled) {
          background: #45a049;
        }

        .btn-add:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .selected-languages {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .language-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .remove-tag {
          background: rgba(255, 255, 255, 0.3);
          border: none;
          color: white;
          width: 1.25rem;
          height: 1.25rem;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }

        .remove-tag:hover {
          background: rgba(255, 255, 255, 0.5);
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
          .checkbox-grid {
            grid-template-columns: 1fr;
          }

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

export default RegistrationPage4;
