import React, { useState } from 'react';
import type { RegistrationData } from '../../utils/registrationStorage';
import { calculateAge } from '../../utils/ageUtils';

interface RegistrationPage7Props {
  registrationData: RegistrationData;
  onSubmit: () => void;
  onBack?: () => void;
  onEdit: (page: number) => void;
}

const RegistrationPage7: React.FC<RegistrationPage7Props> = ({
  registrationData,
  onSubmit,
  onBack,
  onEdit,
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['basic']));

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const hasData = (data: any): boolean => {
    if (Array.isArray(data)) return data.length > 0;
    if (typeof data === 'object' && data !== null) {
      return Object.keys(data).length > 0;
    }
    return !!data;
  };

  const renderSection = (
    title: string,
    icon: string,
    sectionKey: string,
    content: React.ReactNode,
    editPage: number,
    hasContent: boolean = true
  ) => {
    const isExpanded = expandedSections.has(sectionKey);

    if (!hasContent) return null;

    return (
      <div className="review-section">
        <div className="section-header" onClick={() => toggleSection(sectionKey)}>
          <div className="section-title">
            <span className="section-icon">{icon}</span>
            <h3>{title}</h3>
            <span className="chevron">{isExpanded ? '▼' : '▶'}</span>
          </div>
          <button
            type="button"
            className="btn-edit"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(editPage);
            }}
          >
            ✏️ Редагувати
          </button>
        </div>
        {isExpanded && <div className="section-content">{content}</div>}
      </div>
    );
  };

  const renderField = (label: string, value: any) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return null;

    return (
      <div className="field-row">
        <span className="field-label">{label}:</span>
        <span className="field-value">
          {Array.isArray(value) ? value.join(', ') : value}
        </span>
      </div>
    );
  };

  return (
    <div className="registration-page registration-page-7">
      <div className="page-header">
        <h1>✅ Перевір свій профіль</h1>
        <p className="page-subtitle">
          Переглянь всю інформацію перед завершенням реєстрації. Ти зможеш змінити будь-що пізніше.
        </p>
      </div>

      <div className="review-container">
        {/* Page 1: Basic Info */}
        {renderSection(
          'Основна інформація',
          '👤',
          'basic',
          <>
            {renderField('Ім\'я', registrationData.name)}
            {renderField(
              'Вік',
              registrationData.birthDate
                ? `${calculateAge(registrationData.birthDate)} років`
                : null
            )}
            {renderField('Місто', registrationData.city)}
            {renderField('Фактична локація', registrationData.actualLocation)}
            {renderField('Зріст', registrationData.height ? `${registrationData.height} см` : null)}
            {renderField('Вага', registrationData.weight ? `${registrationData.weight} кг` : null)}
            {renderField(
              'Розмір',
              registrationData.penisSize ? `${registrationData.penisSize} см` : null
            )}
            {renderField('Роль', registrationData.role)}
            {renderField('Мої цілі', registrationData.goals)}
          </>,
          1,
          true
        )}

        {/* Page 2: Commercial Services */}
        {hasData(registrationData.commercialServiceType) &&
          renderSection(
            'Комерційні послуги',
            '💼',
            'commercial',
            <>
              {renderField('Тип послуг', registrationData.commercialServiceType)}
              {registrationData.commercialSettings && (
                <>
                  {renderField('Формати', registrationData.commercialSettings.formats)}
                  {renderField('Роль', registrationData.commercialSettings.role)}
                  {renderField('Локація', registrationData.commercialSettings.locationFormats)}
                  {renderField('Географія', registrationData.commercialSettings.geography)}
                  {renderField('Доступність', registrationData.commercialSettings.availability)}
                  {renderField(
                    'Мін. попередження',
                    registrationData.commercialSettings.minNoticeTime
                      ? `${registrationData.commercialSettings.minNoticeTime} год`
                      : null
                  )}
                  {renderField(
                    'Тариф за годину',
                    registrationData.commercialSettings.rateHourly
                      ? `${registrationData.commercialSettings.rateHourly} ₴`
                      : null
                  )}
                  {renderField(
                    'Тариф за ніч',
                    registrationData.commercialSettings.rateNight
                      ? `${registrationData.commercialSettings.rateNight} ₴`
                      : null
                  )}
                  {renderField('Методи оплати', registrationData.commercialSettings.paymentMethods)}
                </>
              )}
            </>,
            2,
            true
          )}

        {/* Page 3: Photos */}
        {renderSection(
          'Фотогалерея',
          '📸',
          'photos',
          <>
            <div className="photos-preview">
              <div className="gallery-section">
                <h4>Публічні ({registrationData.publicPhotos?.length || 0}/6)</h4>
                <div className="photo-grid-small">
                  {registrationData.publicPhotos?.map((photo, index) => (
                    <div key={index} className="photo-thumb">
                      <img src={photo.url} alt={`Public ${index + 1}`} />
                      {index === 0 && <span className="avatar-badge">Аватар</span>}
                    </div>
                  ))}
                </div>
              </div>
              {registrationData.privatePhotos && registrationData.privatePhotos.length > 0 && (
                <div className="gallery-section">
                  <h4>Приватні ({registrationData.privatePhotos.length}/6)</h4>
                  <div className="photo-grid-small">
                    {registrationData.privatePhotos.map((photo, index) => (
                      <div key={index} className="photo-thumb">
                        <img src={photo.url} alt={`Private ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>,
          3,
          hasData(registrationData.publicPhotos)
        )}

        {/* Page 4: Profile Details */}
        {(hasData(registrationData.about) ||
          hasData(registrationData.lookingFor) ||
          hasData(registrationData.bodyType) ||
          hasData(registrationData.interests)) &&
          renderSection(
            'Про мене',
            '✨',
            'profile',
            <>
              {renderField('Про мене', registrationData.about)}
              {renderField('Кого шукаю', registrationData.lookingFor)}
              {renderField('Тип тілобудови', registrationData.bodyType)}
              {renderField('Статус стосунків', registrationData.relationshipStatus)}
              {renderField('ВІЛ-статус', registrationData.hivStatus)}
              {renderField('Алкоголь', registrationData.alcohol)}
              {renderField('Куріння', registrationData.smoking)}
              {renderField('Мови', registrationData.languages)}
              {registrationData.interests && registrationData.interests.length > 0 && (
                <div className="field-row">
                  <span className="field-label">Інтереси:</span>
                  <div className="interests-tags">
                    {registrationData.interests.map((interest, index) => (
                      <span key={index} className="interest-tag">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>,
            4,
            true
          )}

        {/* Page 5: Social Contacts */}
        {hasData(registrationData.socials) &&
          renderSection(
            'Соціальні мережі',
            '🔗',
            'socials',
            <>
              {renderField('Instagram', registrationData.socials?.instagram)}
              {renderField('Spotify', registrationData.socials?.spotify)}
              {renderField('TikTok', registrationData.socials?.tiktok)}
              {renderField('Telegram', registrationData.socials?.telegram)}
              {renderField('X (Twitter)', registrationData.socials?.twitter)}
              {renderField('Email', registrationData.socials?.email)}
              {renderField('Телефон', registrationData.socials?.phone)}
            </>,
            5,
            true
          )}

        {/* Page 6: Sexual Profile */}
        {hasData(registrationData.sexualProfile) &&
          renderSection(
            'Сексуальний профіль',
            '🔥',
            'sexual',
            <>
              {renderField('Рівень досвіду', registrationData.sexualProfile?.experienceLevel)}
              {renderField('Презервативи', registrationData.sexualProfile?.condomPreference)}
              {renderField('Обрізання', registrationData.sexualProfile?.circumcision)}
              {renderField('Бажана частота', registrationData.sexualProfile?.sexFrequency)}
              {renderField('Груповий секс', registrationData.sexualProfile?.groupSex)}
              {renderField('Речовини', registrationData.sexualProfile?.substanceAttitude)}
              {renderField('Улюблені пози', registrationData.sexualProfile?.favoritePositions)}
              {renderField(
                'Улюблені активності',
                registrationData.sexualProfile?.favoriteActivities
              )}
              {renderField('Іграшки', registrationData.sexualProfile?.toysAccessories)}
              {renderField('Локації', registrationData.sexualProfile?.locationPreferences)}
              {renderField('Aftercare', registrationData.sexualProfile?.aftercarePreferences)}
              {renderField('Фетиші', registrationData.sexualProfile?.fetishes)}
              {renderField('БДСМ ролі', registrationData.sexualProfile?.bdsmRoles)}
            </>,
            6,
            true
          )}
      </div>

      {/* Info Box */}
      <div className="info-box">
        <div className="info-icon">💡</div>
        <div className="info-content">
          <strong>Що далі?</strong> Після завершення реєстрації ти зможеш переглядати інших
          користувачів, почати спілкування та знайти цікаві знайомства. Всі дані можна буде
          змінити у налаштуваннях профілю.
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="form-actions">
        {onBack && (
          <button type="button" onClick={onBack} className="btn-secondary">
            ← Назад
          </button>
        )}
        <button type="button" onClick={onSubmit} className="btn-submit">
          ✅ Завершити реєстрацію
        </button>
      </div>

      <style jsx>{`
        .page-subtitle {
          color: #666;
          margin-top: 0.5rem;
          line-height: 1.6;
        }

        .review-container {
          margin: 2rem 0;
        }

        .review-section {
          background: white;
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          margin-bottom: 1rem;
          overflow: hidden;
          transition: border-color 0.2s;
        }

        .review-section:hover {
          border-color: #667eea;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem;
          cursor: pointer;
          background: #f9f9f9;
          user-select: none;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
        }

        .section-icon {
          font-size: 1.5rem;
        }

        .section-title h3 {
          margin: 0;
          font-size: 1.125rem;
          color: #333;
        }

        .chevron {
          font-size: 0.875rem;
          color: #666;
          transition: transform 0.2s;
        }

        .btn-edit {
          background: #667eea;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-edit:hover {
          background: #5568d3;
        }

        .section-content {
          padding: 1.25rem;
          border-top: 1px solid #e0e0e0;
        }

        .field-row {
          display: flex;
          padding: 0.75rem 0;
          border-bottom: 1px solid #f0f0f0;
        }

        .field-row:last-child {
          border-bottom: none;
        }

        .field-label {
          font-weight: 600;
          color: #666;
          min-width: 150px;
          flex-shrink: 0;
        }

        .field-value {
          color: #333;
          flex: 1;
          word-break: break-word;
        }

        .photos-preview {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .gallery-section h4 {
          margin-bottom: 0.75rem;
          color: #666;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .photo-grid-small {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
          gap: 0.5rem;
        }

        .photo-thumb {
          position: relative;
          aspect-ratio: 1;
          border-radius: 8px;
          overflow: hidden;
          background: #f0f0f0;
        }

        .photo-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-badge {
          position: absolute;
          top: 0.25rem;
          left: 0.25rem;
          background: rgba(76, 175, 80, 0.9);
          color: white;
          padding: 0.125rem 0.375rem;
          border-radius: 3px;
          font-size: 0.625rem;
          font-weight: 600;
        }

        .interests-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .interest-tag {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .info-box {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: #e3f2fd;
          border-left: 4px solid #2196f3;
          border-radius: 8px;
          margin: 2rem 0;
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
        .btn-submit {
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

        .btn-submit {
          background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
          color: white;
          flex: 1;
          font-size: 1.125rem;
        }

        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
        }

        @media (max-width: 768px) {
          .field-row {
            flex-direction: column;
            gap: 0.25rem;
          }

          .field-label {
            min-width: auto;
          }

          .form-actions {
            flex-direction: column;
          }

          .photo-grid-small {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default RegistrationPage7;
