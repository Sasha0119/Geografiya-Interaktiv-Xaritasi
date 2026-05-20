/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Country, Continent, QuizQuestion, GeographyFact } from './types';

export const continents: Continent[] = [
  {
    id: 'dunyo',
    name: 'Butun dunyo',
    countriesCount: 15,
    population: '8.0 mlrd',
    area: '510.1 mln km²',
    highestPoint: 'Everest (8,848 m)',
    longestRiver: 'Nil (6,650 km)',
    description: 'Yer sayyorasining etti qit’asi va besh ummonini birlashtiruvchi dunyo xaritasi.',
    color: '#3b82f6'
  },
  {
    id: 'osiyo',
    name: 'Osiyo',
    countriesCount: 4,
    population: '4.7 mlrd',
    area: '44.5 mln km²',
    highestPoint: 'Everest (8,848 m)',
    longestRiver: 'Yanszi (6,300 km)',
    description: 'Dunyodagi eng katta va eng koʻp aholi yashaydigan qit’a. Bu erda eng baland togʻ tizmalari joylashgan.',
    color: '#eab308'
  },
  {
    id: 'yevropa',
    name: 'Yevropa',
    countriesCount: 3,
    population: '746 mln',
    area: '10.1 mln km²',
    highestPoint: 'Elbrus (5,642 m)',
    longestRiver: 'Volga (3,530 km)',
    description: 'Boy tarix, madaniyat va iqtisodiyotga ega qit’a. Dunyoning eng rivojlangan mamlakatlari joylashgan.',
    color: '#06b6d4'
  },
  {
    id: 'afrika',
    name: 'Afrika',
    countriesCount: 3,
    population: '1.4 mlrd',
    area: '30.3 mln km²',
    highestPoint: 'Klimanjaro (5,895 m)',
    longestRiver: 'Nil (6,650 km)',
    description: 'Insoniyat beshigi hisoblangan eng issiq qit’a. Keng savannalar va Sahroi Kabir choʻli bilan mashhur.',
    color: '#f97316'
  },
  {
    id: 'sh-amerika',
    name: 'Shimoliy Amerika',
    countriesCount: 2,
    population: '579 mln',
    area: '24.7 mln km²',
    highestPoint: 'Denali (6,190 m)',
    longestRiver: 'Missisipi (3,730 km)',
    description: 'Tinch va Atlantika okeanlari oraligʻidagi yirik qit’a, yuqori urbanizatsiya va iqtisodiy qudrat egasi.',
    color: '#8b5cf6'
  },
  {
    id: 'j-amerika',
    name: 'Janubiy Amerika',
    countriesCount: 2,
    population: '434 mln',
    area: '17.8 mln km²',
    highestPoint: 'Akonkagua (6,961 m)',
    longestRiver: 'Amazonka (6,400 km)',
    description: 'Dunyodagi eng sersuv daryo Amazonka va eng uzun togʻ tizmasi And togʻlari bu erda joylashgan.',
    color: '#10b981'
  },
  {
    id: 'avstraliya',
    name: 'Avstraliya va Okeaniya',
    countriesCount: 1,
    population: '43 mln',
    area: '8.5 mln km²',
    highestPoint: 'Koszyushko (2,228 m)',
    longestRiver: 'Murrey (2,508 km)',
    description: 'Eng kichik qit’a boʻlib, oʻzining betakror va noyob hayvonot dunyosi (kenguru, koala) bilan ajralib turadi.',
    color: '#ec4899'
  }
];

