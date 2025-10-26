// Extended Registration constants for 7-page registration flow
// Based on Profile Registration and Profile Page Redesign documentation

// Page 1: Role in sex options (updated with new option)
export const ROLE_OPTIONS = [
  { value: 'Актив', label: 'Актив' },
  { value: 'Уні-актив', label: 'Уні-актив' },
  { value: 'Універсал', label: 'Універсал' },
  { value: 'Уні-пасив', label: 'Уні-пасив' },
  { value: 'Пасив', label: 'Пасив' },
  { value: 'Тільки орал', label: 'Тільки орал' },
  { value: 'Секс не цікавить', label: 'Секс не цікавить' },
];

// Page 1: Dating goals (comprehensive list from design doc)
export const DATING_GOALS_OPTIONS = [
  { value: 'serious_relationships', label: 'Серйозні стосунки і створення пари' },
  { value: 'casual_dating', label: 'Легкі побачення без зобов\'язань' },
  { value: 'sexual_experiments', label: 'Сексуальні експерименти / пошук нового' },
  { value: 'friendship', label: 'Дружба та розширення кола спілкування' },
  { value: 'shared_interests', label: 'Спільні інтереси й хобі' },
  { value: 'travel_partner', label: 'Партнер для подорожей' },
  { value: 'flirt_romance', label: 'Флірт і романтика' },
  { value: 'emotional_support', label: 'Емоційна підтримка та взаєморозуміння' },
  { value: 'lgbtq_events', label: 'Відвідування подій/активностей LGBTQ+ разом' },
  { value: 'networking', label: 'Нетворкінг і професійні контакти' },
  { value: 'cohabitation', label: 'Спільне проживання або побутове партнерство' },
];

// Page 2: Commercial service type selection
export const COMMERCIAL_SERVICE_TYPES = [
  { value: 'open', label: 'Так — Я відкритий до всього', description: '' },
  { value: 'non-commercial', label: 'Ні — Тільки романтика і спілкування', description: '' },
  { value: 'commercial-only', label: 'Тільки для комерції — Строго по ділу', description: 'Додасться знак 💲 до ніку' },
];

// Page 2a: Commercial service formats
export const COMMERCIAL_SERVICE_FORMATS = [
  { value: 'escort', label: 'Супровід на події/зустрічі' },
  { value: 'intimate', label: 'Інтимні зустрічі' },
  { value: 'massage', label: 'Масаж' },
  { value: 'online', label: 'Онлайн-формати (відеодзвінки, чат)' },
  { value: 'content', label: 'Спільна зйомка контенту 18+' },
];

// Page 2a: Commercial role options
export const COMMERCIAL_ROLE_OPTIONS = [
  { value: 'Актив', label: 'Актив' },
  { value: 'Пасив', label: 'Пасив' },
  { value: 'Універсал', label: 'Універсал' },
];

// Page 2a: Location formats
export const COMMERCIAL_LOCATION_FORMATS = [
  { value: 'incall', label: 'Приймаю у себе (incall)' },
  { value: 'outcall', label: 'Виїжджаю до клієнта (outcall)' },
  { value: 'online_only', label: 'Тільки онлайн-формат' },
];

// Page 2a: Geography coverage (shown if outcall selected)
export const COMMERCIAL_GEOGRAPHY_OPTIONS = [
  { value: 'city', label: 'У межах міста' },
  { value: 'region', label: 'У межах області' },
  { value: 'country', label: 'По всій країні' },
  { value: 'abroad', label: 'За кордон' },
];

// Page 2a: Availability schedule
export const COMMERCIAL_AVAILABILITY_OPTIONS = [
  { value: 'weekdays', label: 'Будні дні' },
  { value: 'weekends', label: 'Вихідні дні' },
  { value: 'daytime', label: 'Денний час' },
  { value: 'evening', label: 'Вечірній час' },
  { value: 'night', label: 'Нічний час' },
];

// Page 2a: Minimum notice time
export const COMMERCIAL_MIN_NOTICE_OPTIONS = [
  { value: 1, label: '1 година' },
  { value: 3, label: '3 години' },
  { value: 6, label: '6 годин' },
  { value: 24, label: '24 години' },
];

