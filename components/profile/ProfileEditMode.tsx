import React, { useState, useEffect, useRef } from 'react';
import { User, PhotoObject } from '../../types';
import { processPhoto } from '../../utils/photoProcessing';
import { STORAGE_KEYS, AUTO_SAVE_INTERVAL } from '../../constants/extendedRegistration';
import './ProfileEditMode.css';

interface ProfileEditModeProps {
  user: User;
  onSave: (updatedUser: Partial<User>) => Promise<void>;
  onCancel: () => void;
}

interface EditData extends Partial<User> {
  publicPhotos?: PhotoObject[];
  privatePhotos?: PhotoObject[];
}

const ProfileEditMode: React.FC<ProfileEditModeProps> = ({ user, onSave, onCancel }) => {
  const [editData, setEditData] = useState<EditData>({ ...user });
  const [originalData, setOriginalData] = useState<EditData>({ ...user });
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState<{ gallery: 'public' | 'private'; status: string } | null>(null);
  const [draggedPhoto, setDraggedPhoto] = useState<{ gallery: 'public' | 'private'; index: number } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ gallery: 'public' | 'private'; index: number } | null>(null);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-save setup
  useEffect(() => {
    const saveEditData = () => {
      try {
        const dataToSave = {
          ...editData,
          lastSaved: Date.now(),
        };
        localStorage.setItem(STORAGE_KEYS.editModeData, JSON.stringify(dataToSave));
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    };

    // Auto-save every 30 seconds
    autoSaveTimerRef.current = setInterval(saveEditData, AUTO_SAVE_INTERVAL);

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
      }
    };
  }, [editData]);

  // Load auto-saved data on mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEYS.editModeData);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        const lastSaved = parsed.lastSaved || 0;
        const hoursSince = (Date.now() - lastSaved) / (1000 * 60 * 60);

        // Only restore if saved within last 24 hours
        if (hoursSince < 24) {
          setEditData(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load auto-saved data:', error);
    }
  }, []);

  const handleInputChange = (field: keyof User, value: any) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (parentField: keyof User, childField: string, value: any) => {
    setEditData((prev) => ({
      ...prev,
      [parentField]: {
        ...(prev[parentField] as any),
        [childField]: value,
      },
    }));
  };

  const handlePhotoUpload = async (file: File, gallery: 'public' | 'private') => {
    const currentPhotos = gallery === 'public' ? (editData.publicPhotos || editData.photos || []) : (editData.privatePhotos || []);
    const maxPhotos = 6;

    if (currentPhotos.length >= maxPhotos) {
      alert(`Максимум ${maxPhotos} фото у ${gallery === 'public' ? 'публічній' : 'приватній'} галереї`);
      return;
    }

    setUploadingPhoto({ gallery, status: 'Обробка...' });

    try {
      const photoObject = await processPhoto(
        file,
        gallery,
        (status) => setUploadingPhoto({ gallery, status })
      );

      if (gallery === 'public') {
        setEditData((prev) => ({
          ...prev,
          publicPhotos: [...(prev.publicPhotos || prev.photos || []), photoObject],
        }));
      } else {
        setEditData((prev) => ({
          ...prev,
          privatePhotos: [...(prev.privatePhotos || []), photoObject],
        }));
      }

      setUploadingPhoto(null);
    } catch (error) {
      console.error('Photo upload failed:', error);
      alert(`Помилка завантаження: ${error instanceof Error ? error.message : 'Невідома помилка'}`);
      setUploadingPhoto(null);
    }
  };

  const handlePhotoDelete = (gallery: 'public' | 'private', index: number) => {
    setDeleteConfirm({ gallery, index });
  };

  const confirmPhotoDelete = () => {
    if (!deleteConfirm) return;

    const { gallery, index } = deleteConfirm;

    if (gallery === 'public') {
      const currentPhotos = editData.publicPhotos || editData.photos || [];
      if (currentPhotos.length <= 1) {
        alert('У публічній галереї має бути хоча б 1 фото');
        setDeleteConfirm(null);
        return;
      }
      setEditData((prev) => ({
        ...prev,
        publicPhotos: (prev.publicPhotos || prev.photos || []).filter((_, i) => i !== index),
      }));
    } else {
      setEditData((prev) => ({
        ...prev,
        privatePhotos: (prev.privatePhotos || []).filter((_, i) => i !== index),
      }));
    }

    setDeleteConfirm(null);
  };

  const handlePhotoDragStart = (gallery: 'public' | 'private', index: number) => {
    setDraggedPhoto({ gallery, index });
  };

  const handlePhotoDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handlePhotoDrop = (gallery: 'public' | 'private', dropIndex: number) => {
    if (!draggedPhoto || draggedPhoto.gallery !== gallery) {
      setDraggedPhoto(null);
      return;
    }

    const photos = gallery === 'public' 
      ? [...(editData.publicPhotos || editData.photos || [])]
      : [...(editData.privatePhotos || [])];

    const [movedPhoto] = photos.splice(draggedPhoto.index, 1);
    photos.splice(dropIndex, 0, movedPhoto);

    if (gallery === 'public') {
      setEditData((prev) => ({ ...prev, publicPhotos: photos }));
    } else {
      setEditData((prev) => ({ ...prev, privatePhotos: photos }));
    }

    setDraggedPhoto(null);
  };

  const movePhotoToGallery = (fromGallery: 'public' | 'private', index: number) => {
    const toGallery = fromGallery === 'public' ? 'private' : 'public';
    const fromPhotos = fromGallery === 'public' 
      ? [...(editData.publicPhotos || editData.photos || [])]
      : [...(editData.privatePhotos || [])];
    const toPhotos = toGallery === 'public' 
      ? [...(editData.publicPhotos || editData.photos || [])]
      : [...(editData.privatePhotos || [])];

    // Check limits
    if (toPhotos.length >= 6) {
      alert(`Максимум 6 фото у ${toGallery === 'public' ? 'публічній' : 'приватній'} галереї`);
      return;
    }
    if (fromGallery === 'public' && fromPhotos.length <= 1) {
      alert('У публічній галереї має бути хоча б 1 фото');
      return;
    }

    const [movedPhoto] = fromPhotos.splice(index, 1);
    movedPhoto.gallery = toGallery;
    toPhotos.push(movedPhoto);

    if (fromGallery === 'public') {
      setEditData((prev) => ({
        ...prev,
        publicPhotos: fromPhotos,
        privatePhotos: toPhotos,
      }));
    } else {
      setEditData((prev) => ({
        ...prev,
        publicPhotos: toPhotos,
        privatePhotos: fromPhotos,
      }));
    }
  };

  const setAsAvatar = (index: number) => {
    const photos = [...(editData.publicPhotos || editData.photos || [])];
    const [avatarPhoto] = photos.splice(index, 1);
    photos.unshift(avatarPhoto);
    setEditData((prev) => ({ ...prev, publicPhotos: photos }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Prepare data for API
      const updatedData: Partial<User> = { ...editData };
      
      // Clear auto-saved edit data
      localStorage.removeItem(STORAGE_KEYS.editModeData);

      await onSave(updatedData);
      setOriginalData({ ...editData });
    } catch (error) {
      console.error('Save failed:', error);
      alert('Помилка збереження профілю');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    if (JSON.stringify(editData) !== JSON.stringify(originalData)) {
      if (!window.confirm('Ви маєте незбережені зміни. Скасувати редагування?')) {
        return;
      }
    }
    
    // Restore original data
    setEditData({ ...originalData });
    
    // Clear auto-saved data
    localStorage.removeItem(STORAGE_KEYS.editModeData);
    
    onCancel();
  };

  const publicPhotos = editData.publicPhotos || editData.photos || [];
  const privatePhotos = editData.privatePhotos || [];

  return (
    <div className="profile-edit-mode">
      {/* Action Bar */}
      <div className="edit-action-bar">
        <h2>Редагування профілю</h2>
        <div className="action-buttons">
          <button
            className="cancel-button"
            onClick={handleCancelEdit}
            disabled={isSaving}
          >
            Скасувати
          </button>
          <button
            className="save-button"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? 'Збереження...' : 'Зберегти'}
          </button>
        </div>
      </div>

      {/* Photo Gallery Editing */}
      <div className="edit-section">
        <h3>Публічна галерея (1-6 фото)</h3>
        <div className="photo-edit-grid">
          {publicPhotos.map((photo, index) => (
            <div
              key={index}
              className={`photo-edit-item ${draggedPhoto?.gallery === 'public' && draggedPhoto.index === index ? 'dragging' : ''}`}
              draggable
              onDragStart={() => handlePhotoDragStart('public', index)}
              onDragOver={handlePhotoDragOver}
              onDrop={() => handlePhotoDrop('public', index)}
            >
              <img src={photo.url} alt={`Фото ${index + 1}`} />
              {index === 0 && <span className="avatar-badge">Аватар</span>}
              <div className="photo-controls">
                {index !== 0 && (
                  <button
                    className="control-btn set-avatar"
                    onClick={() => setAsAvatar(index)}
                    title="Зробити аватаром"
                  >
                    ⭐
                  </button>
                )}
                <button
                  className="control-btn move-gallery"
                  onClick={() => movePhotoToGallery('public', index)}
                  title="Перенести до приватної"
                >
                  🔒
                </button>
                <button
                  className="control-btn delete"
                  onClick={() => handlePhotoDelete('public', index)}
                  title="Видалити"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          {publicPhotos.length < 6 && (
            <label className="photo-upload-btn">
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                onChange={(e) => e.target.files?.[0] && handlePhotoUpload(e.target.files[0], 'public')}
                style={{ display: 'none' }}
              />
              <span className="upload-icon">+</span>
              <span className="upload-text">Додати фото</span>
            </label>
          )}
        </div>
        {uploadingPhoto?.gallery === 'public' && (
          <p className="upload-status">{uploadingPhoto.status}</p>
        )}
      </div>

      <div className="edit-section">
        <h3>Приватна галерея (0-6 фото)</h3>
        <div className="photo-edit-grid">
          {privatePhotos.map((photo, index) => (
            <div
              key={index}
              className={`photo-edit-item ${draggedPhoto?.gallery === 'private' && draggedPhoto.index === index ? 'dragging' : ''}`}
              draggable
              onDragStart={() => handlePhotoDragStart('private', index)}
              onDragOver={handlePhotoDragOver}
              onDrop={() => handlePhotoDrop('private', index)}
            >
              <img src={photo.url} alt={`Приватне фото ${index + 1}`} />
              <div className="photo-controls">
                <button
                  className="control-btn move-gallery"
                  onClick={() => movePhotoToGallery('private', index)}
                  title="Перенести до публічної"
                >
                  🔓
                </button>
                <button
                  className="control-btn delete"
                  onClick={() => handlePhotoDelete('private', index)}
                  title="Видалити"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          {privatePhotos.length < 6 && (
            <label className="photo-upload-btn">
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                onChange={(e) => e.target.files?.[0] && handlePhotoUpload(e.target.files[0], 'private')}
                style={{ display: 'none' }}
              />
              <span className="upload-icon">+</span>
              <span className="upload-text">Додати фото</span>
            </label>
          )}
        </div>
        {uploadingPhoto?.gallery === 'private' && (
          <p className="upload-status">{uploadingPhoto.status}</p>
        )}
      </div>

      {/* Basic Fields */}
      <div className="edit-section">
        <h3>Основна інформація</h3>
        <div className="form-grid">
          <div className="form-field">
            <label>Ім'я *</label>
            <input
              type="text"
              value={editData.name || ''}
              onChange={(e) => handleInputChange('name', e.target.value)}
              maxLength={50}
            />
          </div>
          <div className="form-field">
            <label>Місто *</label>
            <input
              type="text"
              value={editData.city || ''}
              onChange={(e) => handleInputChange('city', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label>Зріст (см) *</label>
            <input
              type="number"
              value={editData.height || ''}
              onChange={(e) => handleInputChange('height', parseInt(e.target.value))}
              min={140}
              max={220}
            />
          </div>
          <div className="form-field">
            <label>Вага (кг) *</label>
            <input
              type="number"
              value={editData.weight || ''}
              onChange={(e) => handleInputChange('weight', parseInt(e.target.value))}
              min={40}
              max={200}
            />
          </div>
          <div className="form-field">
            <label>Розмір (см)</label>
            <input
              type="number"
              value={editData.penisSize || ''}
              onChange={(e) => handleInputChange('penisSize', parseInt(e.target.value))}
              min={5}
              max={30}
            />
          </div>
        </div>
      </div>

      {/* About & Looking For */}
      <div className="edit-section">
        <h3>Про мене</h3>
        <textarea
          value={editData.about || ''}
          onChange={(e) => handleInputChange('about', e.target.value)}
          placeholder="Розкажіть про себе..."
          maxLength={500}
          rows={5}
        />
        <p className="char-count">{(editData.about || '').length} / 500</p>
      </div>

      <div className="edit-section">
        <h3>Я шукаю</h3>
        <textarea
          value={editData.lookingFor || ''}
          onChange={(e) => handleInputChange('lookingFor', e.target.value)}
          placeholder="Опишіть, кого ви шукаєте..."
          maxLength={500}
          rows={5}
        />
        <p className="char-count">{(editData.lookingFor || '').length} / 500</p>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Підтвердження видалення</h3>
            <p>Ви впевнені, що хочете видалити це фото?</p>
            <div className="modal-actions">
              <button className="cancel-button" onClick={() => setDeleteConfirm(null)}>
                Скасувати
              </button>
              <button className="delete-button" onClick={confirmPhotoDelete}>
                Видалити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileEditMode;