export const countries: Country[] = [
  {
    id: 'uzb',
    name: 'Oʻzbekiston',
    capital: 'Toshkent',
    population: 36024000,
    continentId: 'osiyo',
    continentName: 'Osiyo',
    area: 448978,
    language: 'Oʻzbekcha',
    flag: '🇺🇿',
    x: 520,
    y: 135,
    funFact: 'Oʻzbekiston dunyodagi faqatgina ikki mamlakatdan biri boʻlib, u okeanga chiqish uchun kamida ikkita davlat hududidan oʻtishi kerak (ikki karra yopiq davlat). Ikkinchisi — Lixtenshteyn.',
    imageUrl: 'https://images.unsplash.com/photo-1528126347496-e26ad9b265ce?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'jpn',
    name: 'Yaponiya',
    capital: 'Tokio',
    population: 125120000,
    continentId: 'osiyo',
    continentName: 'Osiyo',
    area: 377975,
    language: 'Yaponcha',
    flag: '🇯🇵',
    x: 635,
    y: 145,
    funFact: 'Yaponiya 6800 dan ortiq orollardan iborat mamlakat. Tokio esa dunyodagi eng koʻp aholi yashaydigan shahar aglomeratsiyasi hisoblanadi (taxminan 38 million kishi).',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ind',
    name: 'Hindiston',
    capital: 'Nyu-Deli',
    population: 1417000000,
    continentId: 'osiyo',
    continentName: 'Osiyo',
    area: 3287263,
    language: 'Hindi va Inglizcha',
    flag: '🇮🇳',
    x: 545,
    y: 190,
    funFact: 'Hindistonda dunyodagi eng sernam joy — Mausinram qishlogʻi bor, u erda yiliga oʻrtacha 11 871 mm yomgʻir yogʻadi. Shuningdek, shaxmat oʻyini aynan Hindistonda ixtiro qilingan.',
    imageUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sau',
    name: 'Saudiya Arabistoni',
    capital: 'Ar-Riyoz',
    population: 36400000,
    continentId: 'osiyo',
    continentName: 'Osiyo',
    area: 2149690,
    language: 'Arabcha',
    flag: '🇸🇦',
    x: 480,
    y: 175,
    funFact: 'Saudiya Arabistoni hududida bittaham doimiy oqib turuvchi daryo mavjud emas. Davlat chuchuk suv ehtiyojini dengiz suvini tuzsizlantirish orqali qoplaydi.',
    imageUrl: 'https://images.unsplash.com/photo-1586724230021-43d922983811?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'deu',
    name: 'Germaniya',
    capital: 'Berlin',
    population: 84300000,
    continentId: 'yevropa',
    continentName: 'Yevropa',
    area: 357022,
    language: 'Nemischa',
    flag: '🇩🇪',
    x: 425,
    y: 110,
    funFact: 'Dunyoda birinchi nashr etilgan kitob (Gutenberg Injili) Germaniyada chop etilgan. Mamlakat hududining taxminan uchdan bir qismi hali ham oʻrmonlar bilan qoplangan.',
    imageUrl: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gbr',
    name: 'Buyuk Britaniya',
    capital: 'London',
    population: 67300000,
    continentId: 'yevropa',
    continentName: 'Yevropa',
    area: 243610,
    language: 'Inglizcha',
    flag: '🇬🇧',
    x: 395,
    y: 100,
    funFact: 'Angliyadagi mashhur Stonehenge obidasi Misr piramidalaridan ham qadimiyroq variantda qurilgan deb hisoblanadi. Kundalik hayotda inglizlar choy ichish boʻyicha dunyoda etakchilardan biri.',
    imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ita',
    name: 'Italiya',
    capital: 'Rim',
    population: 58870000,
    continentId: 'yevropa',
    continentName: 'Yevropa',
    area: 301340,
    language: 'Italyancha',
    flag: '🇮🇹',
    x: 428,
    y: 128,
    funFact: 'Italiya hududida ikkita mustaqil mitti davlat anklavlari joylashgan: San-Marino va Vatikan. Shuningdek, Italiyada Yevropadagi yagona uchta faol vulqon (Etna, Vezuviy, Stromboli) bor.',
    imageUrl: 'https://images.unsplash.com/photo-1529260839191-348e35cfd395?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'egy',
    name: 'Misr',
    capital: 'Qohira',
    population: 111000000,
    continentId: 'afrika',
    continentName: 'Afrika',
    area: 1010408,
    language: 'Arabcha',
    flag: '🇪🇬',
    x: 465,
    y: 185,
    funFact: 'Giza piramidalari dunyoning qadimgi etti moʻjizasidan bizgacha saqlanib qolgan yagona me’moriy obidadir. Misr hududining 95 foizidan ortigʻi choʻllardan iborat.',
    imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'zaf',
    name: 'Janubiy Afrika',
    capital: 'Pretoriya',
    population: 59890000,
    continentId: 'afrika',
    continentName: 'Afrika',
    area: 1221037,
    language: '11 ta rasmiy til',
    flag: '🇿🇦',
    x: 462,
    y: 310,
    funFact: 'Janubiy Afrikada birdaniga uchta poytaxt shahar bor: Pretoriya (ma’muriy), Keyptaun (qonun chiqaruvchi) va Blumfonteyn (sud hokimiyati).',
    imageUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mdg',
    name: 'Madagaskar',
    capital: 'Antananarivu',
    population: 29600000,
    continentId: 'afrika',
    continentName: 'Afrika',
    area: 587041,
    language: 'Malagas va Fransuzcha',
    flag: '🇲🇬',
    x: 505,
    y: 295,
    funFact: 'Madagaskardagi hayvonlar va oʻsimliklarning qariyb 90 foizini er yuzining boshqa hech qaysi qismida uchratib boʻlmaydi. U dunyodagi toʻrtinchi eng katta oroldir.',
    imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'usa',
    name: 'AQSh',
    capital: 'Vashington',
    population: 333287000,
    continentId: 'sh-amerika',
    continentName: 'Shimoliy Amerika',
    area: 9833517,
    language: 'Inglizcha (amaldagi)',
    flag: '🇺🇸',
    x: 215,
    y: 138,
    funFact: 'AQSh hech qanday rasmiy davlat tiliga ega emas, garchi ingliz tili amalda eng keng tarqalgan boʻlsa ham. Shuningdek, dunyodagi eng birinchi Milliy bogʻ — Yellowstoun shu erda ochilgan.',
    imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'can',
    name: 'Kanada',
    capital: 'Ottava',
    population: 38250000,
    continentId: 'sh-amerika',
    continentName: 'Shimoliy Amerika',
    area: 9984670,
    language: 'Ingliz va Fransuzcha',
    flag: '🇨🇦',
    x: 210,
    y: 100,
    funFact: 'Kanada dunyodagi eng uzun qirgʻoq chizigʻiga ega (202,080 km). Shuningdek, sayyoramizdagi barcha koʻllarning deyarli 60 foizi aynan Kanada hududida joylashgan.',
    imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bra',
    name: 'Braziliya',
    capital: 'Braziliya',
    population: 214300000,
    continentId: 'j-amerika',
    continentName: 'Janubiy Amerika',
    area: 8515767,
    language: 'Portugalcha',
    flag: '🇧🇷',
    x: 320,
    y: 240,
    funFact: 'Braziliya Janubiy Amerika maydonining deyarli 47 foizini qoplaydi va qit’adagi Ekvador hamda Chili davlatlaridan tashqari barcha davlatlar bilan chegaradosh.',
    imageUrl: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'arg',
    name: 'Argentina',
    capital: 'Buenos-Ayres',
    population: 45800000,
    continentId: 'j-amerika',
    continentName: 'Janubiy Amerika',
    area: 2780400,
    language: 'Ispancha',
    flag: '🇦🇷',
    x: 295,
    y: 300,
    funFact: 'Dunyodagi eng keng koʻcha (Xulio Prospekti — kengligi 140 metr va 16 tasmali yoʻl) Buenos-Ayresda joylashgan. Tango raqsi ham shu erda kelib chiqqan.',
    imageUrl: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'aus',
    name: 'Avstraliya',
    capital: 'Kanberra',
    population: 25690000,
    continentId: 'avstraliya',
    continentName: 'Avstraliya',
    area: 7692024,
    language: 'Inglizcha',
    flag: '🇦🇺',
    x: 650,
    y: 285,
    funFact: 'Avstraliya qit’asi butun bir mamlakatni egallagan yagona materikdir. Bu erda odamlardan koʻra kengurular soni koʻproq (kengurular soni 50 millionga yaqin).',
    imageUrl: 'https://images.unsplash.com/photo-1524820197278-540916411e20?auto=format&fit=crop&w=600&q=80'
  }
];

