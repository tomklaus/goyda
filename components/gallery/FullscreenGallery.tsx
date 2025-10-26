import React, { useState, useEffect } from 'react';
import { PhotoObject } from '../../types';
import './FullscreenGallery.css';

interface FullscreenGalleryProps {
  photos: PhotoObject[];
  initialIndex?: number;
  onClose: () => void;
  allowBlur?: boolean; // If false, never blur (for fullscreen mode)
  nsfwBlurEnabled?: boolean;
  nsfwBlurThreshold?: number;
}

const FullscreenGallery: React.FC<FullscreenGalleryProps> = ({
  photos,
  initialIndex = 0,
  onClose,
  allowBlur = false,
  nsfwBlurEnabled = true,
  nsfwBlurThreshold = 50,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case 'Escape':
          onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, photos.length]);

  // Prevent body scroll when gallery is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  // Touch gesture handling for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      goToNext();
    } else if (distance < -minSwipeDistance) {
      goToPrevious();
    }
  };

  const shouldBlurPhoto = (photo: PhotoObject): boolean => {
    if (!allowBlur || !nsfwBlurEnabled) return false;
    const explicitScore = (photo.nsfwTags.porn + photo.nsfwTags.sexy) * 100;
    return explicitScore > nsfwBlurThreshold;
  };

  const currentPhoto = photos[currentIndex];

  return (
    <div className="fullscreen-gallery" onClick={onClose}>
      <div className="gallery-overlay" />

      {/* Close Button */}
      <button className="gallery-close" onClick={onClose} aria-label="Закрити">
        ✕
      </button>

      {/* Photo Counter */}
      <div className="gallery-counter">
        {currentIndex + 1} / {photos.length}
      </div>

      {/* Main Photo Container */}
      <div
        className="gallery-photo-container"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={currentPhoto.url}
          alt={`Фото ${currentIndex + 1}`}
          className={`gallery-photo ${shouldBlurPhoto(currentPhoto) ? 'blurred' : ''}`}
        />

        {/* NSFW Tags Info (if blurred) */}
        {shouldBlurPhoto(currentPhoto) && (
          <div className="nsfw-warning">
            <span className="warning-icon">⚠️</span>
            <p>Цей контент може містити відверті матеріали</p>
            <p className="nsfw-scores">
              Порно: {Math.round(currentPhoto.nsfwTags.porn * 100)}% | 
              Сексуальний: {Math.round(currentPhoto.nsfwTags.sexy * 100)}%
            </p>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      {photos.length > 1 && (
        <>
          <button
            className="gallery-nav gallery-nav-prev"
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            aria-label="Попереднє фото"
          >
            ‹
          </button>
          <button
            className="gallery-nav gallery-nav-next"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Наступне фото"
          >
            ›
          </button>
        </>
      )}

      {/* Thumbnail Strip */}
      {photos.length > 1 && (
        <div className="gallery-thumbnails" onClick={(e) => e.stopPropagation()}>
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            >
              <img src={photo.url} alt={`Мініатюра ${index + 1}`} />
            </div>
          ))}
        </div>
      )}

      {/* Keyboard Hints (Desktop) */}
      <div className="keyboard-hints">
        <span>← → Навігація</span>
        <span>ESC Закрити</span>
      </div>
    </div>
  );
};

export default FullscreenGallery;