// Page 2a: Minimum duration
export const COMMERCIAL_MIN_DURATION_OPTIONS = [
  { value: 30, label: '30 хвилин' },
  { value: 60, label: '1 година' },
  { value: 120, label: '2 години' },
  { value: 0, label: 'Інше' }, // Triggers custom input
];

// Page 2a: Mandatory conditions
export const COMMERCIAL_CONDITIONS_OPTIONS = [
  { value: 'sober', label: 'Зустрічі лише у тверезому стані' },
  { value: 'hygiene', label: 'Обов\'язкова гігієна та охайність' },
  { value: 'no_hidden_recording', label: 'Заборонена прихована зйомка' },
  { value: 'public_first_meet', label: 'Перша зустріч у громадському місці' },
];

// Page 2a: Protection and health
export const COMMERCIAL_PROTECTION_OPTIONS = [
  { value: 'always_condoms', label: 'Завжди використовую захист (презервативи)' },
  { value: 'prep', label: 'Приймаю PrEP' },
];

// Page 2a: Photo/video consent
export const COMMERCIAL_PHOTO_CONSENT_OPTIONS = [
  { value: 'never', label: 'Категорично проти будь-якої зйомки' },
  { value: 'written_consent', label: 'Лише за наявності чіткої письмової згоди' },
  { value: 'private_archive', label: 'Можливо для спільного приватного архіву (обговорюється індивідуально)' },
];

// Page 2a: Payment methods
export const COMMERCIAL_PAYMENT_METHODS = [
  { value: 'cash', label: 'Готівка' },
  { value: 'card_transfer', label: 'Переказ на банківську картку' },
];

// Page 2a: Transport costs (shown if outcall selected)
export const COMMERCIAL_TRANSPORT_COSTS_OPTIONS = [
  { value: 'included', label: 'Включені у вартість' },
  { value: 'separate', label: 'Оплачуються окремо' },
  { value: 'negotiable', label: 'Обговорюються індивідуально' },
];

// Page 4: Body type options (updated with English)
export const BODY_TYPE_OPTIONS = [
  { value: 'Худий (Skinny)', label: 'Худий (Skinny)' },
  { value: 'Стрункий / Підтягнутий (Slim / Toned)', label: 'Стрункий / Підтягнутий (Slim / Toned)' },
  { value: 'Спортивний (Athletic)', label: 'Спортивний (Athletic)' },
  { value: 'Мускулистий (Muscular)', label: 'Мускулистий (Muscular)' },
  { value: 'Середній (Average)', label: 'Середній (Average)' },
  { value: 'Кремезний / Збитий (Stocky / Husky)', label: 'Кремезний / Збитий (Stocky / Husky)' },
  { value: 'Повний / Ведмідь (Chubby / Bear)', label: 'Повний / Ведмідь (Chubby / Bear)' },
];

// Page 4: Relationship status
export const RELATIONSHIP_STATUS_OPTIONS = [
  { value: 'Вільний', label: 'Вільний' },
  { value: 'У стосунках', label: 'У стосунках' },
  { value: 'У вільних стосунках', label: 'У вільних стосунках' },
  { value: 'У шлюбі / У цивільному партнерстві', label: 'У шлюбі / У цивільному партнерстві' },
  { value: 'Розлучений', label: 'Розлучений' },
];

// Page 4: HIV status
export const HIV_STATUS_OPTIONS = [
  { value: 'Негативний', label: 'Негативний' },
  { value: 'Негативний (на PrEP)', label: 'Негативний (на PrEP)' },
  { value: 'Позитивний (невизначуване навантаження, U=U)', label: 'Позитивний (невизначуване навантаження, U=U)' },
  { value: 'Позитивний', label: 'Позитивний' },
  { value: 'Не знаю / Нещодавно не тестувався', label: 'Не знаю / Нещодавно не тестувався' },
];

// Page 4: Alcohol use
export const ALCOHOL_OPTIONS = [
  { value: 'Зовсім не вживаю', label: 'Зовсім не вживаю' },
  { value: 'Соціально / В компанії', label: 'Соціально / В компанії' },
  { value: 'Лише по вихідних', label: 'Лише по вихідних' },
  { value: 'Часто', label: 'Часто' },
];

