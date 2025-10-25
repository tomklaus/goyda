const IMGBB_API_KEY = 'fa4f01b7aa9bf5e94bfc3a4b30d94f0f';
const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

/**
 * Compresses an image to max 800px on the longest side while maintaining aspect ratio
 * @param file - The image file to compress
 * @returns Promise with compressed image as Blob
 */
export async function compressImage(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDimension = 800;

        // Calculate new dimensions maintaining aspect ratio
        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to compress image'));
            }
          },
          'image/jpeg',
          0.95 // High quality compression
        );
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads a compressed image to imgbb.com
 * @param blob - The image blob to upload
 * @param filename - Optional filename for the image
 * @returns Promise with the uploaded image URL
 */
export async function uploadImageToImgbb(blob: Blob, filename: string = 'photo'): Promise<string> {
  const formData = new FormData();
  formData.append('image', blob, `${filename}.jpg`);
  formData.append('key', IMGBB_API_KEY);

  try {
    const response = await fetch(IMGBB_UPLOAD_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`ImgBB API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error?.message || 'Failed to upload image');
    }

    return data.data.image.url;
  } catch (error) {
    console.error('Image upload failed:', error);
    throw error;
  }
}

/**
 * Handles the complete process of selecting, compressing, and uploading an image
 * @param file - The image file to process
 * @param onProgress - Optional callback for progress updates
 * @returns Promise with the uploaded image URL
 */
export async function processAndUploadImage(
  file: File,
  onProgress?: (status: string) => void
): Promise<string> {
  try {
    onProgress?.('Compressing image...');
    const compressedBlob = await compressImage(file);

    onProgress?.('Uploading to server...');
    const imageUrl = await uploadImageToImgbb(compressedBlob, `photo_${Date.now()}`);

    onProgress?.('Done');
    return imageUrl;
  } catch (error) {
    onProgress?.('Error');
    throw error;
  }
}
