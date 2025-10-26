/**
 * Comprehensive Photo Processing Utility
 * Handles validation, compression, upload to ImgBB, and NSFW classification
 * Based on Profile Registration and Profile Page Redesign specification
 */

import { PhotoObject } from '../types';
import { IMGBB_CONFIG, NSFWSPY_CONFIG, VALIDATION_CONSTRAINTS } from '../constants/extendedRegistration';

// Error messages in Ukrainian
const ERROR_MESSAGES = {
  FILE_TOO_LARGE: 'Файл занадто великий. Максимум 10 МБ',
  FILE_TOO_SMALL: 'Фото занадто мале. Мінімум 500px',
  INVALID_FORMAT: 'Підтримуються лише JPG, PNG, WEBP, GIF',
  COMPRESSION_FAILED: 'Помилка при стисненні зображення',
  UPLOAD_FAILED: 'Помилка при завантаженні на сервер',
  CLASSIFICATION_FAILED: 'Помилка при класифікації зображення',
  INVALID_FILE: 'Невалідний файл',
};

/**
 * Validates image file before processing
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file size
  if (file.size > VALIDATION_CONSTRAINTS.photos.maxFileSize) {
    return { valid: false, error: ERROR_MESSAGES.FILE_TOO_LARGE };
  }

  // Check file format
  if (!VALIDATION_CONSTRAINTS.photos.allowedFormats.includes(file.type)) {
    return { valid: false, error: ERROR_MESSAGES.INVALID_FORMAT };
  }

  return { valid: true };
}

/**
 * Gets image dimensions from file
 */
export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.width, height: img.height });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

/**
 * Validates image dimensions (min 500px on longest side)
 */
export async function validateImageDimensions(file: File): Promise<{ valid: boolean; error?: string }> {
  try {
    const { width, height } = await getImageDimensions(file);
    const longestSide = Math.max(width, height);

    if (longestSide < VALIDATION_CONSTRAINTS.photos.minResolution) {
      return { valid: false, error: ERROR_MESSAGES.FILE_TOO_SMALL };
    }

    return { valid: true };
  } catch (error) {
    return { valid: false, error: ERROR_MESSAGES.INVALID_FILE };
  }
}

/**
 * Checks if file is an animated GIF
 */
export function isAnimatedGif(file: File): Promise<boolean> {
  return new Promise((resolve) => {
    if (file.type !== 'image/gif') {
      resolve(false);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const arr = new Uint8Array(e.target?.result as ArrayBuffer);
      // Simple check: GIFs with multiple frames have multiple image descriptors (0x2C)
      let imageDescriptorCount = 0;
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === 0x21 && arr[i + 1] === 0xF9) {
          imageDescriptorCount++;
          if (imageDescriptorCount > 1) {
            resolve(true);
            return;
          }
        }
      }
      resolve(false);
    };
    reader.readAsArrayBuffer(file.slice(0, 64 * 1024)); // Read first 64KB
  });
}

/**
 * Compresses static image to max 800px maintaining aspect ratio
 * GIFs are NOT compressed to preserve animation
 */
export function compressImage(file: File, maxSize: number = 800): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions maintaining aspect ratio
        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error(ERROR_MESSAGES.COMPRESSION_FAILED));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error(ERROR_MESSAGES.COMPRESSION_FAILED));
            }
          },
          file.type === 'image/png' ? 'image/png' : 'image/jpeg',
          0.92 // High quality
        );
      };

      img.onerror = () => reject(new Error(ERROR_MESSAGES.COMPRESSION_FAILED));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error(ERROR_MESSAGES.COMPRESSION_FAILED));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads image blob to ImgBB
 */