// Page 4: Smoking status
export const SMOKING_OPTIONS = [
  { value: 'Не курю і не люблю дим', label: 'Не курю і не люблю дим' },
  { value: 'Не курю, але ставлюся нейтрально', label: 'Не курю, але ставлюся нейтрально' },
  { value: 'Іноді в компанії', label: 'Іноді в компанії' },
  { value: 'Курю сигарети регулярно', label: 'Курю сигарети регулярно' },
  { value: 'Вейп / IQOS / Glo', label: 'Вейп / IQOS / Glo' },
  { value: 'Тільки кальян', label: 'Тільки кальян' },
  { value: 'Вживаю канабіс / 420 friendly', label: 'Вживаю канабіс / 420 friendly' },
  { value: 'Кидаю курити', label: 'Кидаю курити' },
];

// Page 4: Languages
export const LANGUAGE_OPTIONS = [
  { value: 'Українська', label: 'Українська' },
  { value: 'Англійська', label: 'Англійська' },
  { value: 'Польська', label: 'Польська' },
  { value: 'Німецька', label: 'Німецька' },
  { value: 'Французька', label: 'Французька' },
  { value: 'Іспанська', label: 'Іспанська' },
  { value: 'Італійська', label: 'Італійська' },
  { value: 'Російська', label: 'Російська' },
  { value: 'Іврит', label: 'Іврит' },
  { value: 'Турецька', label: 'Турецька' },
  { value: 'Інша', label: 'Інша' }, // Triggers custom input
];

// Page 4: Interests/Hobbies organized by categories
export const INTERESTS_CATEGORIES = [
  {
    emoji: '🎨',
    title: 'Мистецтво та творчість',
    tags: [
      'Фотографія', 'Малювання', 'Дизайн', 'Музика', 'Гра на гітарі', 
      'Спів / Вокал', 'Письменництво', 'Поезія', 'Театр', 'Кіно (як мистецтво)', 
      'Артхаус', 'Архітектура', 'Мода / Стиль', 'Музеї / Галереї', 'Діджитал-арт'
    ]
  },
  {
    emoji: '🏃‍♂️',
    title: 'Спорт та активний відпочинок',
    tags: [
      'Тренажерний зал / Фітнес', 'Біг', 'Плавання', 'Велосипед', 'Йога / Пілатес', 
      'Туризм / Хайкінг', 'Скелелазіння', 'Футбол', 'Волейбол', 'Баскетбол', 
      'Теніс', 'Бойові мистецтва', 'Танці', 'Лижі / Сноуборд', 'Кросфіт', 'Воркаут'
    ]
  },
  {
    emoji: '🎮',
    title: 'Розваги та медіа',
    tags: [
      'Кіно / Серіали', 'Netflix', 'Відеоігри', 'Настільні ігри', 'Аніме / Манга', 
      'Стендап', 'Концерти / Жива музика', 'Фестивалі', 'Подкасти', 'YouTube', 
      'Техно / Електронна музика', 'Рок-музика', 'Поп-музика', 'Квізи / Вікторини'
    ]
  },
  {
    emoji: '✈️',
    title: 'Подорожі',
    tags: [
      'Подорожі Україною', 'Подорожі за кордон', 'Автоподорожі', 'Походи з наметами', 
      'Пляжний відпочинок', 'Гастротуризм', 'Дослідження міста'
    ]
  },
  {
    emoji: '📚',
    title: 'Інтелект та саморозвиток',
    tags: [
      'Читання книг', 'Історія', 'Наука / Наукпоп', 'Психологія', 'Вивчення мов', 
      'Програмування / IT', 'Фінанси / Інвестиції', 'Медитація', 'Волонтерство', 'Шахи'
    ]
  },
  {
    emoji: '🍔',
    title: 'Їжа та напої',
    tags: [
      'Кулінарія / Готування', 'Випічка', 'Кава / Кавоман', 'Вино', 'Крафтове пиво', 
      'Коктейлі / Барна культура', 'Вегетаріанство / Веганство', 'Нові заклади', 'Здорова їжа'
    ]
  },
  {
    emoji: '🏡',
    title: 'Дім та затишок',
    tags: [
      'Домашні тварини', 'Собаки', 'Коти', 'Рослини / Садівництво', 
      'DIY / Хендмейд', 'Дизайн інтер\'єру', 'Домосід'
    ]
  },
  {
    emoji: '🏳️‍🌈',
    title: 'Соціальне життя та LGBTQ+ культура',
    tags: [
      'Вечірки / Клуби', 'Зустрічі з друзями', 'Drag-культура', 'Квір-мистецтво', 
      'LGBTQ+ активізм', 'Прайди', 'Ballroom-культура'
    ]
  }
];

