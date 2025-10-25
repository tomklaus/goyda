// Fix: Create the BottomNav component.
import React from 'react';
import { SearchIcon, RssIcon, MessageIcon, ActivityIcon, UserIcon } from './icons';

interface BottomNavProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { key: 'search', icon: SearchIcon, label: 'Пошук' },
    { key: 'feed', icon: RssIcon, label: 'Стрічка' },
    { key: 'chat', icon: MessageIcon, label: 'Чати' },
    { key: 'activity', icon: ActivityIcon, label: 'Активність' },
    { key: 'profile', icon: UserIcon, label: 'Профіль' },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md shadow-inner z-50 border-t border-border">
      <nav className="container mx-auto h-full grid grid-cols-5 items-center px-2">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveTab(item.key)}
            className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${
              activeTab === item.key ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </footer>
  );
};

export default BottomNav;
