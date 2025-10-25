import React from 'react';
import { User } from '../types';

interface UserProfileCardProps {
  user: User;
}

const UserProfileCard: React.FC<UserProfileCardProps> = ({ user }) => {
  return (
    <div className="relative aspect-square bg-surface rounded-lg overflow-hidden shadow-sm transition-transform hover:scale-105 group">
      <img
        src={user.avatarUrl}
        alt={user.name}
        loading="lazy"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
        <div className="flex items-center space-x-1.5">
          {user.isOnline && (
            <div className="w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-black/50"></div>
          )}
          <p className="font-bold text-sm truncate">{user.name}</p>
        </div>
        <p className="text-xs opacity-80">{user.age} років · {user.distance} км</p>
      </div>
    </div>
  );
};

export default UserProfileCard;