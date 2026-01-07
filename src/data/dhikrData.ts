import { Dhikr } from '../types';

/**
 * Sample Dhikr data with morning, evening, prayer, and general invocations
 */

export const dhikrData: Dhikr[] = [
  // Morning Dhikr
  {
    id: '1',
    category: 'morning',
    titleArabic: 'أَذْكَارُ الصَّبَاح',
    titleTransliteration: 'Adhkar As-Sabah',
    titleTranslation: {
      fr: 'Invocations du matin',
      en: 'Morning Remembrance',
    },
    textArabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    textTransliteration: 'Asbahna wa asbahal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wahuwa \'ala kulli shay\'in qadir',
    textTranslation: {
      fr: 'Nous voici au matin et le royaume appartient à Allah. Louange à Allah. Il n\'y a de divinité qu\'Allah, Unique, sans associé. À Lui la royauté, à Lui la louange et Il est capable de toute chose.',
      en: 'We have reached the morning and at this very time all sovereignty belongs to Allah. All praise is for Allah. There is none worthy of worship except Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things competent.',
    },
    benefits: {
      fr: 'Protection contre le mal durant la journée',
      en: 'Protection from evil during the day',
    },
    repetitions: 1,
    scheduledTimes: [{ hour: 6, minute: 0, enabled: true }],
    source: 'Muslim',
  },
  {
    id: '2',
    category: 'morning',
    titleArabic: 'آيَةُ الْكُرْسِيّ',
    titleTransliteration: 'Ayat Al-Kursi',
    titleTranslation: {
      fr: 'Le verset du Trône',
      en: 'The Throne Verse',
    },
    textArabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
    textTransliteration: 'Allahu la ilaha illa huwa al-hayyul-qayyum, la ta\'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard',
    textTranslation: {
      fr: 'Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre.',
      en: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth.',
    },
    benefits: {
      fr: 'Protection complète pour la journée',
      en: 'Complete protection for the day',
    },
    repetitions: 1,
    scheduledTimes: [{ hour: 6, minute: 0, enabled: true }],
    source: 'Coran 2:255',
  },

  // Evening Dhikr
  {
    id: '3',
    category: 'evening',
    titleArabic: 'أَذْكَارُ الْمَسَاء',
    titleTransliteration: 'Adhkar Al-Masa',
    titleTranslation: {
      fr: 'Invocations du soir',
      en: 'Evening Remembrance',
    },
    textArabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    textTransliteration: 'Amsayna wa amsal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wahuwa \'ala kulli shay\'in qadir',
    textTranslation: {
      fr: 'Nous voici au soir et le royaume appartient à Allah. Louange à Allah. Il n\'y a de divinité qu\'Allah, Unique, sans associé. À Lui la royauté, à Lui la louange et Il est capable de toute chose.',
      en: 'We have reached the evening and at this very time all sovereignty belongs to Allah. All praise is for Allah. There is none worthy of worship except Allah, alone, without partner.',
    },
    benefits: {
      fr: 'Protection contre le mal durant la nuit',
      en: 'Protection from evil during the night',
    },
    repetitions: 1,
    scheduledTimes: [{ hour: 18, minute: 0, enabled: true }],
    source: 'Muslim',
  },

  // Prayer Related
  {
    id: '4',
    category: 'prayer',
    titleArabic: 'دُعَاءُ قَبْلَ الصَّلَاة',
    titleTransliteration: 'Dua Qabla As-Salat',
    titleTranslation: {
      fr: 'Invocation avant la prière',
      en: 'Supplication before prayer',
    },
    textArabic: 'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ',
    textTransliteration: 'Allahumma ba\'id bayni wa bayna khatayaya kama ba\'adta bayna-l-mashriqi wa-l-maghrib',
    textTranslation: {
      fr: 'Ô Allah, éloigne de moi mes péchés comme Tu as éloigné l\'orient de l\'occident',
      en: 'O Allah, distance me from my sins just as You have distanced the east from the west',
    },
    benefits: {
      fr: 'Purification avant la prière',
      en: 'Purification before prayer',
    },
    repetitions: 1,
    source: 'Bukhari',
  },
  {
    id: '5',
    category: 'prayer',
    titleArabic: 'دُعَاءُ بَعْدَ الصَّلَاة',
    titleTransliteration: 'Dua Ba\'da As-Salat',
    titleTranslation: {
      fr: 'Invocation après la prière',
      en: 'Supplication after prayer',
    },
    textArabic: 'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ. اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَام',
    textTransliteration: 'Astaghfirullah (3x). Allahumma antas-salam wa minkas-salam, tabarakta ya dhal-jalali wal-ikram',
    textTranslation: {
      fr: 'Je demande pardon à Allah (3x). Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la Majesté et de la Générosité',
      en: 'I seek Allah\'s forgiveness (3x). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honor',
    },
    repetitions: 1,
    source: 'Muslim',
  },

  // General Dhikr
  {
    id: '6',
    category: 'general',
    titleArabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    titleTransliteration: 'SubhanAllahi wa bihamdihi',
    titleTranslation: {
      fr: 'Gloire et pureté à Allah et par Sa louange',
      en: 'Glory be to Allah and praise Him',
    },
    textArabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيم',
    textTransliteration: 'SubhanAllahi wa bihamdihi, SubhanAllahil-\'Adheem',
    textTranslation: {
      fr: 'Gloire et pureté à Allah et par Sa louange, Gloire et pureté à Allah le Magnifique',
      en: 'Glory be to Allah and praise Him, Glory be to Allah the Great',
    },
    benefits: {
      fr: 'Un palmier planté au Paradis pour chaque récitation',
      en: 'A tree planted in Paradise for each recitation',
    },
    repetitions: 100,
    source: 'Tirmidhi',
  },
  {
    id: '7',
    category: 'general',
    titleArabic: 'لَا إِلَهَ إِلَّا اللَّه',
    titleTransliteration: 'La ilaha illallah',
    titleTranslation: {
      fr: 'Il n\'y a de divinité qu\'Allah',
      en: 'There is no deity except Allah',
    },
    textArabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    textTransliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku walahul-hamd, wahuwa \'ala kulli shay\'in qadir',
    textTranslation: {
      fr: 'Il n\'y a de divinité qu\'Allah, Unique, sans associé. À Lui la royauté, à Lui la louange et Il est capable de toute chose',
      en: 'There is no deity except Allah, alone without partner. To Him belongs dominion and to Him belongs praise, and He is over all things competent',
    },
    benefits: {
      fr: 'Équivaut à libérer dix esclaves',
      en: 'Equivalent to freeing ten slaves',
    },
    repetitions: 10,
    source: 'Bukhari & Muslim',
  },

  // Sleep
  {
    id: '8',
    category: 'sleep',
    titleArabic: 'دُعَاءُ النَّوْم',
    titleTransliteration: 'Dua An-Nawm',
    titleTranslation: {
      fr: 'Invocation avant de dormir',
      en: 'Supplication before sleep',
    },
    textArabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    textTransliteration: 'Bismika Allahumma amutu wa ahya',
    textTranslation: {
      fr: 'En Ton nom ô Allah, je meurs et je vis',
      en: 'In Your name, O Allah, I die and I live',
    },
    benefits: {
      fr: 'Protection durant le sommeil',
      en: 'Protection during sleep',
    },
    repetitions: 1,
    scheduledTimes: [{ hour: 22, minute: 0, enabled: true }],
    source: 'Bukhari',
  },

  // Travel
  {
    id: '9',
    category: 'travel',
    titleArabic: 'دُعَاءُ السَّفَر',
    titleTransliteration: 'Dua As-Safar',
    titleTranslation: {
      fr: 'Invocation du voyage',
      en: 'Supplication for travel',
    },
    textArabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    textTransliteration: 'Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun',
    textTranslation: {
      fr: 'Gloire à Celui qui a mis ceci à notre service alors que nous n\'étions pas capables de les dominer. Et c\'est vers notre Seigneur que nous retournerons',
      en: 'Glory be to Him who has provided this for us though we could never have had it by our efforts. Surely, unto our Lord we are returning',
    },
    benefits: {
      fr: 'Protection durant le voyage',
      en: 'Protection during travel',
    },
    repetitions: 1,
    source: 'Tirmidhi',
  },
];