// Flatten interests for easy selection
export const ALL_INTERESTS_TAGS = INTERESTS_CATEGORIES.flatMap(cat => 
  cat.tags.map(tag => ({ value: tag, label: tag, category: cat.title }))
);

// Page 6: Sexual experience level
export const SEXUAL_EXPERIENCE_OPTIONS = [
  { value: 'beginner', label: 'Початківець: Мало досвіду, шукаю порад' },
  { value: 'intermediate', label: 'Середній: Базовий досвід, хочу більше' },
  { value: 'experienced', label: 'Досвідчений: Багато практики, можу вести' },
  { value: 'expert', label: 'Експерт: Професіонал, можу навчати' },
];

// Page 6: Condom preference
export const CONDOM_PREFERENCE_OPTIONS = [
  { value: 'always', label: 'Завжди: Обов\'язково з презервативом' },
  { value: 'usually', label: 'Зазвичай: Переважно, але гнучко' },
  { value: 'sometimes', label: 'Іноді: Залежно від ситуації' },
  { value: 'never', label: 'Ніколи: Тільки без захисту' },
];

// Page 6: Circumcision
export const CIRCUMCISION_OPTIONS = [
  { value: 'circumcised', label: 'Обрізаний: Гладкий, чистий' },
  { value: 'uncircumcised', label: 'Необрізаний: З крайньою плоттю' },
];

// Page 6: Favorite positions
export const FAVORITE_POSITIONS_OPTIONS = [
  { value: 'missionary', label: 'Місіонерська: Очима в очі' },
  { value: 'from_behind', label: 'Ззаду: Партнер ззаду' },
  { value: 'rider', label: 'Наїзник: Партнер зверху' },
  { value: 'side', label: 'На боці: Лежачи збоку' },
  { value: 'standing', label: 'Стоячи: Проти стіни' },
];

// Page 6: Desired sex frequency
export const SEX_FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Щоденно' },
  { value: 'several_per_week', label: 'Кілька разів на тиждень' },
  { value: 'once_per_week', label: 'Приблизно раз на тиждень' },
  { value: 'several_per_month', label: 'Кілька разів на місяць' },
  { value: 'once_per_month', label: 'Раз на місяць' },
  { value: 'several_per_year', label: 'Кілька разів на рік' },
  { value: 'depends', label: 'Залежить від партнера та настрою' },
  { value: 'abstinence', label: 'Зараз неактуально / Утримання' },
];

// Page 6: Group sex preference
export const GROUP_SEX_OPTIONS = [
  { value: 'love', label: 'Люблю: Групові зустрічі, трійки або більше' },
  { value: 'sometimes', label: 'Іноді: З одним-двома' },
  { value: 'no', label: 'Ні: Тільки один на один' },
  { value: 'want_but_havent', label: 'Хочу, але ще не робив' },
  { value: 'observer', label: 'Спостерігач: Дивлюся' },
];

// Page 6: Substance attitude
export const SUBSTANCE_ATTITUDE_OPTIONS = [
  { value: 'no', label: 'Ні: Тверезий секс' },
  { value: 'light', label: 'Іноді: Легкі (поперси)' },
  { value: 'yes', label: 'Так: Сильніші речовини' },
];

// Page 6: Favorite activities
export const FAVORITE_ACTIVITIES_OPTIONS = [
  { value: 'oral', label: 'Оральний секс: Лизання або смоктання статевого органа' },
  { value: 'anal', label: 'Анальний секс: Проникнення в анус' },
  { value: 'rimming', label: 'Лизання ануса: Стимуляція ануса язиком' },
  { value: 'mutual_oral', label: 'Взаємний оральний (69): Одночасний оральний секс обох партнерів' },
  { value: 'fisting', label: 'Фістинг: Введення руки в анус' },
  { value: 'prostate_massage', label: 'Масаж простати: Стимуляція простати пальцем або іграшкою' },
  { value: 'nipple_play', label: 'Стимуляція сосків: Лизання, кусання або стискання сосків' },
  { value: 'handjob', label: 'Ручна стимуляція: Мастурбація партнера рукою' },
  { value: 'toys', label: 'Секс із іграшками: Використання вібраторів, пробок чи інших пристроїв' },
  { value: 'light_bondage', label: 'Легке зв\'язування: Використання наручників або мотузок для обмеження рухів' },
];

