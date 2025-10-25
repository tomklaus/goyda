import { User } from '../types.js';

const API_BASE_URL = 'http://localhost:3001/api';

const SIMULATED_DELAY = 100; // Reduced delay since we're making real API calls

/**
 * Gets the main user's profile from the backend database.
 * @returns A promise that resolves to the User object.
 */
export const getMainUser = async (): Promise<User> => {
  return new Promise(async (resolve, reject) => {
    try {
      // For demo purposes, we'll use ID 0 for the main user
      const response = await fetch(`${API_BASE_URL}/users/0`);
      
      if (!response.ok) {
        // If user doesn't exist, create a default one
        const newUser = await createDefaultUser();
        resolve(newUser);
        return;
      }
      
      const user = await response.json();
      resolve(user);
    } catch (error) {
      console.error('Error fetching main user:', error);
      // Fallback to creating a default user if API fails
      const newUser = await createDefaultUser();
      resolve(newUser);
    }
  });
};

/**
 * Creates a default user profile
 * @returns A promise that resolves to the default User object.
 */
const createDefaultUser = async (): Promise<User> => {
  const defaultUser: User = {
    id: 0,
    name: 'Богдан',
    age: 29,
    distance: 0,
    avatarUrl: `https://i.pravatar.cc/300?u=current_user`,
    isOnline: true,
    photos: [
      `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=1000&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=1000&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop`,
    ],
    bio: 'Програміст з Києва. Люблю подорожі, нові технології та хорошу каву.',
    about: 'Я відкритий до спілкування, ціную чесність та інтелект. У вільний час займаюся спортом, читаю наукову фантастику та експериментую на кухні. Вважаю, що найкращий відпочинок - це зміна діяльності.',
    lookingFor: 'Шукаю партнера для серйозних стосунків, з яким можна буде як весело провести час, так і поговорити на глибокі теми. Почуття гумору та вміння підтримати розмову - великий плюс.',
    height: 182,
    weight: 78,
    role: 'Уні-актив',
    bodyType: 'Спортивний',
    relationshipStatus: 'Холостий',
    interests: ['Програмування', 'Подорожі', 'Спорт', 'Кава', 'Наукова фантастика', 'Кулінарія'],
    goals: ['Довгострокові стосунки', 'Дружба'],
    hivStatus: 'Негативний',
    alcohol: 'Соціально',
    smoking: 'Не курю',
    languages: ['Українська', 'Англійська', 'Польська'],
    socials: {
      instagram: `bogdan_dev`,
      telegram: `bogdan_dev`,
      spotify: 'spotify_user',
      tiktok: 'tiktok_user',
      email: 'bogdan@email.com'
    },
  };

  // Save the default user to the database
  return updateMainUser(defaultUser);
};

/**
 * Updates the main user's profile in the backend database.
 * @param updatedUser The updated user object.
 * @returns A promise that resolves to the saved User object.
 */
export const updateMainUser = async (updatedUser: User): Promise<User> => {
  return new Promise(async (resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/users`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedUser),
        });

        if (!response.ok) {
          throw new Error('Failed to update user');
        }

        const user = await response.json();
        resolve(user);
      } catch (error) {
        console.error('Error updating user:', error);
        reject(error);
      }
    }, SIMULATED_DELAY);
  });
};

/**
 * Gets the list of users from the backend database.
 * @returns A promise that resolves to an array of User objects.
 */
export const getMockUsers = async (): Promise<User[]> => {
  return new Promise(async (resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/users`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        
        const users = await response.json();
        resolve(users);
      } catch (error) {
        console.error('Error fetching users:', error);
        // Fallback to mock users if API fails
        resolve(await getFallbackMockUsers());
      }
    }, SIMULATED_DELAY);
  });
};

/**
 * Gets fallback mock users if the API fails
 * @returns A promise that resolves to an array of mock User objects.
 */
const getFallbackMockUsers = async (): Promise<User[]> => {
  const roles: User['role'][] = ['Актив', 'Уні-актив', 'Уні-пассив', 'Пассив', 'Тільки орал'];
  const bodyTypes: User['bodyType'][] = ['Худий', 'Спортивний', 'Середній', 'Повний', 'Ведмідь', 'Мускулистий'];
  const relationshipStatuses: User['relationshipStatus'][] = ['Холостий', 'У відносинах', 'У відкритих відносинах', 'Одружений', 'Все складно'];
  const goals: string[] = ['Дружба', 'Романтичні стосунки', 'Casual зустрічі', 'Довгострокові стосунки', 'BDSM'];
  const interests: string[] = ['Подорожі', 'Кіно', 'Музика', 'Спорт', 'Технології', 'Мистецтво', 'Кулінарія'];

  const users: User[] = [];
  for (let i = 1; i <= 20; i++) {
    users.push({
      id: i,
      name: `Користувач ${i}`,
      age: 18 + Math.floor(Math.random() * 25),
      distance: Math.round(Math.random() * 20 * 10) / 10,
      avatarUrl: `https://i.pravatar.cc/300?u=${i}`,
      isOnline: Math.random() > 0.4,
      photos: [
        `https://picsum.photos/seed/${i}a/400/600`,
        `https://picsum.photos/seed/${i}b/400/600`,
        `https://picsum.photos/seed/${i}c/400/600`,
        `https://picsum.photos/seed/${i}d/400/600`,
      ],
      bio: `Це біографія користувача ${i}. Я люблю довгі прогулянки по пляжу та кодувати на React.`,
      about: `Я - творча особистість з великою кількістю енергії. Шукаю натхнення в людях та нових місцях. Моє хобі - це фотографія, і я завжди готовий до спонтанних подорожей.`,
      lookingFor: `Шукаю серйозні стосунки з людиною, яка розділяє мої цінності. Важливо, щоб ти був чесним, добрим і мав почуття гумору.`,
      height: 165 + Math.floor(Math.random() * 30),
      weight: 60 + Math.floor(Math.random() * 40),
      role: roles[i % roles.length],
      bodyType: bodyTypes[i % bodyTypes.length],
      relationshipStatus: relationshipStatuses[i % relationshipStatuses.length],
      interests: interests.sort(() => 0.5 - Math.random()).slice(0, 3 + Math.floor(Math.random() * 3)),
      goals: goals.sort(() => 0.5 - Math.random()).slice(0, 1 + Math.floor(Math.random() * 2)),
      hivStatus: 'Волію не говорити',
      alcohol: 'Соціально',
      smoking: 'Не курю',
      languages: ['Українська', 'Англійська'],
      socials: {
        instagram: `user${i}`,
        telegram: `user${i}`,
      },
    });
  }
  return users;
};