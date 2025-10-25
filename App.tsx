import React, { useState, useEffect, useMemo } from 'react';
import BottomNav from './components/BottomNav';
import UserProfileCard from './components/UserProfileCard';
import ThemeSwitcher from './components/ThemeSwitcher';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import { THEMES } from './constants';
import { Theme, User } from './types';
import { getMainUser, getMockUsers, updateMainUser } from './services/api';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Check if user was previously logged in
    const savedLoginState = localStorage.getItem('isLoggedIn');
    return savedLoginState === 'true';
  });
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<Theme>(THEMES[0]);
  const [isThemeSwitcherOpen, setIsThemeSwitcherOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('search');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [mainUser, setMainUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  
  // Persist login state to localStorage
  useEffect(() => {
    localStorage.setItem('isLoggedIn', String(isLoggedIn));
  }, [isLoggedIn]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedMainUser, fetchedUsers] = await Promise.all([
          getMainUser(),
          getMockUsers(),
        ]);
        setMainUser(fetchedMainUser);
        setUsers(fetchedUsers);
      } catch (error) {
        console.error("Failed to fetch initial data", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  useEffect(() => {
    // Apply theme colors as CSS variables to the root element
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value as string);
    });
    root.style.backgroundColor = 'var(--color-background)';
    root.style.color = 'var(--color-text-primary)';
  }, [theme]);

  useEffect(() => {
    if (selectedUser) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedUser]);
  
  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    // Reset user data
    setMainUser(null);
    setSelectedUser(null);
  };
  
  const handleThemeClick = () => {
    setIsThemeSwitcherOpen(true);
  };
  
  const handleThemeClose = () => {
    setIsThemeSwitcherOpen(false);
  };
  
  const handleSetTheme = (selectedTheme: Theme) => {
    setTheme(selectedTheme);
  };
  
  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
  };

  const handleProfileClose = () => {
      setSelectedUser(null);
  };

  const handleProfileUpdate = async (updatedUser: User) => {
    try {
        const savedUser = await updateMainUser(updatedUser);
        setMainUser(savedUser);
    } catch (error) {
        console.error("Failed to save user via API", error);
        // Optionally show an error message to the user
    }
  };

  const currentContent = useMemo(() => {
      if (isLoading || !mainUser) {
          return (
              <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
                  <svg className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
              </div>
          );
      }

      switch (activeTab) {
          case 'search':
              return (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 p-2">
                      {users.map((user) => (
                          <div key={user.id} onClick={() => handleUserSelect(user)}>
                              <UserProfileCard user={user} />
                          </div>
                      ))}
                  </div>
              );
          case 'profile':
              return <ProfilePage user={mainUser} onClose={() => setActiveTab('search')} isCurrentUser={true} onProfileUpdate={handleProfileUpdate} onLogout={handleLogout} />;
          case 'feed':
          case 'chat':
          case 'activity':
              return <div className="flex items-center justify-center h-full"><p className="text-text-secondary">Цей розділ у розробці.</p></div>;
          default:
              return null;
      }
  }, [activeTab, mainUser, users, isLoading]);
  
  // Show loading spinner while checking login state and fetching data
  if (isLoading && isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <svg className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }
  
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }
  
  return (
    <div className="bg-background min-h-screen">
      
      <main className="pb-16 container mx-auto">
        {currentContent}
      </main>
      
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <ThemeSwitcher
        isOpen={isThemeSwitcherOpen}
        onClose={handleThemeClose}
        currentTheme={theme}
        setTheme={handleSetTheme}
      />

      {selectedUser && (
        <ProfilePage user={selectedUser} onClose={handleProfileClose} isCurrentUser={false} />
      )}
    </div>
  );
};

export default App;