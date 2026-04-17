const FIRST_NAMES_MALE = [
  'Александр', 'Алексей', 'Андрей', 'Антон', 'Артём', 'Борис', 'Вадим', 'Валентин',
  'Василий', 'Виктор', 'Виталий', 'Владимир', 'Владислав', 'Вячеслав', 'Геннадий',
  'Георгий', 'Григорий', 'Даниил', 'Денис', 'Дмитрий', 'Евгений', 'Иван', 'Игорь',
  'Илья', 'Кирилл', 'Константин', 'Леонид', 'Максим', 'Михаил', 'Никита', 'Николай',
  'Олег', 'Павел', 'Пётр', 'Роман', 'Руслан', 'Сергей', 'Степан', 'Тимур', 'Фёдор',
  'Филипп', 'Юрий', 'Яков', 'Арсений', 'Богдан', 'Глеб', 'Егор', 'Захар', 'Лев', 'Матвей',
];

const FIRST_NAMES_FEMALE = [
  'Александра', 'Алина', 'Алиса', 'Анастасия', 'Анна', 'Валентина', 'Валерия', 'Вера',
  'Виктория', 'Галина', 'Дарья', 'Диана', 'Екатерина', 'Елена', 'Елизавета', 'Жанна',
  'Зинаида', 'Ирина', 'Карина', 'Кристина', 'Ксения', 'Лариса', 'Людмила', 'Маргарита',
  'Марина', 'Мария', 'Надежда', 'Наталья', 'Нина', 'Оксана', 'Ольга', 'Полина', 'Светлана',
  'София', 'Тамара', 'Татьяна', 'Ульяна', 'Юлия', 'Яна', 'Вероника', 'Евгения', 'Зоя',
  'Инна', 'Лидия', 'Любовь', 'Милана', 'Регина', 'Снежана', 'Тина', 'Эльвира',
];

const LAST_NAMES = [
  'Иванов', 'Смирнов', 'Кузнецов', 'Попов', 'Васильев', 'Петров', 'Соколов', 'Михайлов',
  'Новиков', 'Фёдоров', 'Морозов', 'Волков', 'Алексеев', 'Лебедев', 'Семёнов', 'Егоров',
  'Павлов', 'Козлов', 'Степанов', 'Николаев', 'Орлов', 'Андреев', 'Макаров', 'Никитин',
  'Захаров', 'Зайцев', 'Соловьёв', 'Борисов', 'Яковлев', 'Григорьев', 'Романов', 'Воробьёв',
  'Сергеев', 'Кузьмин', 'Фролов', 'Александров', 'Дмитриев', 'Королёв', 'Гусев', 'Киселёв',
  'Ильин', 'Максимов', 'Поляков', 'Сорокин', 'Виноградов', 'Ковалёв', 'Белов', 'Медведев',
  'Антонов', 'Тарасов', 'Жуков', 'Баранов', 'Филиппов', 'Комаров', 'Давыдов', 'Беляев',
  'Герасимов', 'Богданов', 'Осипов', 'Сидоров', 'Матвеев', 'Титов', 'Марков', 'Миронов',
  'Крылов', 'Куликов', 'Карпов', 'Власов', 'Мельников', 'Денисов', 'Гаврилов', 'Тихонов',
  'Казаков', 'Афанасьев', 'Данилов', 'Савельев', 'Тимофеев', 'Фомин', 'Чернов', 'Абрамов',
  'Мартынов', 'Ефимов', 'Федотов', 'Щербаков', 'Назаров', 'Калинин', 'Исаев', 'Чернышёв',
  'Быков', 'Маслов', 'Родионов', 'Коновалов', 'Лазарев', 'Воронов', 'Климов', 'Филатов',
  'Исаков', 'Пономарёв', 'Громов', 'Дьяков', 'Субботин', 'Зубков', 'Панов', 'Рябов',
];

const MIDDLE_NAMES_MALE = [
  'Александрович', 'Алексеевич', 'Андреевич', 'Антонович', 'Артёмович', 'Борисович',
  'Вадимович', 'Валентинович', 'Васильевич', 'Викторович', 'Витальевич', 'Владимирович',
  'Владиславович', 'Вячеславович', 'Геннадьевич', 'Георгиевич', 'Григорьевич', 'Даниилович',
  'Денисович', 'Дмитриевич', 'Евгеньевич', 'Иванович', 'Игоревич', 'Ильич', 'Кириллович',
  'Константинович', 'Леонидович', 'Максимович', 'Михайлович', 'Никитич', 'Николаевич',
  'Олегович', 'Павлович', 'Петрович', 'Романович', 'Русланович', 'Сергеевич', 'Степанович',
  'Тимурович', 'Фёдорович', 'Филиппович', 'Юрьевич', 'Яковлевич', 'Арсеньевич', 'Богданович',
  'Глебович', 'Егорович', 'Захарович', 'Львович', 'Матвеевич',
];

