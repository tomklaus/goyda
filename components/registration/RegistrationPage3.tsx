import React, { useState, useRef } from 'react';
import type { RegistrationData } from '../../utils/registrationStorage';
import type { PhotoObject } from '../../types';
import {
  validateImageFile,
  validateImageDimensions,
  processPhoto,
  shouldBlurPhoto,
} from '../../utils/photoProcessing';

interface RegistrationPage3Props {
  initialData?: Partial<RegistrationData>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

const RegistrationPage3: React.FC<RegistrationPage3Props> = ({
  initialData = {},
  onNext,
  onBack,
}) => {
  const [publicPhotos, setPublicPhotos] = useState<PhotoObject[]>(
    initialData.publicPhotos || []
  );
  const [privatePhotos, setPrivatePhotos] = useState<PhotoObject[]>(
    initialData.privatePhotos || []
  );
  const [uploadingPublic, setUploadingPublic] = useState(false);
  const [uploadingPrivate, setUploadingPrivate] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const publicInputRef = useRef<HTMLInputElement>(null);
  const privateInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (
    files: FileList | null,
    galleryType: 'public' | 'private'
  ) => {
    if (!files || files.length === 0) return;

    const currentPhotos = galleryType === 'public' ? publicPhotos : privatePhotos;
    const maxPhotos = 6;

    // Check if adding files would exceed limit
    if (currentPhotos.length + files.length > maxPhotos) {
      setErrors({
        ...errors,
        [galleryType]: `Максимум ${maxPhotos} фото в галереї. Видаліть деякі фото перед додаванням нових.`,
      });
      return;
    }

    const setUploading = galleryType === 'public' ? setUploadingPublic : setUploadingPrivate;
    setUploading(true);
    setErrors({ ...errors, [galleryType]: '' });

    const newPhotos: PhotoObject[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      try {
        // Validate file
        const fileValidation = validateImageFile(file);
        if (!fileValidation.valid) {
          setErrors({ ...errors, [galleryType]: fileValidation.error || '' });
          continue;
        }

        // Validate dimensions
        const dimensionValidation = await validateImageDimensions(file);
        if (!dimensionValidation.valid) {
          setErrors({ ...errors, [galleryType]: dimensionValidation.error || '' });
          continue;
        }

        // Process photo (compress, upload, classify)
        setUploadProgress(`Обробка фото ${i + 1}/${files.length}...`);
        const photoObject = await processPhoto(file, galleryType, (status) => {
          setUploadProgress(status);
        });

        newPhotos.push(photoObject);
      } catch (error) {
        console.error('Photo upload failed:', error);
        setErrors({
          ...errors,
          [galleryType]: `Помилка при завантаженні ${file.name}: ${
            error instanceof Error ? error.message : 'Невідома помилка'
          }`,
        });
      }
    }

    // Add new photos to gallery
    if (galleryType === 'public') {
      setPublicPhotos([...publicPhotos, ...newPhotos]);
    } else {
      setPrivatePhotos([...privatePhotos, ...newPhotos]);
    }

    setUploading(false);
    setUploadProgress('');
  };

  const handleDeletePhoto = (index: number, galleryType: 'public' | 'private') => {
    if (galleryType === 'public') {
      const newPhotos = publicPhotos.filter((_, i) => i !== index);
      setPublicPhotos(newPhotos);
    } else {
      const newPhotos = privatePhotos.filter((_, i) => i !== index);
      setPrivatePhotos(newPhotos);
    }
  };

  const handleReorderPhoto = (
    fromIndex: number,
    toIndex: number,
    galleryType: 'public' | 'private'
  ) => {
    const photos = galleryType === 'public' ? [...publicPhotos] : [...privatePhotos];
    const [movedPhoto] = photos.splice(fromIndex, 1);
    photos.splice(toIndex, 0, movedPhoto);

    if (galleryType === 'public') {
      setPublicPhotos(photos);
    } else {
      setPrivatePhotos(photos);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // At least 1 public photo required
    if (publicPhotos.length === 0) {
      newErrors.public = 'Додайте хоча б одне публічне фото (обов\'язково)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onNext({
      publicPhotos,
      privatePhotos,
    });
  };

  const renderPhotoGallery = (
    photos: PhotoObject[],
    galleryType: 'public' | 'private',
    uploading: boolean
  ) => {
    const maxPhotos = 6;
    const canAddMore = photos.length < maxPhotos;

    return (
      <div className="photo-gallery">
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="photo-item"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', index.toString())}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
                handleReorderPhoto(fromIndex, index, galleryType);
              }}
            >
              <div className="photo-wrapper">
                <img
                  src={photo.url}
                  alt={`${galleryType} photo ${index + 1}`}
                  className={shouldBlurPhoto(photo.nsfwTags, 50) ? 'blurred' : ''}
                />
                {index === 0 && galleryType === 'public' && (
                  <div className="avatar-badge">Аватар</div>
                )}
                {shouldBlurPhoto(photo.nsfwTags, 50) && (
                  <div className="nsfw-badge">18+</div>
                )}
              </div>
              <div className="photo-controls">
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => handleDeletePhoto(index, galleryType)}
                  title="Видалити"
                >
                  🗑️
                </button>
                {index > 0 && (
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => handleReorderPhoto(index, index - 1, galleryType)}
                    title="Перемістити вліво"
                  >
                    ←
                  </button>
                )}
                {index < photos.length - 1 && (
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => handleReorderPhoto(index, index + 1, galleryType)}
                    title="Перемістити вправо"
                  >
                    →
                  </button>
                )}
              </div>
              <div className="photo-position">{index + 1}</div>
            </div>
          ))}

          {/* Empty slots */}
          {canAddMore &&
            Array.from({ length: maxPhotos - photos.length }).map((_, i) => (
              <div key={`empty-${i}`} className="photo-item empty">
                <div className="empty-slot">
                  <span className="empty-icon">📷</span>
                  <span className="empty-text">Пусто</span>
                </div>
              </div>
            ))}
        </div>

        {/* Upload button */}
        {canAddMore && (
          <div className="upload-section">
            <input
              ref={galleryType === 'public' ? publicInputRef : privateInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              multiple
              onChange={(e) => handleFileSelect(e.target.files, galleryType)}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="btn-upload"
              onClick={() => {
                if (galleryType === 'public') {
                  publicInputRef.current?.click();
                } else {
                  privateInputRef.current?.click();
                }
              }}
              disabled={uploading}
            >
              {uploading ? '⏳ Завантаження...' : '📤 Додати фото'}
            </button>
            <p className="upload-hint">
              {photos.length}/{maxPhotos} фото • JPG, PNG, WEBP, GIF • Макс 10МБ • Мін 500px
            </p>
          </div>
        )}

        {/* Upload progress */}
        {uploading && uploadProgress && (
          <div className="upload-progress">
            <div className="progress-spinner">⏳</div>
            <span>{uploadProgress}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="registration-page registration-page-3">
      <div className="page-header">
        <h1>📸 Твої фото</h1>
        <p className="page-subtitle">
          Додай фото до публічної та приватної галереї. Перше публічне фото стане твоїм аватаром.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        {/* Public Gallery */}
        <section className="form-section">
          <div className="section-header">
            <h2>🌐 Публічна галерея *</h2>
            <span className="required-badge">Обов'язково</span>
          </div>
          <p className="section-description">
            Ці фото будуть видимі всім користувачам. Перше фото автоматично стає твоїм аватаром.
            Мінімум 1 фото, максимум 6.
          </p>

          {renderPhotoGallery(publicPhotos, 'public', uploadingPublic)}

          {errors.public && <div className="error-message">{errors.public}</div>}

          <div className="info-box">
            <div className="info-icon">ℹ️</div>
            <div className="info-content">
              <strong>Порада:</strong> Перше фото має бути якісним та показувати тебе з найкращого
              боку — саме його побачать користувачі в пошуку та списку профілів.
            </div>
          </div>
        </section>

        {/* Private Gallery */}
        <section className="form-section">
          <div className="section-header">
            <h2>🔒 Приватна галерея</h2>
            <span className="optional-badge">Необов'язково</span>
          </div>
          <p className="section-description">
            Ці фото будуть доступні лише після твого дозволу. Інші користувачі зможуть надіслати
            запит на доступ до приватної галереї. Максимум 6 фото.
          </p>

          {renderPhotoGallery(privatePhotos, 'private', uploadingPrivate)}

          {errors.private && <div className="error-message">{errors.private}</div>}

          <div className="info-box">
            <div className="info-icon">🔐</div>
            <div className="info-content">
              <strong>Приватність:</strong> Ти можеш додати більш відверті фото до приватної
              галереї. Вони будуть захищені та видимі лише тим, кому ти надаси доступ.
            </div>
          </div>
        </section>

        {/* NSFW Information */}
        {(publicPhotos.some((p) => shouldBlurPhoto(p.nsfwTags, 50)) ||
          privatePhotos.some((p) => shouldBlurPhoto(p.nsfwTags, 50))) && (
          <section className="form-section">
            <div className="warning-box">
              <div className="warning-icon">⚠️</div>
              <div className="warning-content">
                <strong>Зауваження:</strong> Деякі з твоїх фото були автоматично позначені як
                відверті та матимуть розмиття для користувачів за замовчуванням. Користувачі
                зможуть вимкнути розмиття у своїх налаштуваннях.
              </div>
            </div>
          </section>
        )}

        {/* Tips Section */}
        <section className="form-section tips-section">
          <h3>💡 Поради для кращих фото</h3>
          <ul className="tips-list">
            <li>📷 Використовуй якісні, чіткі фото з гарним освітленням</li>
            <li>😊 Щирі емоції та природні пози виглядають привабливіше</li>
            <li>🎭 Різноманітність: обличчя, у повний зріст, портрет, повсякденні моменти</li>
            <li>🚫 Уникай груп людей — профіль про тебе, а не про друзів</li>
            <li>🔒 Приватна галерея — для більш особистих чи інтимних фото</li>
            <li>✨ Фото мають представляти тебе справжнього, а не ідеальну версію</li>
          </ul>
        </section>

        {/* Drag and Drop Hint */}
        {(publicPhotos.length > 1 || privatePhotos.length > 1) && (
          <section className="form-section">
            <div className="info-box">
              <div className="info-icon">🖱️</div>
              <div className="info-content">
                <strong>Зміна порядку:</strong> Перетягуй фото для зміни порядку або використовуй
                стрілки ← → під фото. Перше публічне фото завжди буде аватаром.
              </div>
            </div>
          </section>
        )}

        {/* Navigation buttons */}
        <div className="form-actions">
          {onBack && (
            <button type="button" onClick={onBack} className="btn-secondary">
              ← Назад
            </button>
          )}
          <button type="submit" className="btn-primary">
            Далі →
          </button>
        </div>
      </form>

      <style jsx>{`
        .photo-gallery {
          margin: 1.5rem 0;
        }

        .photo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .photo-item {
          position: relative;
          aspect-ratio: 1;
          border-radius: 8px;
          overflow: hidden;
          background: #f5f5f5;
          cursor: grab;
        }

        .photo-item:active {
          cursor: grabbing;
        }

        .photo-item.empty {
          cursor: default;
          border: 2px dashed #ddd;
          background: #fafafa;
        }

        .empty-slot {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 0.5rem;
          color: #999;
        }

        .empty-icon {
          font-size: 2rem;
        }

        .empty-text {
          font-size: 0.875rem;
        }

        .photo-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .photo-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .photo-wrapper img.blurred {
          filter: blur(20px);
        }

        .avatar-badge {
          position: absolute;
          top: 0.5rem;
          left: 0.5rem;
          background: rgba(76, 175, 80, 0.9);
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .nsfw-badge {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          background: rgba(244, 67, 54, 0.9);
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .photo-controls {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0, 0, 0, 0.7);
          padding: 0.5rem;
          display: flex;
          gap: 0.25rem;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.2s;
        }

        .photo-item:hover .photo-controls {
          opacity: 1;
        }

        .btn-icon {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
          transition: background 0.2s;
        }

        .btn-icon:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .photo-position {
          position: absolute;
          bottom: 0.5rem;
          left: 0.5rem;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 50%;
          font-size: 0.75rem;
          font-weight: 600;
          width: 1.5rem;
          height: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .upload-section {
          text-align: center;
          padding: 1rem;
        }

        .btn-upload {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 0.75rem 2rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn-upload:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .btn-upload:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .upload-hint {
          margin-top: 0.5rem;
          font-size: 0.875rem;
          color: #666;
        }

        .upload-progress {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 1rem;
          background: #f0f0f0;
          border-radius: 8px;
          margin-top: 1rem;
        }

        .progress-spinner {
          font-size: 1.5rem;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .required-badge {
          background: #f44336;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .optional-badge {
          background: #9e9e9e;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .section-description {
          color: #666;
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .info-box,
        .warning-box {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          border-radius: 8px;
          margin-top: 1rem;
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

        .tips-section h3 {
          margin-bottom: 1rem;
        }

        .tips-list {
          list-style: none;
          padding: 0;
        }

        .tips-list li {
          padding: 0.5rem 0;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .photo-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default RegistrationPage3;
