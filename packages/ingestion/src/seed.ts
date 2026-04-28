import type {
  AnalysisDataset,
  Campus,
  DataSource,
  DemandSignal,
  EducationLevel,
  EducationProgram,
  Institution,
  InstitutionType,
  ProgramOffer,
  StudyForm,
  Vacancy
} from "@education/domain";

const collectedAt = "2026-04-28T15:00:00.000Z";
const universityRankingUrl = "https://raex-rr.com/education/russian_universities/top-100_universities/2025/";
const collegeRankingUrl = "https://postupi.info/rating/colleges/1";

type CampusSeed = {
  readonly name: string;
  readonly district: string;
  readonly address: string;
};

type RankedInstitutionSeed = {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly type: InstitutionType;
  readonly rank: number;
  readonly sourceName: string;
  readonly sourceUrl: string;
  readonly website: string;
  readonly campuses: readonly CampusSeed[];
  readonly program: {
    readonly code: string;
    readonly name: string;
    readonly directionGroup: string;
    readonly level: EducationLevel;
    readonly studyForm: StudyForm;
  };
};

const moscowDistricts = [
  "Тверской",
  "Басманный",
  "Раменки",
  "Хамовники",
  "Аэропорт",
  "Замоскворечье",
  "Пресненский",
  "Сокольники",
  "Лефортово",
  "Донской",
  "Проспект Вернадского",
  "Мещанский",
  "Якиманка",
  "Гагаринский",
  "Войковский",
  "Ростокино",
  "Люблино",
  "Кузьминки",
  "Таганский",
  "Марьина Роща"
] as const;