const MIDDLE_NAMES_FEMALE = [
  'Александровна', 'Алексеевна', 'Андреевна', 'Антоновна', 'Артёмовна', 'Борисовна',
  'Вадимовна', 'Валентиновна', 'Васильевна', 'Викторовна', 'Витальевна', 'Владимировна',
  'Владиславовна', 'Вячеславовна', 'Геннадьевна', 'Георгиевна', 'Григорьевна', 'Даниловна',
  'Денисовна', 'Дмитриевна', 'Евгеньевна', 'Ивановна', 'Игоревна', 'Ильинична', 'Кирилловна',
  'Константиновна', 'Леонидовна', 'Максимовна', 'Михайловна', 'Никитична', 'Николаевна',
  'Олеговна', 'Павловна', 'Петровна', 'Романовна', 'Руслановна', 'Сергеевна', 'Степановна',
  'Тимуровна', 'Фёдоровна', 'Филипповна', 'Юрьевна', 'Яковлевна', 'Арсеньевна', 'Богдановна',
  'Глебовна', 'Егоровна', 'Захаровна', 'Львовна', 'Матвеевна',
];

const REGIONS = [
  { name: 'Москва', weight: 15 },
  { name: 'Московская область', weight: 12 },
  { name: 'Санкт-Петербург', weight: 8 },
  { name: 'Ленинградская область', weight: 4 },
  { name: 'Краснодарский край', weight: 5 },
  { name: 'Свердловская область', weight: 4 },
  { name: 'Новосибирская область', weight: 3 },
  { name: 'Татарстан', weight: 4 },
  { name: 'Нижегородская область', weight: 3 },
  { name: 'Самарская область', weight: 3 },
  { name: 'Ростовская область', weight: 3 },
  { name: 'Башкортостан', weight: 3 },
  { name: 'Красноярский край', weight: 3 },
  { name: 'Пермский край', weight: 2 },
  { name: 'Воронежская область', weight: 2 },
  { name: 'Волгоградская область', weight: 2 },
  { name: 'Саратовская область', weight: 2 },
  { name: 'Тюменская область', weight: 2 },
  { name: 'Омская область', weight: 2 },
  { name: 'Иркутская область', weight: 2 },
];

const CITIES_BY_REGION = {
  'Москва': ['Москва'],
  'Московская область': ['Подольск', 'Химки', 'Балашиха', 'Мытищи', 'Люберцы', 'Королёв', 'Одинцово', 'Серпухов', 'Щёлково', 'Электросталь'],
  'Санкт-Петербург': ['Санкт-Петербург'],
  'Ленинградская область': ['Гатчина', 'Выборг', 'Тихвин', 'Сосновый Бор', 'Кириши'],
  'Краснодарский край': ['Краснодар', 'Сочи', 'Новороссийск', 'Армавир', 'Майкоп'],
  'Свердловская область': ['Екатеринбург', 'Нижний Тагил', 'Каменск-Уральский', 'Первоуральск'],
  'Новосибирская область': ['Новосибирск', 'Бердск', 'Искитим', 'Обь'],
  'Татарстан': ['Казань', 'Набережные Челны', 'Нижнекамск', 'Альметьевск'],
  'Нижегородская область': ['Нижний Новгород', 'Дзержинск', 'Арзамас', 'Саров'],
  'Самарская область': ['Самара', 'Тольятти', 'Сызрань', 'Новокуйбышевск'],
  'Ростовская область': ['Ростов-на-Дону', 'Таганрог', 'Шахты', 'Новочеркасск'],
  'Башкортостан': ['Уфа', 'Стерлитамак', 'Салават', 'Нефтекамск'],
  'Красноярский край': ['Красноярск', 'Норильск', 'Ачинск', 'Железногорск'],
  'Пермский край': ['Пермь', 'Березники', 'Соликамск', 'Чайковский'],
  'Воронежская область': ['Воронеж', 'Борисоглебск', 'Лиски', 'Россошь'],
  'Волгоградская область': ['Волгоград', 'Волжский', 'Камышин', 'Михайловка'],
  'Саратовская область': ['Саратов', 'Балаково', 'Энгельс', 'Балашов'],
  'Тюменская область': ['Тюмень', 'Тобольск', 'Ишим', 'Ялуторовск'],
  'Омская область': ['Омск', 'Тара', 'Исилькуль', 'Калачинск'],
  'Иркутская область': ['Иркутск', 'Братск', 'Ангарск', 'Усть-Илимск'],
};

