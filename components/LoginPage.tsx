import React from 'react';
import { XIcon, FacebookIcon, GoogleIcon, InstagramIcon, TelegramIcon } from './icons';

interface LoginPageProps {
    onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    // Імітація дії входу
    const handleOAuthLogin = (provider: string) => {
        console.log(`Logging in with ${provider}`);
        onLogin();
    };

    const providers = [
        { name: 'Google', icon: GoogleIcon, action: () => handleOAuthLogin('Google') },
        { name: 'Facebook', icon: FacebookIcon, action: () => handleOAuthLogin('Facebook') },
        { name: 'X.com', icon: XIcon, action: () => handleOAuthLogin('X.com') },
        { name: 'Telegram', icon: TelegramIcon, action: () => handleOAuthLogin('Telegram') },
        { name: 'Instagram', icon: InstagramIcon, action: () => handleOAuthLogin('Instagram') },
    ];

    return (
        <div className="min-h-screen bg-background text-text-primary flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm text-center">
                <h1 className="text-5xl font-bold text-primary mb-2">goyda.men</h1>
                <p className="text-text-secondary mb-8">Знайди свого тут.</p>
                
                <div className="space-y-3">
                    {providers.map((provider) => (
                        <button
                            key={provider.name}
                            onClick={provider.action}
                            className="w-full flex items-center justify-center space-x-3 py-3 px-4 bg-surface border border-border rounded-lg hover:bg-border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-focus"
                        >
                            <provider.icon className="w-6 h-6" />
                            <span className="font-semibold text-text-primary">Продовжити з {provider.name}</span>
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