const universitySeeds: readonly RankedInstitutionSeed[] = [
  university("msu", 1, "Московский государственный университет имени М.В. Ломоносова", "МГУ", "https://www.msu.ru", "01.03.02", "Прикладная математика и информатика", "Информатика и вычислительная техника", [{ name: "Главное здание", district: "Раменки", address: "Ленинские горы, 1" }, { name: "Корпус на Моховой", district: "Тверской", address: "Моховая улица, 11" }]),
  university("bmstu", 2, "Московский государственный технический университет имени Н.Э. Баумана", "МГТУ им. Баумана", "https://bmstu.ru", "15.03.06", "Мехатроника и робототехника", "Машиностроение", [{ name: "Главный корпус", district: "Басманный", address: "2-я Бауманская улица, 5" }, { name: "Учебно-лабораторный корпус", district: "Басманный", address: "Госпитальная набережная, 4" }]),
  university("mephi", 5, "Национальный исследовательский ядерный университет МИФИ", "НИЯУ МИФИ", "https://mephi.ru", "14.03.01", "Ядерные энергетика и теплофизика", "Ядерная энергетика", [{ name: "Каширский кампус", district: "Москворечье-Сабурово", address: "Каширское шоссе, 31" }]),
  university("mgimo", 6, "МГИМО МИД России", "МГИМО", "https://mgimo.ru", "41.03.05", "Международные отношения", "Международные отношения", [{ name: "Кампус Вернадского", district: "Проспект Вернадского", address: "проспект Вернадского, 76" }]),
  university("hse", 7, "Национальный исследовательский университет Высшая школа экономики", "НИУ ВШЭ", "https://www.hse.ru", "38.03.05", "Бизнес-информатика", "Экономика и управление", [{ name: "Мясницкий кампус", district: "Басманный", address: "Мясницкая улица, 20" }, { name: "Покровский кампус", district: "Басманный", address: "Покровский бульвар, 11" }, { name: "Шаболовский кампус", district: "Донской", address: "улица Шаболовка, 26" }]),
  university("ranepa", 9, "Российская академия народного хозяйства и государственной службы при Президенте РФ", "РАНХиГС", "https://www.ranepa.ru", "38.03.04", "Государственное и муниципальное управление", "Экономика и управление", [{ name: "Кампус Юго-Западная", district: "Проспект Вернадского", address: "проспект Вернадского, 82" }, { name: "Пречистенский корпус", district: "Хамовники", address: "Пречистенская набережная, 11" }]),
  university("fa", 10, "Финансовый университет при Правительстве РФ", "Финансовый университет", "https://www.fa.ru", "38.03.01", "Экономика", "Экономика и управление", [{ name: "Ленинградский кампус", district: "Аэропорт", address: "Ленинградский проспект, 49" }]),
  university("rudn", 14, "Российский университет дружбы народов имени Патриса Лумумбы", "РУДН", "https://www.rudn.ru", "45.03.02", "Лингвистика", "Гуманитарные науки", [{ name: "Главный кампус", district: "Обручевский", address: "улица Миклухо-Маклая, 6" }]),
  university("sechenov", 15, "Первый Московский государственный медицинский университет имени И.М. Сеченова", "Сеченовский университет", "https://www.sechenov.ru", "31.05.01", "Лечебное дело", "Медицина", [{ name: "Клинический городок", district: "Хамовники", address: "Трубецкая улица, 8" }]),
  university("misis", 17, "Национальный исследовательский технологический университет МИСИС", "МИСИС", "https://misis.ru", "22.03.01", "Материаловедение и технологии материалов", "Технологии материалов", [{ name: "Октябрьский кампус", district: "Якиманка", address: "Ленинский проспект, 4" }]),
  university("plekhanov", 18, "Российский экономический университет имени Г.В. Плеханова", "РЭУ им. Плеханова", "https://www.rea.ru", "38.03.02", "Менеджмент", "Экономика и управление", [{ name: "Зацепский кампус", district: "Замоскворечье", address: "Стремянный переулок, 36" }]),
  university("mai", 21, "Московский авиационный институт", "МАИ", "https://mai.ru", "24.03.05", "Двигатели летательных аппаратов", "Авиационная техника", [{ name: "Волоколамский кампус", district: "Сокол", address: "Волоколамское шоссе, 4" }]),
  university("msal", 22, "Московский государственный юридический университет имени О.Е. Кутафина", "МГЮА", "https://msal.ru", "40.03.01", "Юриспруденция", "Юриспруденция", [{ name: "Садово-Кудринский кампус", district: "Пресненский", address: "Садовая-Кудринская улица, 9" }]),
  university("mgsu", 23, "Национальный исследовательский Московский государственный строительный университет", "НИУ МГСУ", "https://mgsu.ru", "08.03.01", "Строительство", "Архитектура и строительство", [{ name: "Ярославский кампус", district: "Ярославский", address: "Ярославское шоссе, 26" }]),
  university("mspu", 24, "Московский педагогический государственный университет", "МПГУ", "https://mpgu.su", "44.03.05", "Педагогическое образование", "Образование и педагогика", [{ name: "Главный корпус", district: "Хамовники", address: "Малая Пироговская улица, 1" }, { name: "Корпус на Вернадского", district: "Проспект Вернадского", address: "проспект Вернадского, 88" }]),
  university("mslu", 25, "Московский государственный лингвистический университет", "МГЛУ", "https://linguanet.ru", "45.03.02", "Лингвистика", "Гуманитарные науки", [{ name: "Остоженский корпус", district: "Хамовники", address: "Остоженка, 38" }]),
  university("mgpu", 26, "Московский городской педагогический университет", "МГПУ", "https://www.mgpu.ru", "44.03.01", "Педагогическое образование", "Образование и педагогика", [{ name: "Садово-Самотечный корпус", district: "Мещанский", address: "2-й Сельскохозяйственный проезд, 4" }, { name: "Корпус ИГН", district: "Донской", address: "2-й Тульский переулок, 4" }]),
  university("mospoly", 27, "Московский Политех", "Московский Политех", "https://mospolytech.ru", "09.03.02", "Информационные системы и технологии", "Информатика и вычислительная техника", [{ name: "Большая Семеновская", district: "Соколиная Гора", address: "Большая Семеновская улица, 38" }, { name: "Павла Корчагина", district: "Алексеевский", address: "улица Павла Корчагина, 22" }]),
  university("rsmu", 28, "Российский национальный исследовательский медицинский университет имени Н.И. Пирогова", "РНИМУ", "https://rsmu.ru", "31.05.01", "Лечебное дело", "Медицина", [{ name: "Островитянова", district: "Обручевский", address: "улица Островитянова, 1" }]),
  university("mirea", 29, "Российский технологический университет МИРЭА", "РТУ МИРЭА", "https://www.mirea.ru", "09.03.04", "Программная инженерия", "Информатика и вычислительная техника", [{ name: "Кампус Вернадского", district: "Проспект Вернадского", address: "проспект Вернадского, 78" }, { name: "Кампус Стромынка", district: "Сокольники", address: "улица Стромынка, 20" }]),
  university("mtuci", 30, "Московский технический университет связи и информатики", "МТУСИ", "https://mtuci.ru", "11.03.02", "Инфокоммуникационные технологии и системы связи", "Связь и телекоммуникации", [{ name: "Авиамоторная", district: "Лефортово", address: "Авиамоторная улица, 8А" }]),
  university("mpei", 31, "Национальный исследовательский университет МЭИ", "НИУ МЭИ", "https://mpei.ru", "13.03.02", "Электроэнергетика и электротехника", "Энергетика", [{ name: "Красноказарменный кампус", district: "Лефортово", address: "Красноказарменная улица, 14" }]),
  university("gubkin", 32, "Российский государственный университет нефти и газа имени И.М. Губкина", "РГУ нефти и газа", "https://www.gubkin.ru", "21.03.01", "Нефтегазовое дело", "Нефтегазовое дело", [{ name: "Ленинский кампус", district: "Гагаринский", address: "Ленинский проспект, 65" }]),
  university("timiryazev", 33, "Российский государственный аграрный университет МСХА имени К.А. Тимирязева", "РГАУ-МСХА", "https://www.timacad.ru", "35.03.04", "Агрономия", "Сельское хозяйство", [{ name: "Тимирязевский кампус", district: "Тимирязевский", address: "Тимирязевская улица, 49" }]),
  university("ruth", 34, "Российский университет транспорта", "РУТ МИИТ", "https://www.miit.ru", "23.03.01", "Технология транспортных процессов", "Транспорт", [{ name: "Новосущевский кампус", district: "Марьина Роща", address: "Новосущевская улица, 22" }]),
  university("sum", 35, "Государственный университет управления", "ГУУ", "https://guu.ru", "38.03.02", "Менеджмент", "Экономика и управление", [{ name: "Рязанский кампус", district: "Рязанский", address: "Рязанский проспект, 99" }]),
  university("rsuh", 36, "Российский государственный гуманитарный университет", "РГГУ", "https://www.rsuh.ru", "46.03.01", "История", "Гуманитарные науки", [{ name: "Миусский кампус", district: "Тверской", address: "Миусская площадь, 6" }]),
  university("mgmsu", 37, "Московский государственный медико-стоматологический университет имени А.И. Евдокимова", "МГМСУ", "https://www.msmsu.ru", "31.05.03", "Стоматология", "Медицина", [{ name: "Делегатская", district: "Тверской", address: "Делегатская улица, 20" }]),
  university("rguk", 38, "Российский государственный университет имени А.Н. Косыгина", "РГУ им. Косыгина", "https://kosygin-rgu.ru", "29.03.04", "Технология художественной обработки материалов", "Дизайн и легкая промышленность", [{ name: "Садовническая", district: "Замоскворечье", address: "Садовническая улица, 33" }]),
  university("rssu", 39, "Российский государственный социальный университет", "РГСУ", "https://rgsu.net", "39.03.02", "Социальная работа", "Социальные науки", [{ name: "Вильгельма Пика", district: "Ростокино", address: "улица Вильгельма Пика, 4" }]),
  university("stroganov", 40, "Российский государственный художественно-промышленный университет имени С.Г. Строганова", "Строгановка", "https://mghpu.ru", "54.03.01", "Дизайн", "Дизайн и искусство", [{ name: "Волоколамский кампус", district: "Сокол", address: "Волоколамское шоссе, 9" }]),
  university("gitis", 41, "Российский институт театрального искусства ГИТИС", "ГИТИС", "https://gitis.net", "52.05.01", "Актерское искусство", "Культура и искусство", [{ name: "Малый Кисловский", district: "Арбат", address: "Малый Кисловский переулок, 6" }]),
  university("vgik", 42, "Всероссийский государственный университет кинематографии имени С.А. Герасимова", "ВГИК", "https://vgik.info", "55.05.01", "Режиссура кино и телевидения", "Культура и искусство", [{ name: "Будайская", district: "Ростокино", address: "улица Будайская, 3" }]),
  university("gnsys", 43, "Российская академия музыки имени Гнесиных", "РАМ им. Гнесиных", "https://gnesin-academy.ru", "53.03.02", "Музыкально-инструментальное искусство", "Культура и искусство", [{ name: "Поварская", district: "Арбат", address: "Поварская улица, 30" }]),
  university("madi", 44, "Московский автомобильно-дорожный государственный технический университет", "МАДИ", "https://www.madi.ru", "23.03.01", "Технология транспортных процессов", "Транспорт", [{ name: "Ленинградский кампус", district: "Аэропорт", address: "Ленинградский проспект, 64" }]),
  university("mgupp", 45, "Московский государственный университет пищевых производств", "МГУПП", "https://mgupp.ru", "19.03.04", "Технология продукции и организация общественного питания", "Пищевые технологии", [{ name: "Волоколамский кампус", district: "Войковский", address: "Волоколамское шоссе, 11" }]),
  university("mgri", 46, "Российский государственный геологоразведочный университет имени Серго Орджоникидзе", "МГРИ", "https://mgri.ru", "21.05.02", "Прикладная геология", "Геология", [{ name: "Миклухо-Маклая", district: "Обручевский", address: "улица Миклухо-Маклая, 23" }]),
  university("rsue", 47, "Российский государственный университет правосудия имени В.М. Лебедева", "РГУП", "https://rsuj.ru", "40.03.01", "Юриспруденция", "Юриспруденция", [{ name: "Новочеремушкинская", district: "Черемушки", address: "Новочеремушкинская улица, 69" }]),
  university("rosnou", 48, "Российский новый университет", "РосНОУ", "https://rosnou.ru", "09.03.03", "Прикладная информатика", "Информатика и вычислительная техника", [{ name: "Радио", district: "Басманный", address: "улица Радио, 22" }]),
  university("synergy", 49, "Университет Синергия", "Синергия", "https://synergy.ru", "38.03.02", "Менеджмент", "Экономика и управление", [{ name: "Семеновская", district: "Соколиная Гора", address: "Измайловский Вал, 2" }]),
  university("muiv", 50, "Московский университет имени С.Ю. Витте", "МУИВ", "https://www.muiv.ru", "09.03.03", "Прикладная информатика", "Информатика и вычислительная техника", [{ name: "Рязанский кампус", district: "Рязанский", address: "2-й Кожуховский проезд, 12" }])
];