// Page 6: Toys and accessories
export const TOYS_ACCESSORIES_OPTIONS = [
  { value: 'vibrators', label: 'Вібратори: Пристрої для стимуляції ерогенних зон' },
  { value: 'butt_plugs', label: 'Анальні пробки: Іграшки для анальної підготовки або задоволення' },
  { value: 'handcuffs', label: 'Наручники: Для зв\'язування рук чи ніг' },
  { value: 'ropes', label: 'Мотузки: Для складнішого бондажу' },
  { value: 'sling', label: 'Підвіс (слінг): Спеціальна конструкція для анального сексу' },
  { value: 'anal_beads', label: 'Анальні намиста: Намистини для поступової анальної стимуляції' },
  { value: 'dildos', label: 'Фалоімітатори: Іграшки для проникнення' },
  { value: 'prostate_massagers', label: 'Масажери простати: Пристрої для стимуляції простати' },
  { value: 'cock_rings', label: 'Кільця для пеніса: Обмежують кровотік для тривалішої ерекції' },
  { value: 'blindfolds', label: 'Маски/Пов\'язки на очі: Для закриття очей під час сексу' },
];

// Page 6: Meeting location preferences
export const LOCATION_PREFERENCES_OPTIONS = [
  { value: 'home', label: 'Дома: Ваша/його квартира' },
  { value: 'hotel', label: 'Готель: Нейтральне місце' },
  { value: 'sauna_club', label: 'Сауна/Клуб: Публічне' },
  { value: 'nature', label: 'Природа: Парк/ліс' },
];

// Page 6: Aftercare preferences
export const AFTERCARE_PREFERENCES_OPTIONS = [
  { value: 'cuddle_talk', label: 'Обійми/Розмова: Чутливий aftercare' },
  { value: 'quick_shower', label: 'Швидкий душ: Практичний' },
  { value: 'stay_together', label: 'Ніч разом: Романтичний' },
  { value: 'nothing', label: 'Нічого: Встаю і йду' },
];

// Page 6: Fetishes and preferences
export const FETISHES_OPTIONS = [
  { value: 'bears', label: 'Ведмеді (Bears): Великі, кремезні та волохаті чоловіки' },
  { value: 'leather', label: 'Шкіра (Leather): Одяг зі шкіри' },
  { value: 'uniform', label: 'Уніформа (Uniform): Військова, поліцейська форма' },
  { value: 'sportswear', label: 'Спортивний одяг (Sportswear): Джоки, спортивки' },
  { value: 'daddies', label: 'Татусі (Daddies): Старші, зрілі чоловіки' },
  { value: 'jocks', label: 'Спортсмени / Джоки (Jocks): Атлетична статура' },
  { value: 'twinks', label: 'Твінки (Twinks): Молоді, худі, стрункі хлопці' },
  { value: 'bdsm', label: 'БДСМ (BDSM): Бондаж, домінування, підкорення' },
  { value: 'cruising', label: 'Круїзинг (Cruising): Анонімний секс у громадських місцях' },
  { value: 'foot', label: 'Фут-фетиш (Foot Fetish): Інтерес до ніг та ступень' },
  { value: 'group_sex', label: 'Груповий секс (Group Sex): Три або більше учасників' },
  { value: 'latex', label: 'Латекс / гума (Latex / Rubber): Одяг з латексу' },
  { value: 'underwear', label: 'Спідня білизна (Underwear Fetish): Інтерес до чоловічої білизни' },
  { value: 'voyeurism', label: 'Вуаєризм (Voyeurism): Спостереження за іншими' },
  { value: 'exhibitionism', label: 'Ексгібіціонізм (Exhibitionism): Демонстрація свого тіла' },
];