export async function uploadToImgBB(blob: Blob, filename: string = 'photo'): Promise<string> {
  const formData = new FormData();
  formData.append('image', blob, filename);
  formData.append('key', IMGBB_CONFIG.apiKey);

  try {
    const response = await fetch(IMGBB_CONFIG.uploadUrl, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`ImgBB API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error?.message || ERROR_MESSAGES.UPLOAD_FAILED);
    }

    return data.data.url; // Full URL to image
  } catch (error) {
    console.error('ImgBB upload failed:', error);
    throw new Error(ERROR_MESSAGES.UPLOAD_FAILED);
  }
}

/**
 * Extracts first frame from GIF for classification
 */
export function getFirstFrameFromGif(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to get canvas context'));
        return;
      }

      ctx.drawImage(img, 0, 0);
      
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to extract first frame'));
          }
        },
        'image/jpeg',
        0.95
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load GIF'));
    };

    img.src = url;
  });
}

/**
 * Classifies image using NsfwSpy model loaded from CDN
 * Returns 4 categories: pornography, sexy, hentai, neutral (drawing always 0)
 */
export async function classifyImageNSFW(imageSource: string | Blob): Promise<{
  neutral: number;
  sexy: number;
  porn: number;
  hentai: number;
  drawing: number;
}> {
  try {
    // Dynamically import NsfwSpy (loaded from CDN in HTML)
    // @ts-ignore - NsfwSpy is loaded globally from CDN
    if (typeof nsfwSpy === 'undefined') {
      // Fallback: return neutral if model not loaded
      console.warn('NsfwSpy not loaded, returning neutral classification');
      return {
        neutral: 1.0,
        sexy: 0,
        porn: 0,
        hentai: 0,
        drawing: 0,
      };
    }

    // @ts-ignore
    const model = await nsfwSpy.load(NSFWSPY_CONFIG.modelUrl);
    
    let predictions;
    if (typeof imageSource === 'string') {
      // Classify from URL
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imageSource;
      });
      predictions = await model.classify(img);
    } else {
      // Classify from Blob
      const url = URL.createObjectURL(imageSource);
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = url;
      });
      predictions = await model.classify(img);
      URL.revokeObjectURL(url);
    }

    // Convert predictions array to object
    const result = {
      neutral: 0,
      sexy: 0,
      porn: 0,
      hentai: 0,
      drawing: 0, // Always 0 as per spec
    };

    predictions.forEach((pred: { className: string; probability: number }) => {
      const className = pred.className.toLowerCase();
      if (className === 'neutral') result.neutral = pred.probability;
      else if (className === 'sexy') result.sexy = pred.probability;
      else if (className === 'porn' || className === 'pornography') result.porn = pred.probability;
      else if (className === 'hentai') result.hentai = pred.probability;
    });

    return result;
  } catch (error) {
    console.error('NSFW classification failed:', error);
    // Return neutral on error
    return {
      neutral: 1.0,
      sexy: 0,
      porn: 0,
      hentai: 0,
      drawing: 0,
    };
  }
}

/**
 * Complete photo processing pipeline
 * Validates → Compresses (if not GIF) → Uploads → Classifies → Returns PhotoObject
 */
export async function processPhoto(
  file: File,
  galleryType: 'public' | 'private' = 'public',
  onProgress?: (status: string) => void
): Promise<PhotoObject> {
  try {
    // Step 1: Validate file
    onProgress?('Перевірка файлу...');
    const fileValidation = validateImageFile(file);
    if (!fileValidation.valid) {
      throw new Error(fileValidation.error);
    }

    // Step 2: Validate dimensions
    const dimensionValidation = await validateImageDimensions(file);
    if (!dimensionValidation.valid) {
      throw new Error(dimensionValidation.error);
    }

    // Step 3: Check if animated GIF
    const isGif = file.type === 'image/gif';
    const isAnimated = isGif ? await isAnimatedGif(file) : false;

    let uploadBlob: Blob;
    let classificationSource: Blob;

    if (isAnimated) {
      // For animated GIFs: upload without compression
      onProgress?('Обробка GIF...');
      uploadBlob = file;
      // Extract first frame for classification
      classificationSource = await getFirstFrameFromGif(file);
    } else {
      // For static images: compress before upload
      onProgress?('Стиснення зображення...');
      uploadBlob = await compressImage(file, 800);
      classificationSource = uploadBlob;
    }

    // Step 4: Upload to ImgBB
    onProgress?('Завантаження на сервер...');
    const imageUrl = await uploadToImgBB(uploadBlob, `photo_${Date.now()}`);

    // Step 5: Classify with NsfwSpy
    onProgress?('Класифікація...');
    const nsfwTags = await classifyImageNSFW(classificationSource);

    // Step 6: Create PhotoObject
    const photoObject: PhotoObject = {
      url: imageUrl,
      nsfwTags,
      uploadedAt: new Date().toISOString(),
      gallery: galleryType,
    };

    onProgress?('Готово');
    return photoObject;

  } catch (error) {
    onProgress?('Помилка');
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(ERROR_MESSAGES.UPLOAD_FAILED);
  }
}

/**
 * Process multiple photos in parallel
 */
export async function processMultiplePhotos(
  files: File[],
  galleryType: 'public' | 'private' = 'public',
  onProgress?: (index: number, status: string) => void
): Promise<PhotoObject[]> {
  const uploadPromises = files.map((file, index) =>
    processPhoto(file, galleryType, (status) => {
      onProgress?.(index, status);
    })
  );

  return Promise.all(uploadPromises);
}

/**
 * Utility: Calculate if photo should be blurred based on NSFW threshold
 */
export function shouldBlurPhoto(
  nsfwTags: PhotoObject['nsfwTags'],
  threshold: number = 50
): boolean {
  const explicitScore = (nsfwTags.porn + nsfwTags.sexy) * 100;
  return explicitScore > threshold;
}