const STREET_NAMES = [
  'Ленина', 'Мира', 'Советская', 'Центральная', 'Молодёжная', 'Школьная', 'Садовая',
  'Лесная', 'Набережная', 'Парковая', 'Заводская', 'Полевая', 'Луговая', 'Речная',
  'Новая', 'Старая', 'Зелёная', 'Красная', 'Октябрьская', 'Первомайская', 'Победы',
  'Гагарина', 'Пушкина', 'Чехова', 'Толстого', 'Горького', 'Некрасова', 'Тургенева',
  'Достоевского', 'Есенина', 'Маяковского', 'Чайковского', 'Суворова', 'Кутузова',
  'Жукова', 'Рокоссовского', 'Строителей', 'Металлургов', 'Шахтёров', 'Нефтяников',
  'Космонавтов', 'Авиаторов', 'Железнодорожная', 'Транспортная', 'Промышленная',
  'Торговая', 'Рыночная', 'Базарная', 'Вокзальная', 'Аэропортовая', 'Портовая',
  'Береговая', 'Озёрная', 'Прудовая', 'Болотная', 'Горная', 'Степная', 'Пустынная',
  'Таёжная', 'Сибирская', 'Уральская', 'Кавказская', 'Крымская', 'Балтийская',
  'Черноморская', 'Каспийская', 'Волжская', 'Донская', 'Обская', 'Енисейская',
  'Байкальская', 'Амурская', 'Тихоокеанская', 'Арктическая', 'Полярная', 'Северная',
  'Южная', 'Восточная', 'Западная', 'Дальневосточная', 'Сахалинская', 'Камчатская',
  'Якутская', 'Чукотская', 'Магаданская', 'Мурманская', 'Архангельская', 'Карельская',
  'Псковская', 'Новгородская', 'Тверская', 'Ярославская', 'Костромская', 'Ивановская',
  'Владимирская', 'Рязанская', 'Тульская', 'Калужская', 'Смоленская', 'Брянская',
  'Орловская', 'Курская', 'Белгородская', 'Липецкая', 'Тамбовская', 'Пензенская',
];

const OCCUPATIONS = [
  'Инженер', 'Программист', 'Врач', 'Учитель', 'Бухгалтер', 'Юрист', 'Экономист',
  'Менеджер', 'Директор', 'Водитель', 'Строитель', 'Электрик', 'Сантехник', 'Сварщик',
  'Токарь', 'Слесарь', 'Механик', 'Агроном', 'Ветеринар', 'Фармацевт', 'Медсестра',
  'Полицейский', 'Военный', 'Пожарный', 'Спасатель', 'Повар', 'Официант', 'Продавец',
  'Кассир', 'Охранник',
];

const EMPLOYERS = [
  'ПАО Газпром', 'ПАО Роснефть', 'ПАО Сбербанк', 'ПАО ВТБ', 'ПАО Лукойл',
  'ОАО РЖД', 'ПАО Ростелеком', 'ПАО МТС', 'ПАО Мегафон', 'ПАО Билайн',
  'ООО Яндекс', 'ООО Mail.ru Group', 'ПАО Аэрофлот', 'ПАО Норникель', 'ПАО Северсталь',
  'ПАО НЛМК', 'ПАО ММК', 'ПАО Евраз', 'ПАО Алроса', 'ПАО Полюс',
];

let _seed = 42;

function seedRandom(seed) {
  _seed = seed >>> 0;
}

