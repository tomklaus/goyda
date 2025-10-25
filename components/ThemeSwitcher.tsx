
import React from 'react';
import { THEMES } from '../constants';
import { Theme } from '../types';
import { CheckIcon } from './icons';

interface ThemeSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ isOpen, onClose, currentTheme, setTheme }) => {
  if (!isOpen) return null;

  const handleThemeSelect = (theme: Theme) => {
    setTheme(theme);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" 
      onClick={onClose}
    >
      <div 
        className="w-full max-w-sm bg-surface rounded-xl shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-text-primary mb-4">Оберіть тему</h2>
        <div className="space-y-2">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handleThemeSelect(theme)}
              className="w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors bg-background hover:bg-border"
            >
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                <span className="font-semibold text-text-primary">{theme.name}</span>
              </div>
              {currentTheme.id === theme.id && <CheckIcon className="w-5 h-5 text-primary" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
