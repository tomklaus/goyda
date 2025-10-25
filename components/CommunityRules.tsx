import React, { useState } from 'react';
import { ChevronLeftIcon, CheckIcon } from './icons';

interface CommunityRulesProps {
    onAccept: () => void;
    onBack: () => void;
}

const CommunityRules: React.FC<CommunityRulesProps> = ({ onAccept, onBack }) => {
    const [isAccepted, setIsAccepted] = useState(false);
    const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const element = e.currentTarget;
        const isAtBottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 50;
        if (isAtBottom && !hasScrolledToBottom) {
            setHasScrolledToBottom(true);
        }
    };

    const handleAccept = () => {
        if (isAccepted) {
            onAccept();
        }
    };

    return (
        <div className="min-h-screen bg-background text-text-primary flex flex-col">
            {/* Header */}
            <div className="sticky top-0 bg-surface border-b border-border z-10">
                <div className="container mx-auto px-4 py-4 flex items-center">
                    <button
                        onClick={onBack}
                        className="p-2 hover:bg-border rounded-full transition-colors mr-3"
                        aria-label="Назад"
                    >
                        <ChevronLeftIcon className="w-6 h-6" />
                    </button>
                    <h1 className="text-2xl font-bold">Правила спільноти</h1>
                </div>
            </div>

            {/* Scrollable Content */}
            <div 
                className="flex-1 overflow-y-auto p-4 md:p-8"
                onScroll={handleScroll}
            >
                <div className="max-w-3xl mx-auto space-y-6">
                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h2 className="text-xl font-bold text-primary mb-4">Ласкаво просимо до goyda.men!</h2>
                        <p className="text-text-secondary mb-4">
                            Наша платформа створена для безпечного та комфортного спілкування. 
                            Будь ласка, ознайомтеся з правилами користування сервісом.
                        </p>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">1. Вікове обмеження</h3>
                        <p className="text-text-secondary">
                            Використання сервісу дозволено тільки особам, які досягли 18 років. 
                            Реєструючись, ви підтверджуєте, що вам виповнилось 18 або більше років.
                        </p>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">2. Модерація контенту спільнотою</h3>
                        <p className="text-text-secondary mb-3">
                            Ми використовуємо систему модерації контенту спільнотою. Якщо ваш пост або коментар отримає певну кількість скарг, він буде автоматично видалений.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li>Публікуйте тільки відповідний контент</li>
                            <li>Не розповсюджуйте спам або рекламу</li>
                            <li>Не публікуйте образливий або дискримінаційний контент</li>
                            <li>Поважайте інших користувачів</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">3. Система блокування</h3>
                        <p className="text-text-secondary mb-3">
                            Ви можете заблокувати будь-якого користувача. При блокуванні:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li>Ви не побачите профіль заблокованого користувача</li>
                            <li>Заблокований користувач не побачить ваш профіль</li>
                            <li>Обмін повідомленнями буде неможливим</li>
                            <li>Ви можете розблокувати користувача в будь-який момент</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">4. Система запитів</h3>
                        <p className="text-text-secondary mb-3">
                            Деякі функції потребують дозволу іншого користувача:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li><strong>Скриті фото:</strong> Запит на перегляд скритої галереї. Користувач може прийняти або відхилити запит</li>
                            <li><strong>Дзвінки:</strong> Запит на голосові та відеодзвінки. Потрібен дозвіл для здійснення дзвінків</li>
                            <li>Після відхилення або відкликання запиту, повторний запит можливий через 10 днів</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">5. Конфіденційність</h3>
                        <p className="text-text-secondary mb-3">
                            Ваша конфіденційність важлива для нас:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li>Статус онлайн завжди видимий (не можна приховати)</li>
                            <li>Відстань до вас завжди видима іншим користувачам</li>
                            <li>Ваш список лайків та избранного приватний</li>
                            <li>Перегляди профілю автоматично очищуються щотижня</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">6. Заборонені дії</h3>
                        <p className="text-text-secondary mb-3">
                            Категорично заборонено:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li>Переслідування або залякування інших користувачів</li>
                            <li>Розповсюдження незаконного контенту</li>
                            <li>Використання фейкових профілів або крадіжка ідентичності</li>
                            <li>Комерційна діяльність без дозволу адміністрації</li>
                            <li>Спам та масова розсилка</li>
                            <li>Дискримінація за будь-якою ознакою</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">7. Наслідки порушень</h3>
                        <p className="text-text-secondary mb-3">
                            За порушення правил:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li>Контент може бути видалений модераторами або автоматично</li>
                            <li>Після певної кількості скарг застосовується теневий бан</li>
                            <li>Серйозні порушення призводять до повного блокування акаунту</li>
                            <li>Акаунти автоматично видаляються після 1 року неактивності</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">8. Безпека</h3>
                        <p className="text-text-secondary mb-3">
                            Рекомендації щодо безпеки:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-text-secondary ml-4">
                            <li>Не діліться особистою інформацією (адреса, фінансові дані)</li>
                            <li>Зустрічайтеся в громадських місцях при першій зустрічі</li>
                            <li>Повідомте друзям про ваші плани зустрічі</li>
                            <li>Довіряйте своїй інтуїції - якщо щось здається підозрілим, заблокуйте користувача</li>
                            <li>Використовуйте функцію скарг для повідомлення про порушення</li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">9. Зміни правил</h3>
                        <p className="text-text-secondary">
                            Ми залишаємо за собою право змінювати ці правила. Користувачі будуть повідомлені про значні зміни. 
                            Продовження використання сервісу після змін означає прийняття нових правил.
                        </p>
                    </div>

                    <div className="bg-surface border border-border rounded-lg p-6 border-primary">
                        <h3 className="text-lg font-semibold mb-3 text-primary">Підтримка та скарги</h3>
                        <p className="text-text-secondary">
                            Якщо у вас виникли питання або ви хочете повідомити про порушення, 
                            скористайтеся системою скарг у додатку або зв'яжіться з підтримкою через розділ налаштувань.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer with Checkbox and Button */}
            <div className="sticky bottom-0 bg-surface border-t border-border p-4 md:p-6">
                <div className="max-w-3xl mx-auto space-y-4">
                    <label className="flex items-start space-x-3 cursor-pointer group">
                        <div className="relative flex-shrink-0 mt-1">
                            <input
                                type="checkbox"
                                checked={isAccepted}
                                onChange={(e) => setIsAccepted(e.target.checked)}
                                className="sr-only"
                            />
                            <div className={`w-6 h-6 border-2 rounded flex items-center justify-center transition-all ${
                                isAccepted 
                                    ? 'bg-primary border-primary' 
                                    : 'border-border group-hover:border-primary'
                            }`}>
                                {isAccepted && <CheckIcon className="w-4 h-4 text-white" />}
                            </div>
                        </div>
                        <span className="text-text-primary select-none">
                            Я прочитав(ла) та погоджуюся з Правилами спільноти
                        </span>
                    </label>

                    <button
                        onClick={handleAccept}
                        disabled={!isAccepted}
                        className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                            isAccepted
                                ? 'bg-primary text-white hover:bg-primary-focus'
                                : 'bg-surface text-text-secondary cursor-not-allowed border border-border'
                        }`}
                    >
                        Продовжити
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CommunityRules;
