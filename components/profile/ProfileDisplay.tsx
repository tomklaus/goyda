import React, { useState, useEffect } from 'react';
import { User, PhotoObject, CommercialSettings, SexualProfile } from '../../types';
import { calculateAge, getAgeRangeLabel } from '../../utils/ageUtils';
import { shouldBlurPhoto } from '../../utils/photoProcessing';
import './ProfileDisplay.css';

interface ProfileDisplayProps {
  user: User;
  viewerUserId?: string; // If present, this is visitor view. If absent or equals user.userId, this is owner view
  onEdit?: () => void; // Callback for edit button (owner view only)
  onRequestPrivateGallery?: () => void; // Callback for private gallery access request
  onRequestRates?: () => void; // Callback for rates access request (commercial profiles)
}

const ProfileDisplay: React.FC<ProfileDisplayProps> = ({
  user,
  viewerUserId,
  onEdit,
  onRequestPrivateGallery,
  onRequestRates,
}) => {
  const isOwner = !viewerUserId || viewerUserId === user.userId;
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [privateGalleryAccess, setPrivateGalleryAccess] = useState<'none' | 'pending' | 'granted' | 'denied'>('none');
  const [ratesAccess, setRatesAccess] = useState<'none' | 'pending' | 'granted' | 'denied'>('none');

  // Initialize expanded sections - owner view expands filled sections
  useEffect(() => {
    if (isOwner) {
      const filled = new Set<string>();
      if (user.about) filled.add('about');
      if (user.lookingFor) filled.add('lookingFor');
      if (user.bodyType || user.relationshipStatus || user.interests?.length) filled.add('details');
      if (user.hivStatus || user.alcohol || user.smoking || user.languages?.length) filled.add('health');
      if (hasSocials()) filled.add('socials');
      if (user.commercialSettings) filled.add('commercial');
      if (user.sexualProfile) filled.add('sexual');
      setExpandedSections(filled);
    } else {
      // Visitor view: auto-expand all filled sections
      const filled = new Set<string>();
      if (user.about) filled.add('about');
      if (user.lookingFor) filled.add('lookingFor');
      if (user.bodyType || user.relationshipStatus || user.interests?.length) filled.add('details');
      if (user.hivStatus || user.alcohol || user.smoking || user.languages?.length) filled.add('health');
      if (hasSocials()) filled.add('socials');
      if (user.commercialSettings) filled.add('commercial');
      if (user.sexualProfile) filled.add('sexual');
      setExpandedSections(filled);
    }
  }, [isOwner, user]);

  // Check private gallery access status
  useEffect(() => {
    if (!isOwner && viewerUserId && user.privateGalleryAccess) {
      const access = user.privateGalleryAccess[viewerUserId];
      if (access) {
        setPrivateGalleryAccess(access.status);
      }
    }
  }, [isOwner, viewerUserId, user.privateGalleryAccess]);

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const hasSocials = (): boolean => {
    return !!(
      user.socials?.instagram ||
      user.socials?.spotify ||
      user.socials?.tiktok ||
      user.socials?.telegram ||
      user.socials?.twitter ||
      user.socials?.email ||
      user.socials?.phone
    );
  };

  const isCommercial = user.commercialServiceType === 'commercial-only';
  const displayName = isCommercial ? `${user.name} 💲` : user.name;

  // Calculate age display
  const displayAge = user.ageDisplayMode === 'range' 
    ? getAgeRangeLabel(user.birthDate) 
    : `${calculateAge(user.birthDate)} років`;

  // NSFW blur check
  const blurEnabled = user.nsfwBlurEnabled ?? true;
  const blurThreshold = user.nsfwBlurThreshold ?? 50;

  const shouldBlur = (photo: PhotoObject): boolean => {
    if (!blurEnabled) return false;
    return shouldBlurPhoto(photo.nsfwTags, blurThreshold);
  };

  // Section component for collapsible sections
  const Section: React.FC<{
    id: string;
    title: string;
    isEmpty: boolean;
    emptyMessage?: string;
    children: React.ReactNode;
  }> = ({ id, title, isEmpty, emptyMessage, children }) => {
    // In visitor view, hide empty sections completely
    if (!isOwner && isEmpty) {
      return null;
    }

    const isExpanded = expandedSections.has(id);

    return (
      <div className={`profile-section ${isEmpty ? 'empty' : 'filled'}`}>
        <div
          className="section-header"
          onClick={() => toggleSection(id)}
          role="button"
          tabIndex={0}
        >
          <h3>{title}</h3>
          <span className={`chevron ${isExpanded ? 'expanded' : ''}`}>▼</span>
        </div>
        {isExpanded && (
          <div className="section-content">
            {isEmpty && isOwner ? (
              <div className="empty-state">
                <p>{emptyMessage || 'Інформація відсутня'}</p>
                {onEdit && (
                  <button className="cta-button" onClick={onEdit}>
                    Заповнити
                  </button>
                )}
              </div>
            ) : (
              children
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`profile-display ${isOwner ? 'owner-view' : 'visitor-view'}`}>
      {/* Header with edit button (owner only) */}
      <div className="profile-header">
        <div className="profile-header-content">
          <h1>{displayName}</h1>
          <div className="profile-meta">
            <span>{displayAge}</span>
            <span>•</span>
            <span>{user.city}</span>
            {user.distance !== undefined && (
              <>
                <span>•</span>
                <span>{user.distance} км</span>
              </>
            )}
          </div>
        </div>
        {isOwner && onEdit && (
          <button className="edit-button" onClick={onEdit}>
            Редагувати
          </button>
        )}
      </div>

      {/* Photo Gallery Section */}
      <div className="photo-gallery-section">
        <h2>Фотогалерея</h2>
        <div className="photo-grid">
          {user.photos?.map((photo, index) => (
            <div key={index} className="photo-item">
              <img
                src={photo.url}
                alt={`Фото ${index + 1}`}
                className={shouldBlur(photo) ? 'blurred' : ''}
              />
              {index === 0 && <span className="avatar-badge">Аватар</span>}
            </div>
          ))}
        </div>

        {/* Private Gallery */}
        {user.privatePhotos && user.privatePhotos.length > 0 && (
          <div className="private-gallery">
            <h3>🔒 Приватна галерея</h3>
            {isOwner ? (
              <div className="photo-grid">
                {user.privatePhotos.map((photo, index) => (
                  <div key={index} className="photo-item private">
                    <img
                      src={photo.url}
                      alt={`Приватне фото ${index + 1}`}
                      className={shouldBlur(photo) ? 'blurred' : ''}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="private-gallery-locked">
                <div className="lock-icon">🔒</div>
                <p>{user.privatePhotos.length} приватних фото</p>
                {privateGalleryAccess === 'none' && onRequestPrivateGallery && (
                  <button className="request-button" onClick={onRequestPrivateGallery}>
                    Запросити доступ
                  </button>
                )}
                {privateGalleryAccess === 'pending' && (
                  <p className="status-pending">Запит надіслано, очікування відповіді...</p>
                )}
                {privateGalleryAccess === 'granted' && (
                  <div className="photo-grid">
                    {user.privatePhotos.map((photo, index) => (
                      <div key={index} className="photo-item private">
                        <img
                          src={photo.url}
                          alt={`Приватне фото ${index + 1}`}
                          className={shouldBlur(photo) ? 'blurred' : ''}
                        />
                      </div>
                    ))}
                  </div>
                )}
                {privateGalleryAccess === 'denied' && (
                  <p className="status-denied">Доступ відхилено</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Basic Info Section */}
      <Section
        id="basic"
        title="Основна інформація"
        isEmpty={false}
      >
        <div className="info-grid">
          <div className="info-item">
            <span className="label">Зріст:</span>
            <span>{user.height} см</span>
          </div>
          <div className="info-item">
            <span className="label">Вага:</span>
            <span>{user.weight} кг</span>
          </div>
          {user.penisSize && (
            <div className="info-item">
              <span className="label">Розмір:</span>
              <span>{user.penisSize} см</span>
            </div>
          )}
          <div className="info-item">
            <span className="label">Роль:</span>
            <span>{user.role}</span>
          </div>
          {user.goals && user.goals.length > 0 && (
            <div className="info-item full-width">
              <span className="label">Мета знайомства:</span>
              <div className="tags">
                {user.goals.map((goal, idx) => (
                  <span key={idx} className="tag">{goal}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* About Me Section */}
      <Section
        id="about"
        title="Про мене"
        isEmpty={!user.about}
        emptyMessage="Розкажіть про себе, щоб інші краще вас знали"
      >
        <p className="about-text">{user.about}</p>
      </Section>

      {/* Looking For Section */}
      <Section
        id="lookingFor"
        title="Я шукаю"
        isEmpty={!user.lookingFor}
        emptyMessage="Опишіть, кого ви шукаєте"
      >
        <p className="looking-for-text">{user.lookingFor}</p>
      </Section>

      {/* Profile Details Section */}
      <Section
        id="details"
        title="Деталі профілю"
        isEmpty={!user.bodyType && !user.relationshipStatus && (!user.interests || user.interests.length === 0)}
        emptyMessage="Додайте деталі вашого профілю"
      >
        <div className="info-grid">
          {user.bodyType && (
            <div className="info-item">
              <span className="label">Тип тіла:</span>
              <span>{user.bodyType}</span>
            </div>
          )}
          {user.relationshipStatus && (
            <div className="info-item">
              <span className="label">Стосунки:</span>
              <span>{user.relationshipStatus}</span>
            </div>
          )}
          {user.interests && user.interests.length > 0 && (
            <div className="info-item full-width">
              <span className="label">Інтереси:</span>
              <div className="tags">
                {user.interests.map((interest, idx) => (
                  <span key={idx} className="tag">{interest}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Health & Lifestyle Section */}
      <Section
        id="health"
        title="Здоров'я та спосіб життя"
        isEmpty={!user.hivStatus && !user.alcohol && !user.smoking && (!user.languages || user.languages.length === 0)}
        emptyMessage="Додайте інформацію про здоров'я та звички"
      >
        <div className="info-grid">
          {user.hivStatus && (
            <div className="info-item">
              <span className="label">ВІЛ-статус:</span>
              <span>{user.hivStatus}</span>
            </div>
          )}
          {user.alcohol && (
            <div className="info-item">
              <span className="label">Алкоголь:</span>
              <span>{user.alcohol}</span>
            </div>
          )}
          {user.smoking && (
            <div className="info-item">
              <span className="label">Куріння:</span>
              <span>{user.smoking}</span>
            </div>
          )}
          {user.languages && user.languages.length > 0 && (
            <div className="info-item full-width">
              <span className="label">Мови:</span>
              <div className="tags">
                {user.languages.map((lang, idx) => (
                  <span key={idx} className="tag">{lang}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Social Contacts Section */}
      <Section
        id="socials"
        title="Соціальні мережі"
        isEmpty={!hasSocials()}
        emptyMessage="Додайте ваші соціальні мережі для зв'язку"
      >
        <div className="socials-grid">
          {user.socials?.instagram && (
            <div className="social-item">
              <span className="social-icon">📷</span>
              <a href={`https://instagram.com/${user.socials.instagram}`} target="_blank" rel="noopener noreferrer">
                @{user.socials.instagram}
              </a>
            </div>
          )}
          {user.socials?.spotify && (
            <div className="social-item">
              <span className="social-icon">🎵</span>
              <a href={user.socials.spotify} target="_blank" rel="noopener noreferrer">
                Spotify
              </a>
            </div>
          )}
          {user.socials?.tiktok && (
            <div className="social-item">
              <span className="social-icon">🎬</span>
              <a href={`https://tiktok.com/@${user.socials.tiktok}`} target="_blank" rel="noopener noreferrer">
                @{user.socials.tiktok}
              </a>
            </div>
          )}
          {user.socials?.telegram && (
            <div className="social-item">
              <span className="social-icon">✈️</span>
              <a href={`https://t.me/${user.socials.telegram}`} target="_blank" rel="noopener noreferrer">
                @{user.socials.telegram}
              </a>
            </div>
          )}
          {user.socials?.twitter && (
            <div className="social-item">
              <span className="social-icon">🐦</span>
              <a href={`https://x.com/${user.socials.twitter}`} target="_blank" rel="noopener noreferrer">
                @{user.socials.twitter}
              </a>
            </div>
          )}
          {user.socials?.email && (
            <div className="social-item">
              <span className="social-icon">📧</span>
              <a href={`mailto:${user.socials.email}`}>
                {user.socials.email}
              </a>
            </div>
          )}
          {user.socials?.phone && (
            <div className="social-item">
              <span className="social-icon">📞</span>
              <a href={`tel:${user.socials.phone}`}>
                {user.socials.phone}
              </a>
            </div>
          )}
        </div>
      </Section>

      {/* Commercial Services Section */}
      {user.commercialSettings && (
        <Section
          id="commercial"
          title="Комерційні послуги 💲"
          isEmpty={false}
        >
          <div className="commercial-content">
            {user.commercialSettings.formats && user.commercialSettings.formats.length > 0 && (
              <div className="info-item">
                <span className="label">Формати:</span>
                <div className="tags">
                  {user.commercialSettings.formats.map((format, idx) => (
                    <span key={idx} className="tag">{format}</span>
                  ))}
                </div>
              </div>
            )}
            {user.commercialSettings.role && (
              <div className="info-item">
                <span className="label">Роль:</span>
                <span>{user.commercialSettings.role}</span>
              </div>
            )}
            {user.commercialSettings.locationFormats && user.commercialSettings.locationFormats.length > 0 && (
              <div className="info-item">
                <span className="label">Локація:</span>
                <div className="tags">
                  {user.commercialSettings.locationFormats.map((loc, idx) => (
                    <span key={idx} className="tag">{loc}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Rates Section - Blurred for visitors without access */}
            <div className={`rates-section ${!isOwner && ratesAccess !== 'granted' ? 'blurred' : ''}`}>
              <h4>Тарифи</h4>
              <div className="rates-grid">
                {user.commercialSettings.rate1hr && (
                  <div className="rate-item">
                    <span className="label">1 година:</span>
                    <span className="rate">{user.commercialSettings.rate1hr} грн</span>
                  </div>
                )}
                {user.commercialSettings.rate2hr && (
                  <div className="rate-item">
                    <span className="label">2 години:</span>
                    <span className="rate">{user.commercialSettings.rate2hr} грн</span>
                  </div>
                )}
                {user.commercialSettings.rateNight && (
                  <div className="rate-item">
                    <span className="label">Ніч:</span>
                    <span className="rate">{user.commercialSettings.rateNight} грн</span>
                  </div>
                )}
              </div>
              {!isOwner && ratesAccess === 'none' && onRequestRates && (
                <div className="rates-overlay">
                  <button className="request-button" onClick={onRequestRates}>
                    Запросити тарифи
                  </button>
                </div>
              )}
              {!isOwner && ratesAccess === 'pending' && (
                <div className="rates-overlay">
                  <p className="status-pending">Запит надіслано...</p>
                </div>
              )}
            </div>
          </div>
        </Section>
      )}

      {/* Sexual Profile Section */}
      {user.sexualProfile && (
        <Section
          id="sexual"
          title="Сексуальний профіль"
          isEmpty={false}
        >
          <div className="sexual-profile-content">
            {user.sexualProfile.experienceLevel && (
              <div className="info-item">
                <span className="label">Досвід:</span>
                <span>{user.sexualProfile.experienceLevel}</span>
              </div>
            )}
            {user.sexualProfile.condomPreference && (
              <div className="info-item">
                <span className="label">Презервативи:</span>
                <span>{user.sexualProfile.condomPreference}</span>
              </div>
            )}
            {user.sexualProfile.circumcision && (
              <div className="info-item">
                <span className="label">Обрізання:</span>
                <span>{user.sexualProfile.circumcision}</span>
              </div>
            )}
            {user.sexualProfile.favoritePositions && user.sexualProfile.favoritePositions.length > 0 && (
              <div className="info-item full-width">
                <span className="label">Улюблені позиції:</span>
                <div className="tags">
                  {user.sexualProfile.favoritePositions.map((pos, idx) => (
                    <span key={idx} className="tag">{pos}</span>
                  ))}
                </div>
              </div>
            )}
            {user.sexualProfile.favoriteActivities && user.sexualProfile.favoriteActivities.length > 0 && (
              <div className="info-item full-width">
                <span className="label">Улюблені активності:</span>
                <div className="tags">
                  {user.sexualProfile.favoriteActivities.map((act, idx) => (
                    <span key={idx} className="tag">{act}</span>
                  ))}
                </div>
              </div>
            )}
            {user.sexualProfile.fetishes && user.sexualProfile.fetishes.length > 0 && (
              <div className="info-item full-width">
                <span className="label">Фетиші:</span>
                <div className="tags">
                  {user.sexualProfile.fetishes.map((fet, idx) => (
                    <span key={idx} className="tag">{fet}</span>
                  ))}
                </div>
              </div>
            )}
            {user.sexualProfile.bdsmRoles && user.sexualProfile.bdsmRoles.length > 0 && (
              <div className="info-item full-width">
                <span className="label">БДСМ ролі:</span>
                <div className="tags">
                  {user.sexualProfile.bdsmRoles.map((role, idx) => (
                    <span key={idx} className="tag">{role}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Section>
      )}
    </div>
  );
};

export default ProfileDisplay;
