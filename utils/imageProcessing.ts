import { IMGBB_CONFIG, VALIDATION_CONSTRAINTS } from '../constants/registration';
import { PhotoObject } from '../types';

/**
 * Compress image to 720p maintaining aspect ratio
 */
export const compressImage = async (file: File): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        // Calculate dimensions for 720p
        let width = img.width;
        let height = img.height;
        const maxDimension = 720;

        // Scale down if either dimension exceeds 720px
        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height / width) * maxDimension);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width / height) * maxDimension);
            height = maxDimension;
          }
        }

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Draw image on canvas
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to blob with 85% quality
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to create blob'));
            }
          },
          'image/jpeg',
          0.85
        );
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => reject(new Error('Failed to load image'));

    reader.readAsDataURL(file);
  });
};

/**
 * Upload image to ImgBB
 */
export const uploadToImgBB = async (blob: Blob, filename?: string): Promise<string> => {
  try {
    // Convert blob to base64
    const base64 = await blobToBase64(blob);
    
    // Remove data:image/jpeg;base64, prefix
    const base64Data = base64.split(',')[1];

    // Create form data
    const formData = new FormData();
    formData.append('key', IMGBB_CONFIG.apiKey);
    formData.append('image', base64Data);
    if (filename) {
      formData.append('name', filename);
    }

    // Upload to ImgBB
    const response = await fetch(IMGBB_CONFIG.uploadUrl, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`ImgBB upload failed: ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error?.message || 'Upload failed');
    }

    return data.data.url;
  } catch (error) {
    console.error('ImgBB upload error:', error);
    throw error;
  }
};

/**
 * Convert blob to base64
 */
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

/**
 * Classify image using NSFW.js
 * Note: NSFW.js model must be loaded before calling this function
 */
export const classifyImage = async (imageUrl: string): Promise<PhotoObject['nsfwTags']> => {
  try {
    // Dynamically import nsfwjs to avoid loading it until needed
    const nsfwjs = await import('nsfwjs');
    
    // Load model (cache it if possible)
    const model = await nsfwjs.load();

    // Create image element
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    // Wait for image to load
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });

    // Classify image
    const predictions = await model.classify(img);

    // Convert predictions to our format
    const tags: PhotoObject['nsfwTags'] = {
      neutral: 0,
      sexy: 0,
      porn: 0,
      hentai: 0,
      drawing: 0,
    };

    predictions.forEach((prediction) => {
      const className = prediction.className.toLowerCase();
      const probability = Math.round(prediction.probability * 1000) / 10; // Convert to percentage with 1 decimal

      switch (className) {
        case 'neutral':
          tags.neutral = probability;
          break;
        case 'sexy':
          tags.sexy = probability;
          break;
        case 'porn':
          tags.porn = probability;
          break;
        case 'hentai':
          tags.hentai = probability;
          break;
        case 'drawing':
          tags.drawing = probability;
          break;
      }
    });

    return tags;
  } catch (error) {
    console.error('NSFW classification error:', error);
    // Return safe defaults if classification fails
    return {
      neutral: 100,
      sexy: 0,
      porn: 0,
      hentai: 0,
      drawing: 0,
    };
  }
};

/**
 * Process photo: compress, upload, classify
 */
export const processPhoto = async (
  file: File,
  onProgress?: (stage: 'compress' | 'upload' | 'classify', progress: number) => void
): Promise<PhotoObject> => {
  try {
    // Stage 1: Compress
    onProgress?.('compress', 0);
    const compressedBlob = await compressImage(file);
    onProgress?.('compress', 100);

    // Stage 2: Upload
    onProgress?.('upload', 0);
    const url = await uploadToImgBB(compressedBlob, file.name);
    onProgress?.('upload', 100);

    // Stage 3: Classify
    onProgress?.('classify', 0);
    const nsfwTags = await classifyImage(url);
    onProgress?.('classify', 100);

    // Create photo object
    const photoObject: PhotoObject = {
      url,
      nsfwTags,
      uploadedAt: new Date().toISOString(),
    };

    return photoObject;
  } catch (error) {
    console.error('Photo processing error:', error);
    throw error;
  }
};

/**
 * Validate and process multiple photos
 */
export const processPhotos = async (
  files: File[],
  existingPhotos: PhotoObject[] = [],
  onProgress?: (fileIndex: number, stage: 'compress' | 'upload' | 'classify', progress: number) => void
): Promise<PhotoObject[]> => {
  // Check total count
  if (existingPhotos.length + files.length > VALIDATION_CONSTRAINTS.photos.max) {
    throw new Error(`Максимум ${VALIDATION_CONSTRAINTS.photos.max} фото`);
  }

  const processedPhotos: PhotoObject[] = [...existingPhotos];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];

    // Validate file
    const validation = validatePhotoFile(file);
    if (!validation.valid) {
      throw new Error(`${file.name}: ${validation.error}`);
    }

    // Process photo
    const photoObject = await processPhoto(file, (stage, progress) => {
      onProgress?.(i, stage, progress);
    });

    processedPhotos.push(photoObject);
  }

  return processedPhotos;
};

/**
 * Validate photo file
 */
const validatePhotoFile = (file: File): { valid: boolean; error?: string } => {
  // Check file size
  if (file.size > VALIDATION_CONSTRAINTS.photos.maxFileSize) {
    return {
      valid: false,
      error: `Файл занадто великий (макс. ${VALIDATION_CONSTRAINTS.photos.maxFileSize / (1024 * 1024)} МБ)`,
    };
  }

  // Check file type
  if (!VALIDATION_CONSTRAINTS.photos.allowedFormats.includes(file.type)) {
    return {
      valid: false,
      error: 'Підтримуються лише JPG, PNG, WEBP',
    };
  }

  return { valid: true };
};

/**
 * Create object URL for preview
 */
export const createPreviewUrl = (file: File): string => {
  return URL.createObjectURL(file);
};

/**
 * Revoke object URL
 */
export const revokePreviewUrl = (url: string): void => {
  URL.revokeObjectURL(url);
};

/**
 * Get image dimensions
 */
export const getImageDimensions = (file: File): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = createPreviewUrl(file);

    img.onload = () => {
      revokePreviewUrl(url);
      resolve({ width: img.width, height: img.height });
    };

    img.onerror = () => {
      revokePreviewUrl(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
};
