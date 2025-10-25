// Fix: Define THEMES and MOCK_USERS constants.
import { Theme, User } from './types';

export const THEMES: Theme[] = [
  {
    id: 'light',
    name: 'Світла',
    colors: {
      'primary': '#6366F1', // Indigo 500
      'primary-focus': '#4F46E5', // Indigo 600
      'surface': '#FFFFFF', // White
      'background': '#F9FAFB', // Gray 50
      'border': '#E5E7EB', // Gray 200
      'text-primary': '#1F2937', // Gray 800
      'text-secondary': '#6B7280', // Gray 500
    },
  },
  {
    id: 'dark',
    name: 'Темна',
    colors: {
      'primary': '#818CF8', // Indigo 400
      'primary-focus': '#6366F1', // Indigo 500
      'surface': '#1F2937', // Gray 800
      'background': '#111827', // Gray 900
      'border': '#374151', // Gray 700
      'text-primary': '#F9FAFB', // Gray 50
      'text-secondary': '#9CA3AF', // Gray 400
    },
  },
];

const generateMockUsers = (): User[] => {
    const users: User[] = [];
    const roles: User['role'][] = ['Актив', 'Уні-актив', 'Уні-пассив', 'Пассив', 'Тільки орал'];
    const bodyTypes: User['bodyType'][] = ['Худий', 'Спортивний', 'Середній', 'Повний', 'Ведмідь', 'Мускулистий'];
    const relationshipStatuses: User['relationshipStatus'][] = ['Холостий', 'У відносинах', 'У відкритих відносинах', 'Одружений', 'Все складно'];
    const goals: string[] = ['Дружба', 'Романтичні стосунки', 'Casual зустрічі', 'Довгострокові стосунки', 'BDSM'];
    const interests: string[] = ['Подорожі', 'Кіно', 'Музика', 'Спорт', 'Технології', 'Мистецтво', 'Кулінарія'];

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

export const MOCK_USERS: User[] = generateMockUsers();

export const currentUser: User = {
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