export const facts: GeographyFact[] = [
  {
    id: 1,
    title: 'Yer sayyorasining eng chuqur nuqtasi',
    category: 'Okean',
    text: 'Tinch okeanidagi Mariana botigʻining "Chellenjer botigʻi" eng chuqur joy deb tan olingan. Uning chuqurligi taxminan 10 928 metrdan oshadi. Agar Everest togʻini ushbu botiq tubiga tushirsak, tepasida hali 2 kilometr qalinlikdagi suv qatlami qoladi!',
    icon: '🌊'
  },
  {
    id: 2,
    title: 'Sayyoramizning eng quruq va daxshatli choʻli',
    category: 'Yer',
    text: 'Chilidagi Atakama choʻli er yuzidagi eng quruq joy hisoblanadi. Ba’zi joylarida asrlar davomida umuman yomgʻir yogʻmagan. Toza osmon va past namlik tufayli er yuzidagi eng katta teleskoplar va observatoriyalar aynan shu choʻlda qurilmoqda.',
    icon: '🏜️'
  },
  {
    id: 3,
    title: 'Dunyodagi eng katta va faol togʻ tizmasi',
    category: 'Togʻlar',
    text: 'And togʻ tizmasi — Dunyoning quruqlikdagi eng uzun togʻ tizmasi boʻlib, Janubiy Amerikaning 7 ta davlati boʻylab 7000 km masofaga choʻzilgan. U er sharining eng koʻp faol vulqonlari va baland poytaxtlaridan biri La-Pasni oʻz ichiga oladi.',
    icon: '🏔️'
  },
  {
    id: 4,
    title: 'Tashqi makondan koʻrinadigan yagona tirik tizim',
    category: 'Gʻaroyibot',
    text: 'Avstraliya sohillarida joylashgan Buyuk Toʻsiq Rifi umumiy maydoni 344 ming kvadrat kilometr boʻlib, koinotdan juda aniq koʻrinib turadi. Bu milliardlab mayda marjon poliplari tomonidan yaratilgan dunyodagi eng yirik tirik tuzilmadir.',
    icon: '🪸'
  },
  {
    id: 5,
    title: 'Qutbiy qor choʻllarida qulagan eng hayratlanarli muzlik',
    category: 'Iqlim',
    text: 'Antarktida — Yer sayyorasidagi eng sovuq, eng shamolli va eng quruq materik hisoblanadi. U erda dunyodagi barcha chuchuk suv zaxiralarining taxminan 70% dan ortigʻi muzlik koʻrinishida toʻplangan. Agar bu muzliklarning barchasi erisa, dunyo okeanining sathi 60 metrga koʻtariladi.',
    icon: '❄️'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Dunyodagi eng kichik maydonga ega boʻlgan mustaqil davlat qaysi?',
    options: ['Monako', 'San-Marino', 'Lixtenshteyn', 'Vatikan'],
    correctAnswer: 'Vatikan',
    explanation: 'Vatikan dunyodagi eng mitti mustaqil davlat boʻlib, uning umumiy maydoni atigi 0.49 kvadrat kilometrni (taxminan 49 gektar) tashkil qiladi va u toʻliq Rim shahri ichida joylashgan.'
  },
  {
    id: 2,
    question: 'Dunyoga mashhur "Mariana botigʻi" qaysi okean hududida joylashgan?',
    options: ['Atlantika okeani', 'Tinch okeani', 'Hind okeani', 'Shimoliy Muz okeani'],
    correctAnswer: 'Tinch okeani',
    explanation: 'Mariana botigʻi gʻarbiy Tinch okeanida joylashgan va dunyodagi eng chuqur okean botigʻi hisoblanadi.'
  },
  {
    id: 3,
    question: 'Qaysi mamlakat hududini okeanga chiqish daxlsizligi nuqtai nazaridan "ikki karra yopiq davlat" deb ataymiz?',
    options: ['Mongoliya', 'Oʻzbekiston', 'Shveytsariya', 'Niger'],
    correctAnswer: 'Oʻzbekiston',
    explanation: 'Oʻzbekiston va Lixtenshteyn dunyodagi yagona "ikki karra quriqlik bilan oʻralgan" davlatlardir. Ya’ni, ulardan okeanga chiqish uchun kamida ikkita davlat chegarasini kesib oʻtish lozim.'
  },
  {
    id: 4,
    question: 'Dunyodagi eng uzun togʻ tizmasi qaysi qit’ada joylashgan?',
    options: ['Osiyo (Himolay)', 'Yevropa (Alp)', 'Janubiy Amerika (And)', 'Shimoliy Amerika (Kordilyer)'],
    correctAnswer: 'Janubiy Amerika (And)',
    explanation: 'And togʻ tizmasi Janubiy Amerika boʻylab taxminan 7,000 km masofada joylashgan dunyodagi eng uzun quruqlikdagi togʻ zanjiri hisoblanadi.'
  },
  {
    id: 5,
    question: 'Eng koʻp vaqt poytaxtga ega boʻlgan davlat qaysi (3 ta poytaxt shahri bor)?',
    options: ['Janubiy Afrika Respublikasi', 'Hindiston', 'Braziliya', 'Nigeriya'],
    correctAnswer: 'Janubiy Afrika Respublikasi',
    explanation: 'Janubiy Afrika uchta poytaxtga ega: Pretoriya (ma’muriy), Keyptaun (qonun chiqaruvchi), Blumfonteyn (sud).'
  },
  {
    id: 6,
    question: 'Insoniyat tarixidagilar koʻrgan eng uzun va sersuv daryo Amazonka qaysi daryo havzasini tashkil qiladi?',
    options: ['Afrika', 'Janubiy Amerika', 'Osiyo', 'Avstraliya'],
    correctAnswer: 'Janubiy Amerika',
    explanation: 'Amazonka daryosi asosan Braziliya, Peru va Kolumbiya kabi Janubiy Amerikaning bir qancha davlatlari boʻylab oqadigan, suv hajmi jihatidan dunyodagi eng yirik daryodir.'
  }
];