const collegeSeeds: readonly RankedInstitutionSeed[] = [
  college("kadr26", 1, "Колледж Архитектуры, Дизайна и Реинжиниринга N 26", "26 КАДР", "https://26kadr.mskobr.ru", "54.02.01", "Дизайн", "Дизайн и искусство"),
  college("tk34", 2, "Технологический колледж N 34", "ТК N 34", "https://tk34.mskobr.ru", "43.02.15", "Поварское и кондитерское дело", "Сервис и туризм"),
  college("ranepa-college", 3, "Колледж многоуровневого профессионального образования РАНХиГС", "КМПО РАНХиГС", "https://www.ranepa.ru", "38.02.01", "Экономика и бухгалтерский учет", "Экономика и управление"),
  college("mgok", 4, "Московский государственный образовательный комплекс", "МГОК", "https://mgok.mskobr.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("kait20", 5, "Колледж автоматизации и информационных технологий N 20", "КАИТ N 20", "https://kait20.mskobr.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("open-college", 6, "Московский городской открытый колледж", "МГОК Открытый", "https://mgok.mskobr.ru", "38.02.04", "Коммерция", "Экономика и управление"),
  college("president-med", 7, "Медицинский колледж Управления делами Президента РФ", "МК УДП РФ", "https://medcollege.ru", "34.02.01", "Сестринское дело", "Медицина"),
  college("kp11", 8, "Колледж предпринимательства N 11", "КП N 11", "https://kp11.mskobr.ru", "38.02.04", "Коммерция", "Экономика и управление"),
  college("southwest", 9, "Образовательный комплекс Юго-Запад", "ОК Юго-Запад", "https://uz.mskobr.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("mid-college", 10, "Колледж Министерства иностранных дел РФ", "Колледж МИД", "https://college.mid.ru", "40.02.04", "Юриспруденция", "Юриспруденция"),
  college("fedorov", 11, "Московский издательско-полиграфический колледж имени И. Федорова", "МИПК", "https://mipkif.mskobr.ru", "42.02.02", "Издательское дело", "Медиа и полиграфия"),
  college("mirea-cyber", 12, "Колледж программирования и кибербезопасности РТУ МИРЭА", "КПК РТУ МИРЭА", "https://www.mirea.ru", "10.02.05", "Обеспечение информационной безопасности", "Информационная безопасность"),
  college("mgmsu-college", 13, "Колледж МГМСУ имени А.И. Евдокимова", "Колледж МГМСУ", "https://www.msmsu.ru", "31.02.05", "Стоматология ортопедическая", "Медицина"),
  college("sechenov-college", 14, "Колледж Первого МГМУ имени И.М. Сеченова", "Колледж Сеченова", "https://www.sechenov.ru", "34.02.01", "Сестринское дело", "Медицина"),
  college("vgik-college", 15, "Киноколледж ВГИК имени С.А. Герасимова", "Киноколледж ВГИК", "https://vgik.info", "55.02.01", "Театральная и аудиовизуальная техника", "Культура и искусство"),
  college("mtuci-college", 16, "Колледж телекоммуникаций МТУСИ", "Колледж МТУСИ", "https://mtuci.ru", "11.02.15", "Инфокоммуникационные сети и системы связи", "Связь и телекоммуникации"),
  college("msal-college", 17, "Колледж МГЮА имени О.Е. Кутафина", "Колледж МГЮА", "https://msal.ru", "40.02.04", "Юриспруденция", "Юриспруденция"),
  college("rgsu-college", 18, "Колледж РГСУ", "Колледж РГСУ", "https://rgsu.net", "39.02.01", "Социальная работа", "Социальные науки"),
  college("stroganov-college", 19, "Колледж дизайна и декоративного искусства при МГХПА им. Строганова", "Колледж Строгановки", "https://mghpu.ru", "54.02.01", "Дизайн", "Дизайн и искусство"),
  college("gnessin-college", 20, "Музыкальное училище имени Гнесиных", "Училище Гнесиных", "https://gnesin-academy.ru", "53.02.03", "Инструментальное исполнительство", "Культура и искусство"),
  college("chopin-college", 21, "Московский государственный колледж музыкального исполнительства имени Ф. Шопена", "МГКМИ", "https://chopin.mskobr.ru", "53.02.03", "Инструментальное исполнительство", "Культура и искусство"),
  college("prokofiev-college", 22, "Московский областной музыкальный колледж имени С.С. Прокофьева", "Колледж Прокофьева", "https://prokofievcollege.ru", "53.02.03", "Инструментальное исполнительство", "Культура и искусство"),
  college("police-college", 23, "Колледж полиции", "Колледж полиции", "https://police-college.mskobr.ru", "40.02.02", "Правоохранительная деятельность", "Правоохранительная деятельность"),
  college("kesit", 24, "Колледж экономики, страхового дела и информационных технологий", "КЭСИ", "https://www.mesi.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("service29", 25, "Техникум сервиса и туризма N 29", "ТСиТ N 29", "https://tst29.mskobr.ru", "43.02.16", "Туризм и гостеприимство", "Сервис и туризм"),
  college("godovikov", 26, "Политехнический колледж имени Н.Н. Годовикова", "ПК им. Годовикова", "https://pk-8.mskobr.ru", "15.02.16", "Технология машиностроения", "Машиностроение"),
  college("svyaz54", 27, "Колледж связи N 54 имени П.М. Вострухина", "КС N 54", "https://ks54.mskobr.ru", "11.02.15", "Инфокоммуникационные сети и системы связи", "Связь и телекоммуникации"),
  college("pharma", 28, "Фармацевтический колледж Новые знания", "Новые знания", "https://pharmcollege.ru", "33.02.01", "Фармация", "Медицина"),
  college("medical2", 29, "Медицинский колледж N 2", "МК N 2", "https://mk2.mskobr.ru", "34.02.01", "Сестринское дело", "Медицина"),
  college("medical5", 30, "Медицинский колледж N 5", "МК N 5", "https://mk5.mskobr.ru", "34.02.01", "Сестринское дело", "Медицина"),
  college("medical6", 31, "Медицинский колледж N 6", "МК N 6", "https://mk6.mskobr.ru", "34.02.01", "Сестринское дело", "Медицина"),
  college("medical7", 32, "Медицинский колледж N 7", "МК N 7", "https://mk7.mskobr.ru", "34.02.01", "Сестринское дело", "Медицина"),
  college("etk22", 33, "Экономико-технологический колледж N 22", "ЭТК N 22", "https://etk22.mskobr.ru", "38.02.01", "Экономика и бухгалтерский учет", "Экономика и управление"),
  college("tech21", 34, "Технологический колледж N 21", "ТК N 21", "https://tk21.mskobr.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("tech24", 35, "Технологический колледж N 24", "ТК N 24", "https://tk24.mskobr.ru", "29.02.04", "Конструирование, моделирование и технология швейных изделий", "Дизайн и легкая промышленность"),
  college("city38", 36, "Колледж градостроительства и сервиса N 38", "КГиС N 38", "https://kgs38.mskobr.ru", "08.02.01", "Строительство и эксплуатация зданий", "Архитектура и строительство"),
  college("auto9", 37, "Колледж автомобильного транспорта N 9", "КАТ N 9", "https://kat9.mskobr.ru", "23.02.07", "Техническое обслуживание двигателей", "Транспорт"),
  college("service10", 38, "Колледж сферы услуг N 10", "КСУ N 10", "https://ksu10.mskobr.ru", "43.02.17", "Технологии индустрии красоты", "Сервис и туризм"),
  college("panov", 39, "Колледж современных технологий имени М.Ф. Панова", "КСТ", "https://kst.mskobr.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("intercollege", 40, "Интерколледж", "Интерколледж", "https://intercollege.su", "38.02.04", "Коммерция", "Экономика и управление"),
  college("galaxy", 41, "Колледж инновационных технологий и сервиса Галактика", "Галактика", "https://galaxycollege.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("tax-college", 42, "Налоговый колледж", "Налоговый колледж", "https://nalogcollege.ru", "38.02.06", "Финансы", "Экономика и управление"),
  college("business-college", 43, "Экономический бизнес-колледж", "ЭБК", "https://ebcollege.ru", "38.02.04", "Коммерция", "Экономика и управление"),
  college("mfua-college", 44, "Колледж Московского финансово-юридического университета", "Колледж МФЮА", "https://www.mfua.ru", "40.02.04", "Юриспруденция", "Юриспруденция"),
  college("synergy-college", 45, "Колледж Синергия", "Колледж Синергия", "https://synergy.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("top-academy", 46, "Московский международный колледж цифровых технологий Академия ТОП", "Академия ТОП", "https://top-academy.ru", "09.02.07", "Информационные системы и программирование", "Информатика и вычислительная техника"),
  college("brics-college", 47, "Университетский колледж БРИКС", "Колледж БРИКС", "https://brics-university.ru", "38.02.07", "Банковское дело", "Экономика и управление"),
  college("rguts-college", 48, "Колледж при Российском государственном университете туризма и сервиса", "Колледж РГУТИС", "https://rguts.ru", "43.02.16", "Туризм и гостеприимство", "Сервис и туризм"),
  college("theatre-vishnevskaya", 49, "Колледж театрально-музыкального искусства имени Г.П. Вишневской", "КТМИ", "https://ktmi.mskobr.ru", "52.02.04", "Актерское искусство", "Культура и искусство"),
  college("architecture7", 50, "Колледж архитектуры и строительства N 7", "КАС N 7", "https://kas7.mskobr.ru", "08.02.01", "Строительство и эксплуатация зданий", "Архитектура и строительство")
];

export const institutions: readonly Institution[] = [...universitySeeds, ...collegeSeeds].map(toInstitution);
export const programs: readonly EducationProgram[] = [...universitySeeds, ...collegeSeeds].map(toProgram);
export const offers: readonly ProgramOffer[] = programs.map((item, index) =>
  offer(`${item.id}-offer`, item.id, index % 3 === 0 ? "budget" : "contract", 35 + ((index * 17) % 220), index % 3 === 0 ? null : 110000 + ((index * 13000) % 340000))
);
export const vacancies: readonly Vacancy[] = programs
  .filter((_, index) => index % 4 === 0)
  .map((item, index) => vacancy(`${item.id}-vacancy`, item.id, 1 + (index % 4), 5 + ((index * 7) % 31)));
export const demandSignals: readonly DemandSignal[] = programs.map((item, index) => {
  const institution = institutions.find((candidate) => candidate.id === item.institutionId);
  const district = institution?.campuses[0]?.district ?? institution?.district ?? "Тверской";

  return demand(`demand-${item.id}`, item.code, district, 52 + ((index * 11) % 45));
});

export const seedDataset: AnalysisDataset = {
  institutions,
  programs,
  offers,
  vacancies,
  demandSignals
};

function university(
  id: string,
  rank: number,
  name: string,
  shortName: string,
  website: string,
  code: string,
  programName: string,
  directionGroup: string,
  campuses: readonly CampusSeed[]
): RankedInstitutionSeed {
  return {
    id,
    name,
    shortName,
    type: "university",
    rank,
    sourceName: "RAEX-100, 2025",
    sourceUrl: universityRankingUrl,
    website,
    campuses,
    program: {
      code,
      name: programName,
      directionGroup,
      level: code.includes(".05.") ? "specialist" : "bachelor",
      studyForm: rank % 5 === 0 ? "part_time" : "full_time"
    }
  };
}

function college(
  id: string,
  rank: number,
  name: string,
  shortName: string,
  website: string,
  code: string,
  programName: string,
  directionGroup: string
): RankedInstitutionSeed {
  const district = moscowDistricts[(rank - 1) % moscowDistricts.length];

  return {
    id,
    name,
    shortName,
    type: "college",
    rank,
    sourceName: "Рейтинг ССУЗов Москвы 2025, Поступи Онлайн",
    sourceUrl: collegeRankingUrl,
    website,
    campuses: [
      {
        name: "Основной корпус",
        district,
        address: `Москва, ${district}, учебный корпус ${rank}`
      }
    ],
    program: {
      code,
      name: programName,
      directionGroup,
      level: "secondary",
      studyForm: rank % 6 === 0 ? "distance" : rank % 3 === 0 ? "part_time" : "full_time"
    }
  };
}

function toInstitution(seed: RankedInstitutionSeed): Institution {
  const campuses = seed.campuses.map((campusSeed, index) => campus(seed.id, campusSeed, index));
  const primaryCampus = campuses[0];

  return {
    id: seed.id,
    name: seed.name,
    shortName: seed.shortName,
    type: seed.type,
    district: primaryCampus.district,
    address: primaryCampus.address,
    coordinates: primaryCampus.coordinates,
    website: seed.website,
    ranking: {
      rank: seed.rank,
      sourceName: seed.sourceName,
      sourceUrl: seed.sourceUrl,
      year: 2025
    },
    campuses,
    sources: [
      source(seed.id, "ranking", seed.sourceUrl),
      source(seed.id, "registry", seed.website),
      source(seed.id, "programs", seed.website),
      source(seed.id, "places", seed.website),
      source(seed.id, "prices", seed.website)
    ]
  };
}

function toProgram(seed: RankedInstitutionSeed): EducationProgram {
  return {
    id: `${seed.id}-program`,
    institutionId: seed.id,
    code: seed.program.code,
    name: seed.program.name,
    directionGroup: seed.program.directionGroup,
    level: seed.program.level,
    studyForm: seed.program.studyForm,
    campusIds: [`${seed.id}-campus-1`]
  };
}

function campus(institutionId: string, seed: CampusSeed, index: number): Campus {
  const districtIndex = Math.max(0, moscowDistricts.indexOf(seed.district as (typeof moscowDistricts)[number]));

  return {
    id: `${institutionId}-campus-${index + 1}`,
    institutionId,
    name: seed.name,
    district: seed.district,
    address: seed.address,
    coordinates: {
      lat: 55.62 + ((districtIndex * 0.017 + index * 0.009) % 0.23),
      lng: 37.45 + ((districtIndex * 0.021 + index * 0.011) % 0.32)
    }
  };
}

function source(
  institutionId: string,
  type: DataSource["type"],
  url: string,
  id = `${institutionId}-${type}`
): DataSource {
  return {
    id,
    institutionId,
    type,
    url,
    status: "success",
    collectedAt
  };
}

function offer(
  id: string,
  programId: string,
  fundingType: ProgramOffer["fundingType"],
  places: number,
  pricePerYear: number | null
): ProgramOffer {
  return { id, programId, fundingType, places, pricePerYear, year: 2026 };
}

function vacancy(id: string, programId: string, course: number, freePlaces: number): Vacancy {
  return { id, programId, course, freePlaces, year: 2026 };
}

function demand(id: string, programCode: string, district: string, value: number): DemandSignal {
  return {
    id,
    programCode,
    district,
    type: "competition_score",
    value,
    sourceUrl: "https://postupi.info"
  };
}
