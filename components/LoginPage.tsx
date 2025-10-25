import React, { useState } from 'react';
import { XIcon, FacebookIcon, GoogleIcon, TelegramIcon, DiscordIcon } from './icons';

interface LoginPageProps {
    onShowCommunityRules: (oauthData: OAuthData) => void;
}

export interface OAuthData {
    provider: 'google' | 'facebook' | 'twitter' | 'telegram' | 'discord';
    providerId: string;
    email?: string;
    name: string;
    picture?: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ onShowCommunityRules }) => {
    const [isLoading, setIsLoading] = useState<string | null>(null);

    // Simulate OAuth response with mock data
    const simulateOAuthResponse = (provider: 'google' | 'facebook' | 'twitter' | 'telegram' | 'discord'): OAuthData => {
        const mockData: Record<string, OAuthData> = {
            google: {
                provider: 'google',
                providerId: `google_${Date.now()}`,
                email: 'user@gmail.com',
                name: 'Іван Петренко',
                picture: 'https://i.pravatar.cc/150?img=12',
            },
            facebook: {
                provider: 'facebook',
                providerId: `facebook_${Date.now()}`,
                email: 'user@facebook.com',
                name: 'Олександр Шевченко',
                picture: 'https://i.pravatar.cc/150?img=33',
            },
            twitter: {
                provider: 'twitter',
                providerId: `twitter_${Date.now()}`,
                email: 'user@x.com',
                name: 'Максим Коваленко',
                picture: 'https://i.pravatar.cc/150?img=68',
            },
            telegram: {
                provider: 'telegram',
                providerId: `telegram_${Date.now()}`,
                // Telegram doesn't provide email by default
                name: 'Андрій Мельник',
                picture: 'https://i.pravatar.cc/150?img=51',
            },
            discord: {
                provider: 'discord',
                providerId: `discord_${Date.now()}`,
                email: 'user@discord.com',
                name: 'Дмитро Бондаренко',
                picture: 'https://i.pravatar.cc/150?img=15',
            },
        };

        return mockData[provider];
    };

    // Handle OAuth login
    const handleOAuthLogin = async (provider: 'google' | 'facebook' | 'twitter' | 'telegram' | 'discord') => {
        setIsLoading(provider);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const oauthData = simulateOAuthResponse(provider);
        onShowCommunityRules(oauthData);
        setIsLoading(null);
    };

    const providers = [
        { id: 'google' as const, name: 'Google', icon: GoogleIcon, color: '#DB4437' },
        { id: 'facebook' as const, name: 'Facebook', icon: FacebookIcon, color: '#4267B2' },
        { id: 'twitter' as const, name: 'X.com', icon: XIcon, color: '#000000' },
        { id: 'telegram' as const, name: 'Telegram', icon: TelegramIcon, color: '#0088CC' },
        { id: 'discord' as const, name: 'Discord', icon: DiscordIcon, color: '#5865F2' },
    ];

    return (
        <div className="min-h-screen bg-background text-text-primary flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm text-center">
                <h1 className="text-5xl font-bold text-primary mb-2">goyda.men</h1>
                <p className="text-text-secondary mb-8">Знайди свого тут.</p>
                
                <div className="space-y-3">
                    {providers.map((provider) => (
                        <button
                            key={provider.id}
                            onClick={() => handleOAuthLogin(provider.id)}
                            disabled={isLoading !== null}
                            className="w-full flex items-center justify-center space-x-3 py-3 px-4 bg-surface border border-border rounded-lg hover:bg-border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-focus disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{
                                opacity: isLoading && isLoading !== provider.id ? 0.5 : 1,
                            }}
                        >
                            {isLoading === provider.id ? (
                                <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <provider.icon className="w-6 h-6" />
                            )}
                            <span className="font-semibold text-text-primary">
                                {isLoading === provider.id ? 'Завантаження...' : `Продовжити з ${provider.name}`}
                            </span>
                        </button>
                    ))}
                </div>

                <p className="text-xs text-text-secondary mt-8">
                    Натискаючи "Продовжити", ви погоджуєтеся з нашими{' '}
                    <a href="#" className="underline hover:text-text-primary">Умовами використання</a> та{' '}
                    <a href="#" className="underline hover:text-text-primary">Політикою конфіденційності</a>.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;