// Мультиязычная объединенная база данных тренировок дома (без инвентаря) и диет на 7 дней
export const yearWorkoutPlan = [
  {
    day: 1,
    title: {
      ru: 'Низ тела и Ягодицы',
      en: 'Lower Body & Glutes',
      az: 'Aşağı Hissə və Çanaq',
    },
    exercises: [
      {
        name: {
          ru: '1. Болгарские приседания (опора на диван)',
          en: '1. Bulgarian Split Squats (sofa)',
          az: '1. Bolqar oturması (divan)',
        },
        desc: {
          ru: '3-4 подхода по 12 раз',
          en: '3-4 sets of 12 reps',
          az: '3-4 yanaşma, 12 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Bulgarian+split+squat+at+home',
      },
      {
        name: {
          ru: '2. Ягодичный мостик (стопы на краю дивана)',
          en: '2. Elevated Glute Bridge',
          az: '2. Çanaq körpüsü (divan)',
        },
        desc: {
          ru: '4 подхода по 20 раз',
          en: '4 sets of 20 reps',
          az: '4 yanaşma, 20 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Elevated+glute+bridge',
      },
      {
        name: {
          ru: '3. Приседания Плие',
          en: '3. Plie Squats',
          az: '3. Plie oturması',
        },
        desc: {
          ru: '3 подхода по 20 раз',
          en: '3 sets of 20 reps',
          az: '3 yanaşma, 20 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Plie+squat+bodyweight',
      },
      {
        name: {
          ru: '4. Зашагивания на стул',
          en: '4. Chair Step-ups',
          az: '4. Stula addımlama',
        },
        desc: {
          ru: '3 подхода по 15 раз',
          en: '3 sets of 15 reps',
          az: '3 yanaшma, 15 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Chair+step+ups',
      },
      {
        name: {
          ru: '5. Стульчик у стены (Статика)',
          en: '5. Wall Sit (Static)',
          az: '5. Divar oturuşu (Statik)',
        },
        desc: {
          ru: '3-4 подхода по 45 секунд',
          en: '3-4 sets of 45 sec',
          az: '3-4 yanaşma, 45 saniyə',
        },
        img: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Wall+sit+exercise',
      },
    ],
  },
  {
    day: 2,
    title: {
      ru: 'Верх тела и Руки',
      en: 'Upper Body & Arms',
      az: 'Yuxarı Hissə və Qollar',
    },
    exercises: [
      {
        name: {
          ru: '1. Обратные отжимания от дивана',
          en: '1. Chair Tricep Dips',
          az: '1. Divardan tərs jim',
        },
        desc: {
          ru: '4 подхода по 12 раз',
          en: '4 sets of 12 reps',
          az: '4 yanaşma, 12 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1599058917200-a504313f8352?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Chair+tricep+dips',
      },
      {
        name: {
          ru: '2. Отжимания от стола',
          en: '2. Incline Push-ups',
          az: '2. Masadan jim',
        },
        desc: {
          ru: '3-4 подхода по 15 раз',
          en: '3-4 sets of 15 reps',
          az: '3-4 yanaşma, 15 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Incline+push+ups+home',
      },
      {
        name: {
          ru: '3. Отжимания от стены',
          en: '3. Wall Push-ups',
          az: '3. Divardan jim',
        },
        desc: {
          ru: '3 подхода по 20 раз',
          en: '3 sets of 20 reps',
          az: '3 yanaşma, 20 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Wall+push+ups',
      },
      {
        name: {
          ru: '4. Лодочка на полу',
          en: '4. Superman Exercise',
          az: '4. Qayıq hərəkəti',
        },
        desc: {
          ru: '4 подхода по 15 раз',
          en: '4 sets of 15 reps',
          az: '4 yanaşma, 15 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Superman+exercise+back',
      },
      {
        name: {
          ru: '5. Планка на локтях',
          en: '5. Elbow Plank',
          az: '5. Dirsək plankası',
        },
        desc: {
          ru: '3 подхода по 45 секунд',
          en: '3 sets of 45 sec',
          az: '3 yanaşma, 45 saniyə',
        },
        img: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Plank+shoulder+taps',
      },
    ],
  },
  {
    day: 3,
    title: { ru: 'Кардио и Пресс', en: 'Cardio HIIT', az: 'Kardio Yağyaxma' },
    exercises: [
      {
        name: {
          ru: '1. Берпи со своим весом',
          en: '1. Burpees',
          az: '1. Burpee',
        },
        desc: {
          ru: '4 подхода по 10 раз',
          en: '4 sets of 10 reps',
          az: '4 yanaşma, 10 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Burpees',
      },
    ],
  },
  {
    day: 4,
    title: {
      ru: 'Активная растяжка',
      en: 'Home Stretching',
      az: 'Ev Dartınmaları',
    },
    exercises: [
      {
        name: {
          ru: '1. Комплекс релакса',
          en: '1. Stretch Routine',
          az: '1. Dartınma kompleksi',
        },
        desc: {
          ru: '3 подхода по 5 минут',
          en: '3 sets of 5 min',
          az: '3 x 5 dəqiqə',
        },
        img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Stretch',
      },
    ],
  },
  {
    day: 5,
    title: { ru: 'Проработка Кора', en: 'Core Workout', az: 'Pres və Kor' },
    exercises: [
      {
        name: {
          ru: '1. Скручивания у дивана',
          en: '1. Crunches',
          az: '1. Pres hərəkəti',
        },
        desc: {
          ru: '4 подхода по 20 раз',
          en: '4 sets of 20 reps',
          az: '4 yanaşma, 20 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Crunches',
      },
    ],
  },
  {
    day: 6,
    title: {
      ru: 'Мощный Фулбоди',
      en: 'Full Body Tone',
      az: 'Tam Bədən Tonusu',
    },
    exercises: [
      {
        name: {
          ru: '1. Приседания + Выпады',
          en: '1. Squat to Lunge',
          az: '1. Oturma və Addımlama',
        },
        desc: {
          ru: '4 подхода по 15 раз',
          en: '4 sets of 15 reps',
          az: '4 yanaşma, 15 təkrar',
        },
        img: 'https://images.unsplash.com/photo-1599058917200-a504313f8352?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Fullbody',
      },
    ],
  },
  {
    day: 7,
    title: { ru: 'Финальный Рельеф', en: 'Final Shred', az: 'Yekun Relyef' },
    exercises: [
      {
        name: {
          ru: '1. Стульчик + Планка',
          en: '1. Wall Sit & Plank',
          az: '1. Divar oturuşu və Planka',
        },
        desc: {
          ru: '3 подхода по 45 секунд',
          en: '3 sets of 45 sec',
          az: '3 yanaşma, 45 saniyə',
        },
        img: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?auto=format&fit=crop&w=300&q=80',
        url: 'https://www.youtube.com/results?search_query=Plank',
      },
    ],
  },
]

export const dietDatabase = {
  1: {
    ru: {
      b: 'Овсянка (80г) + 3 яйца + банан',
      l: 'Куриное филе (150г) + Гречка + Салат',
      s: 'Миндаль (30г) + Яблоко',
      d: 'Рыба (200г) + Брокколи',
    },
    en: {
      b: 'Oatmeal (80g) + 3 eggs + banana',
      l: 'Chicken (150g) + Buckwheat + Salad',
      s: 'Almonds (30g) + Apple',
      d: 'Fish (200g) + Broccoli',
    },
    az: {
      b: 'Yulaf (80q) + 3 yumurta + banan',
      l: 'Toyuq (150q) + Qarabaşaq + Salat',
      s: 'Badam (30q) + Alma',
      d: 'Balıq (200q) + Brokoli',
    },
  },
  2: {
    ru: {
      b: 'Омлет из 3 яиц + тост',
      l: 'Индейка (150г) + Бурый рис + Огурцы',
      s: 'Грецкие орехи + Киви',
      d: 'Говядина (150г) + Стручковая фасоль',
    },
    en: {
      b: '3-egg omelet + toast',
      l: 'Turkey (150g) + Brown rice + Cucumbers',
      s: 'Walnuts + Kiwi',
      d: 'Beef (150g) + Green beans',
    },
    az: {
      b: '3 yumurta omleti + tost',
      l: 'Hinduşka (150q) + Qonur düyü + Xiyar',
      s: 'Qoz + Kivi',
      d: 'Mal əti (150q) + Lobya',
    },
  },
  3: {
    ru: {
      b: 'Творог 5% (200г) + Ягоды',
      l: 'Белая рыба (200г) + Булгур + Зелень',
      s: 'Кефир + Цельнозерновой хлебец',
      d: 'Куриное филе + Черри',
    },
    en: {
      b: 'Cottage cheese (200g) + Berries',
      l: 'White fish (200g) + Bulgur + Greens',
      s: 'Kefir + Crispbread',
      d: 'Chicken breast + Cherry tomatoes',
    },
    az: {
      b: 'Kəsmik 5% (200q) + Giləmeyvə',
      l: 'Ağ balıq (200q) + Bulqur + Göyərti',
      s: 'Kefir + Tam taxıllı çörək',
      d: 'Toyuq sinəsi + Çerri',
    },
  },
  4: {
    ru: {
      b: 'Овсяноблин с творожным сыром',
      l: 'Тушеная индейка + Киноа + Кабачки',
      s: 'Зеленое яблоко + Кешью',
      d: 'Запеченный хек + Цветная капуста',
    },
    en: {
      b: 'Oat-pancake with cream cheese',
      l: 'Stewed turkey + Quinoa + Zucchini',
      s: 'Green apple + Cashews',
      d: 'Baked hake + Cauliflower',
    },
    az: {
      b: 'Pendirli yulaf fəsəlisi',
      l: 'Hinduşka soyutması + Kinoа + Qabaq',
      s: 'Yaşıl alma + Keşyu',
      d: 'Sobada xek + Gül kələmi',
    },
  },
  5: {
    ru: {
      b: '3 вареных яйца + Авокадо тост',
      l: 'Говядина (150г) + Гречка + Овощи',
      s: 'Натуральный йогурт + Апельсин',
      d: 'Морепродукты (200г) + Салат',
    },
    en: {
      b: '3 boiled eggs + Avocado toast',
      l: 'Beef (150g) + Buckwheat + Veggies',
      s: 'Natural yogurt + Orange',
      d: 'Seafood (200g) + Salad',
    },
    az: {
      b: '3 qaynadılmış yumurta + Avokado tost',
      l: 'Mal əti (150q) + Qarabaşaq + Tərəvəz',
      s: 'Təbii yoqurt + Portağal',
      d: 'Dəniz məhsulları (200q) + Salat',
    },
  },
  6: {
    ru: {
      b: 'Пшенная каша + Белковый омлет',
      l: 'Куриная грудка + Бурый рис + Рагу',
      s: 'Фундук + Груша',
      d: 'Запеченный судак + Брокколи',
    },
    en: {
      b: 'Millet porridge + Egg white omelet',
      l: 'Chicken breast + Brown rice + Stew',
      s: 'Hazelnuts + Pear',
      d: 'Baked pike-perch + Broccoli',
    },
    az: {
      b: 'Darı sıyığı + Yumurta ağı omleti',
      l: 'Toyuq sinəsi + Qonur düyü + Raqu',
      s: 'Fındıq + Armud',
      d: 'Sobada sudak + Brokoli',
    },
  },
  7: {
    ru: {
      b: 'Скрэмбл из 3 яиц + Сырный тост',
      l: 'Стейк из индейки + Картофель отварной',
      s: 'Творог 2% + Ягоды',
      d: 'Рыбные котлеты + Капустный салат',
    },
    en: {
      b: '3-egg scramble + Cheese toast',
      l: 'Turkey steak + Boiled potato',
      s: 'Cottage cheese 2% + Berries',
      d: 'Fish cakes + Cabbage salad',
    },
    az: {
      b: '3 yumurta skrembl + Pendirli tost',
      l: 'Hinduşka steyki + Qaynadılmış kartof',
      s: 'Kəsmik 2% + Giləmeyvə',
      d: 'Balıq kotleti + Kələm salatı',
    },
  },
}