function nextRandom() {
  _seed |= 0;
  _seed = _seed + 0x6D2B79F5 | 0;
  let t = Math.imul(_seed ^ (_seed >>> 15), 1 | _seed);
  t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function randomInt(min, max) {
  return Math.floor(nextRandom() * (max - min + 1)) + min;
}

function randomItem(arr) {
  return arr[Math.floor(nextRandom() * arr.length)];
}

function weightedRandom(items) {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let rand = nextRandom() * totalWeight;
  for (const item of items) {
    rand -= item.weight;
    if (rand <= 0) return item;
  }
  return items[items.length - 1];
}

function weightedIndex(weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let rand = nextRandom() * total;
  for (let i = 0; i < weights.length; i++) {
    rand -= weights[i];
    if (rand <= 0) return i;
  }
  return weights.length - 1;
}

const _hexLookup = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0'));

function generateUUID() {
  const a = (nextRandom() * 0xFFFFFFFF) >>> 0;
  const b = (nextRandom() * 0xFFFF) >>> 0;
  const c = ((nextRandom() * 0x0FFF) >>> 0) | 0x4000;
  const d = ((nextRandom() * 0x3FFF) >>> 0) | 0x8000;
  const e1 = (nextRandom() * 0xFFFF) >>> 0;
  const e2 = (nextRandom() * 0xFFFFFFFF) >>> 0;
  return (
    _hexLookup[a >>> 24] + _hexLookup[(a >>> 16) & 0xFF] +
    _hexLookup[(a >>> 8) & 0xFF] + _hexLookup[a & 0xFF] + '-' +
    _hexLookup[b >>> 8] + _hexLookup[b & 0xFF] + '-' +
    _hexLookup[c >>> 8] + _hexLookup[c & 0xFF] + '-' +
    _hexLookup[d >>> 8] + _hexLookup[d & 0xFF] + '-' +
    _hexLookup[e1 >>> 8] + _hexLookup[e1 & 0xFF] +
    _hexLookup[e2 >>> 24] + _hexLookup[(e2 >>> 16) & 0xFF] +
    _hexLookup[(e2 >>> 8) & 0xFF] + _hexLookup[e2 & 0xFF]
  );
}

function randomDate(startYear, endYear) {
  const start = new Date(startYear, 0, 1).getTime();
  const end = new Date(endYear, 11, 31).getTime();
  return new Date(start + nextRandom() * (end - start));
}

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function generatePhone() {
  const code = randomItem(['900', '901', '902', '903', '904', '905', '906', '908', '909',
    '910', '911', '912', '913', '914', '915', '916', '917', '918', '919',
    '920', '921', '922', '923', '924', '925', '926', '927', '928', '929',
    '930', '931', '932', '933', '934', '936', '937', '938', '939',
    '950', '951', '952', '953', '954', '955', '956', '958',
    '960', '961', '962', '963', '964', '965', '966', '967', '968', '969',
    '977', '978', '980', '981', '982', '983', '984', '985', '986', '987', '988', '989',
    '991', '992', '993', '994', '995', '996', '997', '999']);
  const n1 = String(randomInt(100, 999));
  const n2 = String(randomInt(10, 99)).padStart(2, '0');
  const n3 = String(randomInt(10, 99)).padStart(2, '0');
  return `+7 (${code}) ${n1}-${n2}-${n3}`;
}

const EMAIL_DOMAINS = ['mail.ru', 'yandex.ru', 'gmail.com', 'rambler.ru', 'inbox.ru', 'bk.ru', 'list.ru'];
const TRANSLIT_MAP = {
  'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh','з':'z',
  'и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r',
  'с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'sch',
  'ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya',
};

function translit(str) {
  return str.toLowerCase().split('').map(c => TRANSLIT_MAP[c] || c).join('').replace(/[^a-z]/g, '');
}

function generateEmail(firstName, lastName) {
  const fn = translit(firstName);
  const ln = translit(lastName);
  const num = randomInt(1, 9999);
  return `${fn}.${ln}${num}@${randomItem(EMAIL_DOMAINS)}`;
}

function generatePassportNumber() {
  const series = String(randomInt(1000, 9999));
  const number = String(randomInt(100000, 999999));
  return `${series} ${number}`;
}

function generateRegistrationNumber() {
  return `РЕГ-${randomInt(100000, 999999)}-${randomInt(2010, 2024)}`;
}

function generateNationalId() {
  return String(randomInt(1000000000, 9999999999));
}

function generatePostalCode() {
  return String(randomInt(100000, 999999));
}

function generateAge() {
  let sum = 0;
  for (let i = 0; i < 6; i++) sum += nextRandom();
  const normal = (sum - 3) / 0.7071;
  const age = Math.round(40 + normal * 15);
  return Math.max(18, Math.min(90, age));
}

function generateFamilySize() {
  const weights = [5, 25, 30, 20, 10, 5, 3, 2];
  return weightedIndex(weights) + 1;
}

function generateEducationLevel() {
  const levels = ['Нет образования', 'Начальное', 'Среднее', 'Профессиональное', 'Бакалавр', 'Магистр', 'Докторантура'];
  const weights = [2, 5, 35, 20, 22, 12, 4];
  return levels[weightedIndex(weights)];
}

function generateEmploymentStatus() {
  const statuses = ['Работает', 'Безработный', 'Самозанятый', 'Пенсионер', 'Студент', 'Нетрудоспособный'];
  const weights = [55, 10, 10, 15, 7, 3];
  return statuses[weightedIndex(weights)];
}

function generateCitizenshipStatus() {
  const statuses = ['Гражданин', 'Постоянный резидент', 'Временный резидент', 'Беженец'];
  const weights = [85, 8, 5, 2];
  return statuses[weightedIndex(weights)];
}

function generateMaritalStatus() {
  const statuses = ['Холост/Не замужем', 'Женат/Замужем', 'Разведён/Разведена', 'Вдовец/Вдова', 'В разлуке'];
  const weights = [30, 45, 15, 7, 3];
  return statuses[weightedIndex(weights)];
}

function generateCitizenStatus() {
  const statuses = ['Активный', 'Неактивный', 'Архивный', 'Умер'];
  const weights = [80, 12, 5, 3];
  return statuses[weightedIndex(weights)];
}

function generateAddress(region) {
  const cities = CITIES_BY_REGION[region] || ['Неизвестный город'];
  const city = randomItem(cities);
  const districts = ['Центральный', 'Северный', 'Южный', 'Восточный', 'Западный', 'Ленинский', 'Октябрьский', 'Советский'];
  return {
    street: `ул. ${randomItem(STREET_NAMES)}`,
    building: String(randomInt(1, 200)),
    apartment: String(randomInt(1, 500)),
    city,
    district: randomItem(districts),
    region,
    postalCode: generatePostalCode(),
    country: 'Россия',
  };
}

export function generateSingleCitizenFlat(index) {
  const gender = nextRandom() > 0.51 ? 'male' : 'female';
  const isMale = gender === 'male';

  const firstName = isMale ? randomItem(FIRST_NAMES_MALE) : randomItem(FIRST_NAMES_FEMALE);
  const lastName = randomItem(LAST_NAMES);
  const displayLastName = (!isMale && !lastName.endsWith('а') && !lastName.endsWith('я'))
    ? lastName + 'а'
    : lastName;
  const middleName = isMale ? randomItem(MIDDLE_NAMES_MALE) : randomItem(MIDDLE_NAMES_FEMALE);
  const fullName = `${displayLastName} ${firstName} ${middleName}`;

  const age = generateAge();
  const birthYear = new Date().getFullYear() - age;
  const birthDate = formatDate(new Date(birthYear, randomInt(0, 11), randomInt(1, 28)));

  const region = weightedRandom(REGIONS).name;
  const currentAddress = generateAddress(region);

  const email = generateEmail(firstName, displayLastName);
  const phoneNumber = generatePhone();
  const alternativePhone = nextRandom() > 0.4 ? generatePhone() : null;

  const registrationDate = formatDate(randomDate(2000, 2024));
  const createdAt = new Date(randomDate(2010, 2024)).toISOString();
  const updatedAt = new Date(randomDate(2020, 2024)).toISOString();

  const employmentStatus = generateEmploymentStatus();
  const occupation = (employmentStatus === 'employed' || employmentStatus === 'self_employed')
    ? randomItem(OCCUPATIONS)
    : null;
  const employer = employmentStatus === 'employed' ? randomItem(EMPLOYERS) : null;

  const id = generateUUID();

  return {
    id,
    firstName,
    lastName: displayLastName,
    middleName,
    fullName,
    birthDate,
    age,
    gender,
    citizenshipStatus: generateCitizenshipStatus(),
    registrationDate,
    registrationNumber: generateRegistrationNumber(),
    passportNumber: generatePassportNumber(),
    email,
    phoneNumber,
    alternativePhone,
    currentAddress,
    educationLevel: generateEducationLevel(),
    employmentStatus,
    occupation,
    employer,
    maritalStatus: generateMaritalStatus(),
    familySize: generateFamilySize(),
    createdAt,
    updatedAt,
    status: generateCitizenStatus(),
    nationalIdNumber: generateNationalId(),
    primaryEmail: email,
    primaryPhone: phoneNumber,
  };
}

export function generateCitizensFlat(count = 100000, seed = 42) {
  seedRandom(seed);
  const citizens = [];
  for (let i = 0; i < count; i++) {
    citizens.push(generateSingleCitizenFlat(i));
  }
  return citizens;
}

let _cachedData = null;

export function getMockData() {
  if (!_cachedData) {
    _cachedData = generateCitizensFlat(100000);
  }
  return _cachedData;
}

export function clearMockDataCache() {
  _cachedData = null;
}

export default getMockData;