// Page 6: BDSM roles
export const BDSM_ROLES_OPTIONS = [
  { value: 'dom', label: 'Домінант (Dom): Контроль та домінування' },
  { value: 'master', label: 'Майстер / Господар (Master): Глибоке домінування' },
  { value: 'sadist', label: 'Садист (Sadist): Задоволення від заподіяння болю' },
  { value: 'sub', label: 'Сабмісив (Sub): Підкорення та виконання наказів' },
  { value: 'slave', label: 'Раб (Slave): Повна передача контролю' },
  { value: 'masochist', label: 'Мазохіст (Masochist): Задоволення від отримання болю' },
  { value: 'switch', label: 'Світч (Switch): Гнучкий у ролях' },
  { value: 'kinky', label: 'Кінкі / Практикую різне (Kinky / Experimental): Відкритий до експериментів' },
  { value: 'curious', label: 'Цікавлюся / Вивчаю (Curious / Learning): Новачок у BDSM' },
  { value: 'vanilla', label: 'Ваніль / Не практикую (Vanilla / Not interested): Традиційний секс' },
];

// Age display ranges
export const AGE_RANGES = [
  { min: 18, max: 20, label: '18-20' },
  { min: 21, max: 26, label: '21-26' },
  { min: 27, max: 30, label: '27-30' },
  { min: 31, max: 35, label: '31-35' },
  { min: 35, max: 39, label: '35-39' },
  { min: 40, max: 45, label: '40-45' },
  { min: 46, max: 49, label: '46-49' },
  { min: 50, max: 999, label: '50+' },
];

// Validation constraints (extended)
export const VALIDATION_CONSTRAINTS = {
  name: { min: 1, max: 50 },
  age: { min: 18, max: 100 },
  height: { min: 140, max: 220 },
  weight: { min: 40, max: 200 },
  penisSize: { min: 5, max: 30 },
  about: { max: 500 },
  lookingFor: { max: 500 },
  commercialBoundaries: { max: 500 },
  commercialComfortRequirements: { max: 500 },
  photos: {
    public: { min: 1, max: 6 },
    private: { min: 0, max: 6 },
    maxFileSize: 10 * 1024 * 1024, // 10 MB
    minResolution: 500, // 500px on longest side
    allowedFormats: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'],
  },
};

// ImgBB configuration
export const IMGBB_CONFIG = {
  apiKey: 'fa4f01b7aa9bf5e94bfc3a4b30d94f0f',
  uploadUrl: 'https://api.imgbb.com/1/upload',
};

// NsfwSpy configuration
export const NSFWSPY_CONFIG = {
  modelUrl: 'https://cdn.jsdelivr.net/gh/NsfwSpy/NsfwSpy.js@main/models/mobilenet-v1.0.0/model.json',
  categories: ['pornography', 'sexy', 'hentai', 'neutral'],
  drawingValue: 0, // Always set to 0
};

// Storage keys
export const STORAGE_KEYS = {
  registrationData: 'goyda_registration_data_v2',
  registrationTimestamp: 'goyda_registration_timestamp',
  currentPage: 'goyda_registration_current_page',
  isLoggedIn: 'isLoggedIn',
  currentUser: 'goyda_current_user',
  editModeData: 'goyda_edit_mode_data',
};

// Auto-save interval (30 seconds)
export const AUTO_SAVE_INTERVAL = 30 * 1000;

// Abandoned registration cleanup (30 days)
export const ABANDONED_REGISTRATION_DAYS = 30;

// NSFW blur defaults
export const NSFW_BLUR_DEFAULTS = {
  enabled: true,
  threshold: 50, // percentage (0-100)
};

// Form step configuration for 7-page flow
export const REGISTRATION_STEPS = [
  { id: 1, title: 'Основна інформація', skippable: false },
  { id: 2, title: 'Тип сервісу', skippable: false },
  { id: 3, title: 'Фотогалереї', skippable: false },
  { id: 4, title: 'Додаткові поля профілю', skippable: true },
  { id: 5, title: 'Соціальні контакти', skippable: true },
  { id: 6, title: 'Сексуальний профіль', skippable: true },
  { id: 7, title: 'Перевірка та завершення', skippable: false },
];
