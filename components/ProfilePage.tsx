import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { processAndUploadImage } from '../services/imageUpload';
import {
  ChevronLeftIcon, MoreHorizontalIcon, MapPinIcon, RulerIcon, ScaleIcon, HeartIcon,
  BriefcaseIcon, SparklesIcon, GiftIcon, UsersIcon, GlobeIcon, AtSignIcon, PhoneIcon,
  InstagramIcon, TelegramIcon, XIcon, PencilIcon, SaveIcon, ArrowUturnLeftIcon, TrashIcon,
  PlusIcon, ArrowLeftCircleIcon, ArrowRightCircleIcon, XCircleIcon, ChevronRightIcon
} from './icons';

interface ProfilePageProps {
  user: User;
  onClose: () => void;
  isCurrentUser: boolean;
  onProfileUpdate?: (updatedUser: User) => Promise<void>;
  onLogout?: () => void;
}

const InfoChip: React.FC<{ icon: React.ElementType, text: React.ReactNode }> = ({ icon: Icon, text }) => (
  <div className="flex items-center space-x-2 bg-background p-3 rounded-xl">
    <Icon className="w-5 h-5 text-text-secondary" />
    <span className="text-sm font-medium text-text-primary">{text}</span>
  </div>
);

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-primary/10 text-primary text-sm font-semibold px-3 py-1.5 rounded-full">
    {children}
  </div>
);

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onClose, isCurrentUser, onProfileUpdate, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const [editedUser, setEditedUser] = useState<User>(user);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setEditedUser(user);
  }, [user]);

  const handleSave = async () => {
    if (!onProfileUpdate) return;
    setIsSaving(true);
    try {
      // Update avatarUrl to be the first photo
      const userToSave = {
        ...editedUser,
        avatarUrl: editedUser.photos[0] || editedUser.avatarUrl
      };
      await onProfileUpdate(userToSave);
    } catch (error) {
      console.error("Failed to save profile", error);
      // Optionally show an error to the user
    } finally {
      setIsSaving(false);
      setIsEditing(false);
    }
  };
  
  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditedUser(prev => ({ ...prev, [name]: value }));
  };
  
  const handleTagsChange = (field: 'interests' | 'goals', value: string) => {
    const tags = value.split(',').map(tag => tag.trim()).filter(Boolean);
    setEditedUser(prev => ({ ...prev, [field]: tags }));
  };

  const handleDeletePhoto = (index: number) => {
    setEditedUser(prev => {
      const newPhotos = prev.photos.filter((_, i) => i !== index);
      return {
        ...prev,
        photos: newPhotos,
        avatarUrl: newPhotos[0] || prev.avatarUrl
      };
    });
  };

  const handleAddPhoto = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      if (editedUser.photos.length >= 6) {
        alert('Maximum 6 photos allowed');
        return;
      }

      setIsUploading(true);
      setUploadStatus('Compressing...');
      try {
        const imageUrl = await processAndUploadImage(file, setUploadStatus);
        setEditedUser(prev => ({
          ...prev,
          photos: [...prev.photos, imageUrl]
        }));
        setUploadStatus('');
      } catch (error) {
        console.error('Failed to upload image:', error);
        alert('Failed to upload image. Please try again.');
        setUploadStatus('');
      } finally {
        setIsUploading(false);
      }
    };
    input.click();
  };
  
  const handleMovePhoto = (index: number, direction: 'left' | 'right') => {
    const newPhotos = [...editedUser.photos];
    const targetIndex = direction === 'left' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newPhotos.length) return;
    [newPhotos[index], newPhotos[targetIndex]] = [newPhotos[targetIndex], newPhotos[index]];
    setEditedUser(prev => ({ ...prev, photos: newPhotos, avatarUrl: newPhotos[0] }));
  };

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextLightboxImage = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (lightboxIndex !== null) {
          setLightboxIndex((lightboxIndex + 1) % editedUser.photos.length);
      }
  };

  const socialIcons: { [key: string]: React.ElementType } = {
    instagram: InstagramIcon,
    telegram: TelegramIcon,
    x: XIcon,
    email: AtSignIcon,
    phone: PhoneIcon,
    spotify: SparklesIcon,
    tiktok: SparklesIcon,
  };

  const renderPhotoGrid = (photos: string[]) => {
    const renderImage = (src: string, index: number) => (
      <div 
        key={index} 
        className="relative overflow-hidden rounded-2xl bg-background aspect-square group"
        onClick={() => !isEditing && openLightbox(index)}
      >
        {index === 0 && isCurrentUser && (
          <div className="absolute top-2 left-2 z-20 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
            Avatar
          </div>
        )}
        <img 
          src={src} 
          alt={`${user.name} photo ${index + 1}`} 
          className="w-full h-full object-cover cursor-pointer transition-transform duration-300 hover:scale-105" 
          loading="lazy" 
        />
        {isEditing && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={(e) => { e.stopPropagation(); handleMovePhoto(index, 'left'); }} 
              className="p-1.5 text-white disabled:opacity-30" 
              disabled={index === 0}
            >
              <ArrowLeftCircleIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); handleDeletePhoto(index); }} 
              className="p-1.5 text-white"
            >
              <TrashIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); handleMovePhoto(index, 'right'); }} 
              className="p-1.5 text-white disabled:opacity-30" 
              disabled={index === photos.length - 1}
            >
              <ArrowRightCircleIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
    return (
      <>
        {/* Mobile layout - 3 columns */}
        <div className="md:hidden">
          <div className="grid grid-cols-3 gap-2">
            {photos.map((p, i) => renderImage(p, i))}
            {isEditing && photos.length < 6 && (
              <button 
                onClick={handleAddPhoto}
                disabled={isUploading}
                className="aspect-square rounded-2xl border-2 border-dashed border-border bg-surface flex flex-col items-center justify-center text-text-secondary hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <div className="flex flex-col items-center gap-1">
                    <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-xs">{uploadStatus}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <PlusIcon className="w-6 h-6" />
                  </div>
                )}
              </button>
            )}
          </div>
        </div>
        
        {/* Desktop layout - left side photos */}
        <div className="hidden md:block">
          <div className="grid grid-cols-3 gap-3">
            {photos.map((p, i) => renderImage(p, i))}
            {isEditing && photos.length < 6 && (
              <button 
                onClick={handleAddPhoto}
                disabled={isUploading}
                className="aspect-square rounded-2xl border-2 border-dashed border-border bg-surface flex flex-col items-center justify-center text-text-secondary hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <div className="flex flex-col items-center gap-1">
                    <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-xs">{uploadStatus}</span>
                  </div>
                ) : (
                  <PlusIcon className="w-8 h-8" />
                )}
              </button>
            )}
          </div>
        </div>
      </>
    );
  };

  const containerClass = isCurrentUser ? "pb-16" : "fixed inset-0 bg-background z-[60] overflow-y-auto";

  return (
    <div className={containerClass}>
      <div className="relative">
        {/* Header */}
        <div className={`sticky top-0 z-10 flex items-center justify-between p-3 md:p-4 ${isCurrentUser ? '' : 'bg-background/80 backdrop-blur-md'}`}>
          {!isCurrentUser ? (
            <button onClick={onClose} className="p-2 -ml-2">
              <ChevronLeftIcon className="w-6 h-6 text-text-primary" />
            </button>
          ) : <div className="w-10"></div>}

          <span className="font-bold text-text-primary text-lg">{user.name}</span>

          {isCurrentUser ? (
            <div className="flex items-center space-x-2">
              {isEditing ? (
                <>
                  <button onClick={handleCancel} className="p-2 text-text-secondary hover:text-red-500 transition-colors disabled:opacity-50" disabled={isSaving || isUploading}><ArrowUturnLeftIcon className="w-6 h-6" /></button>
                  <button onClick={handleSave} className="p-2 text-text-secondary hover:text-green-500 transition-colors disabled:opacity-50" disabled={isSaving || isUploading}>
                    {isSaving ? (
                      <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <SaveIcon className="w-6 h-6" />
                    )}
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => setIsEditing(true)} className="p-2 text-text-secondary hover:text-primary transition-colors"><PencilIcon className="w-6 h-6" /></button>
                  {onLogout && (
                    <button 
                      onClick={onLogout} 
                      className="p-2 text-text-secondary hover:text-red-500 transition-colors"
                      title="Вийти з аккаунта"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                    </button>
                  )}
                </>
              )}
            </div>
          ) : (
            <button className="p-2 -mr-2">
              <MoreHorizontalIcon className="w-6 h-6 text-text-primary" />
            </button>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden p-3 space-y-4">
          {/* Photo Gallery */}
          <div>
            {renderPhotoGrid(editedUser.photos)}
          </div>
          
          {/* User Info */}
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{editedUser.name}, {editedUser.age}</h1>
            <div className="flex items-center space-x-2 text-text-secondary mt-2">
              <MapPinIcon className="w-5 h-5" />
              <span className="text-sm">{user.distance > 0 ? `${user.distance} км від вас` : 'Київ'}</span>
              {user.isOnline && <div className="w-2.5 h-2.5 bg-green-400 rounded-full"></div>}
            </div>
          </div>

          {/* Bio */}
          {isEditing ? (
            <textarea name="bio" value={editedUser.bio} onChange={handleInputChange} className="w-full p-2 bg-surface border border-border rounded-lg text-sm" rows={2}></textarea>
          ) : (
            <p className="text-text-primary text-sm leading-relaxed">{user.bio}</p>
          )}

          {/* Basic Stats */}
          <div className="grid grid-cols-2 gap-2">
            <InfoChip icon={RulerIcon} text={isEditing ? <input name="height" type="number" value={editedUser.height} onChange={handleInputChange} className="w-full bg-transparent text-sm"/> : `${user.height} см`} />
            <InfoChip icon={ScaleIcon} text={isEditing ? <input name="weight" type="number" value={editedUser.weight} onChange={handleInputChange} className="w-full bg-transparent text-sm"/> : `${user.weight} кг`} />
            <InfoChip icon={BriefcaseIcon} text={isEditing ? (
              <select name="role" value={editedUser.role} onChange={handleInputChange} className="w-full bg-transparent text-sm">
                {['Актив', 'Уні-актив', 'Уні-пассив', 'Пассив', 'Тільки орал'].map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            ) : user.role} />
            <InfoChip icon={HeartIcon} text={isEditing ? (
              <select name="relationshipStatus" value={editedUser.relationshipStatus} onChange={handleInputChange} className="w-full bg-transparent text-sm">
                {['Холостий', 'У відносинах', 'У відкритих відносинах', 'Одружений', 'Все складно'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            ) : user.relationshipStatus} />
          </div>

          {/* About */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-text-primary">Про мене</h2>
            {isEditing ? (
              <textarea name="about" value={editedUser.about} onChange={handleInputChange} className="w-full p-2 bg-surface border border-border rounded-lg text-sm" rows={3}></textarea>
            ) : (
              <p className="text-text-secondary text-sm leading-relaxed">{user.about}</p>
            )}
          </div>
          
          {/* Interests */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-text-primary">Інтереси</h2>
            {isEditing ? (
              <input type="text" value={editedUser.interests.join(', ')} onChange={(e) => handleTagsChange('interests', e.target.value)} className="w-full p-2 bg-surface border border-border rounded-lg text-sm" placeholder="Введіть інтереси через кому" />
            ) : (
              <div className="flex flex-wrap gap-2">
                {user.interests.map(interest => <Tag key={interest}>{interest}</Tag>)}
              </div>
            )}
          </div>

          {/* Goals */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-text-primary">Цілі</h2>
            {isEditing ? (
              <input type="text" value={editedUser.goals.join(', ')} onChange={(e) => handleTagsChange('goals', e.target.value)} className="w-full p-2 bg-surface border border-border rounded-lg text-sm" placeholder="Введіть цілі через кому" />
            ) : (
              <div className="flex flex-wrap gap-2">
                {user.goals.map(goal => <Tag key={goal}>{goal}</Tag>)}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Layout - Grid Layout (Photos left, Info right) */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto">
          {/* Left Column - Photos */}
          <div className="lg:col-span-1">
            {renderPhotoGrid(editedUser.photos)}
          </div>
          
          {/* Right Column - Information */}
          <div className="lg:col-span-2 space-y-5">
            {/* User Info */}
            <div>
              <h1 className="text-3xl font-bold text-text-primary">{editedUser.name}, {editedUser.age}</h1>
              <div className="flex items-center space-x-2 text-text-secondary mt-2">
                <MapPinIcon className="w-5 h-5" />
                <span>{user.distance > 0 ? `${user.distance} км від вас` : 'Київ'}</span>
                {user.isOnline && <div className="w-2.5 h-2.5 bg-green-400 rounded-full"></div>}
              </div>
            </div>

            {/* Bio */}
            {isEditing ? (
              <textarea name="bio" value={editedUser.bio} onChange={handleInputChange} className="w-full p-3 bg-surface border border-border rounded-xl" rows={2}></textarea>
            ) : (
              <p className="text-text-primary leading-relaxed">{user.bio}</p>
            )}

            {/* Basic Stats */}
            <div className="grid grid-cols-2 gap-3">
              <InfoChip icon={RulerIcon} text={isEditing ? <input name="height" type="number" value={editedUser.height} onChange={handleInputChange} className="w-full bg-transparent"/> : `${user.height} см`} />
              <InfoChip icon={ScaleIcon} text={isEditing ? <input name="weight" type="number" value={editedUser.weight} onChange={handleInputChange} className="w-full bg-transparent"/> : `${user.weight} кг`} />
              <InfoChip icon={BriefcaseIcon} text={isEditing ? (
                <select name="role" value={editedUser.role} onChange={handleInputChange} className="w-full bg-transparent">
                  {['Актив', 'Уні-актив', 'Уні-пассив', 'Пассив', 'Тільки орал'].map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              ) : user.role} />
              <InfoChip icon={HeartIcon} text={isEditing ? (
                <select name="relationshipStatus" value={editedUser.relationshipStatus} onChange={handleInputChange} className="w-full bg-transparent">
                  {['Холостий', 'У відносинах', 'У відкритих відносинах', 'Одружений', 'Все складно'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              ) : user.relationshipStatus} />
            </div>

            {/* About */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-text-primary">Про мене</h2>
              {isEditing ? (
                <textarea name="about" value={editedUser.about} onChange={handleInputChange} className="w-full p-3 bg-surface border border-border rounded-xl" rows={3}></textarea>
              ) : (
                <p className="text-text-secondary leading-relaxed">{user.about}</p>
              )}
            </div>
            
            {/* Interests */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-text-primary">Інтереси</h2>
              {isEditing ? (
                <input type="text" value={editedUser.interests.join(', ')} onChange={(e) => handleTagsChange('interests', e.target.value)} className="w-full p-3 bg-surface border border-border rounded-xl" placeholder="Введіть інтереси через кому" />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {user.interests.map(interest => <Tag key={interest}>{interest}</Tag>)}
                </div>
              )}
            </div>

            {/* Goals */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-text-primary">Цілі</h2>
              {isEditing ? (
                <input type="text" value={editedUser.goals.join(', ')} onChange={(e) => handleTagsChange('goals', e.target.value)} className="w-full p-3 bg-surface border border-border rounded-xl" placeholder="Введіть цілі через кому" />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {user.goals.map(goal => <Tag key={goal}>{goal}</Tag>)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
       {lightboxIndex !== null && (
            <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4" onClick={closeLightbox}>
                <button onClick={closeLightbox} className="absolute top-4 right-4 text-white z-10 p-2">
                    <XCircleIcon className="w-8 h-8" />
                </button>
                {lightboxIndex !== null && lightboxIndex > 0 && (
                    <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            setLightboxIndex(lightboxIndex - 1); 
                        }} 
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white p-2 bg-black/30 rounded-full"
                    >
                        <ChevronLeftIcon className="w-6 h-6" />
                    </button>
                )}
                <img
                    src={editedUser.photos[lightboxIndex]}
                    alt={`${user.name} photo ${lightboxIndex + 1}`}
                    className="max-w-full max-h-full object-contain"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (lightboxIndex !== null) {
                            setLightboxIndex((lightboxIndex + 1) % editedUser.photos.length);
                        }
                    }}
                />
                {editedUser.photos.length > 1 && lightboxIndex !== null && lightboxIndex < editedUser.photos.length - 1 && (
                    <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            setLightboxIndex((lightboxIndex + 1) % editedUser.photos.length); 
                        }} 
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white p-2 bg-black/30 rounded-full"
                    >
                        <ChevronRightIcon className="w-6 h-6" />
                    </button>
                )}
            </div>
        )}
    </div>
  );
};

export default ProfilePage;