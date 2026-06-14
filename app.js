import { yearWorkoutPlan, dietDatabase } from './workouts.js'

// === 1. ГЛОБАЛЬНОЕ СОСТОЯНИЕ ПРИЛОЖЕНИЯ ===
let currentLang = localStorage.getItem('homefit_lang') || 'ru'
let simulatedDay = parseInt(localStorage.getItem('homefit_sim_day')) || 1
let selectedPriceAZN = '60'
let selectedPlanKey = 'plan-3m'
let activeDiscount = 0.0
let realVerificationCode = ''
let currentQuestionIndex = 0
let tempUserRegisterData = null
let selectedUserPreferences = {
  goals: [],
  zones: [],
  dietTypes: [],
  waterStatus: 'normal',
}

const promoCodes = { FIT20: 0.2, SUPER50: 0.5, admin: 1.0 }

// Автоматическая инициализация EmailJS при наличии библиотеки
if (typeof emailjs !== 'undefined') {
  emailjs.init('YOUR_PUBLIC_KEY') // Замени на свой открытый ключ EmailJS
}

// === 2. МУЛЬТИЯЗЫЧНЫЙ СЛОВАРЬ ===
const translations = {
  ru: {
    'nav-program': 'Программа',
    'nav-calculator': 'Калькулятор',
    'btn-login': 'Войти',
    'gate-btn': 'Пройти анализ и активировать',
    'plan-main-title': 'Начните соблюдать эффективную и здоровую диету!',
    'plan-sub-title': 'Выберите план и получите ПРЕМИУМ доступ',
    'plan-1m': '1 Месяц',
    'plan-3m': '3 Месяца',
    'plan-12m': '12 Месяцев',
    'plan-1m-day': 'Стоит всего 0.8 AZN в день',
    'plan-3m-day': 'Стоит всего 2 AZN в день',
    'plan-12m-day': 'Стоит всего 5 AZN в день',
    'plan-access': 'Вы получаете <strong>полный доступ</strong> к приложению',
    'plan-btn': 'Выбираю',
    'sum-sel-plan': 'Выбранный план подписки:',
    'sum-date': 'Дата заказа:',
    'sum-valid': 'Срок действия подписки заканчивается:',
    'sum-amount': 'Сумма к оплате:',
    'sum-method': 'Выберите способ оплаты:',
    'sum-card-pay': 'Оплата картой',
    'sum-next': 'Далее ❯',
    'pay-btn-prefix': 'Оплатить',
    'pay-btn-suffix': 'и открыть кабинет',
    'pay-ready': 'План готов!',
    'pay-title': 'Оплата',
    'card-num': 'Номер карты:',
    'card-exp': 'Срок действия:',
    'auth-title': 'Вход в <span>HomeFit</span>',
    'auth-pass': 'Пароль:',
    'auth-no-acc': 'Впервые у нас?',
    'auth-create': 'Создать аккаунт',
    'auth-reg-title': 'Регистрация',
    'auth-your-name': 'Ваше имя:',
    'auth-reg-btn': 'Зарегистрироваться',
    'auth-has-acc': 'Уже есть аккаунт?',
    'hero-title': 'Ваш персональный <br /><span>нутрициолог и тренер</span>',
    'hero-desc':
      'Пройдите тест, чтобы получить план питания, домашние тренировки и чат с наставником.',
    'hero-badge-1': '3 в 1',
    'hero-badge-2': 'Рацион + Тренинг + Наставник',
    'tab-diet': '🍏 Моя Диета',
    'tab-chat': '💬 Чат с наставником',
    'calc-h': 'Интерактивный <span>калькулятор</span>',
    'lbl-w': 'Ваш вес (кг):',
    'lbl-h': 'Ваш рост (см):',
    'lbl-a': 'Возраст:',
    'lbl-g': 'Пол:',
    'g-fem': 'Женский',
    'g-male': 'Мужской',
    'calc-btn': 'Рассчитать',
    'calc-res-init':
      'Заполни поля выше и нажми кнопку, чтобы программа адаптировала план!',
    'calc-err': 'Пожалуйста, заполните все поля (Вес, Рост, Возраст).',
    'bmi-obese': 'Ожирение',
    'bmi-over': 'Избыточный вес',
    'bmi-normal': 'Норма',
    'bmi-under': 'Дефицит массы',
    dayWord: 'День',
    watchVideo: '🎬 Инструкция упражнения',
    testDayBtn: '⏳ Тест: +1 день',
    statusLocked: 'Закрыто',
    statusActive: 'Доступно',
    weekLocked: 'Этот день заблокирован.',
    dietToday: '🌅 Рацион на СЕГОДНЯ',
    dietTomorrow: '🌌 Подготовка на ЗАВТРА',
    'd-brk': '🌅 ЗАВТРАК:',
    'd-lnc': '🏙️ ОБЕД:',
    'd-snk': '🌆 ПЕРЕКУС:',
    'd-dnr': '🌌 УЖИН:',
    'diet-no-data':
      '🍏 Premium активен! Заполните интерактивный калькулятор выше.',
    'q16-title': 'Какой у вас рост?',
    'q17-title': 'Какой у вас текущий вес?',
    'quiz-cont': 'Продолжить',
    'timer-text': '⚠️ Спешите! Персональная скидка аннулируется через:',
    'calc-res-tmpl':
      "🎯 <strong>Анализ завершен! Ваша цель уже близко:</strong><br><br><span style='font-size: 18px; display:block; margin-bottom: 10px;'>🔥 Индивидуальная норма: <strong style='color:#000; background: var(--accent-green); padding: 4px 10px; border-radius: 6px;'>{kcal} ккал/день</strong></span><span style='font-size:15px; display:block; margin-bottom: 15px;'>📊 Ваш ИМТ: <strong>{bmi}</strong> ({status})</span><hr style='border-color: rgba(46, 213, 115, 0.2); margin: 20px 0;'><p style='font-size: 14px; line-height: 1.6; text-align: left; margin: 0; color: var(--text-main);'>⚠️ <strong>Внимание:</strong> Специально под ваши параметры мы уже рассчитали правильный баланс БЖУ и адаптировали рацион питания вместе с планом тренировок.<br><br>🚀 <strong>Активируйте ПРЕМИУМ-доступ ниже</strong>, чтобы открыть личный кабинет!</p>",
  },
  en: {
    'nav-program': 'Program',
    'nav-calculator': 'Calculator',
    'btn-login': 'Login',
    'gate-btn': 'Analyze & Activate',
    'plan-main-title': 'Start maintaining an effective diet!',
    'plan-sub-title': 'Choose a plan and get PREMIUM access',
    'plan-1m': '1 Month',
    'plan-3m': '3 Months',
    'plan-12m': '12 Months',
    'plan-1m-day': 'Costs only 0.8 AZN per day',
    'plan-3m-day': 'Costs only 2 AZN per day',
    'plan-12m-day': 'Costs only 5 AZN per day',
    'plan-access': 'You get <strong>full access</strong>',
    'plan-btn': 'Select',
    'sum-sel-plan': 'Selected plan:',
    'sum-date': 'Order date:',
    'sum-valid': 'Expires on:',
    'sum-amount': 'Amount to pay:',
    'sum-method': 'Select method:',
    'sum-card-pay': 'Card Payment',
    'sum-next': 'Next ❯',
    'pay-btn-prefix': 'Pay',
    'pay-btn-suffix': '& Open Cabinet',
    'pay-ready': 'Plan Ready!',
    'pay-title': 'Payment',
    'card-num': 'Card Number:',
    'card-exp': 'Expiration:',
    'auth-title': 'Login to <span>HomeFit</span>',
    'auth-pass': 'Password:',
    'auth-no-acc': 'New here?',
    'auth-create': 'Create Account',
    'auth-reg-title': 'Registration',
    'auth-your-name': 'Your Name:',
    'auth-reg-btn': 'Sign Up',
    'auth-has-acc': 'Already have an account?',
    'hero-title': 'Your Personal <br /><span>Nutritionist & Coach</span>',
    'hero-desc':
      'Take the quiz to unlock your meal plan, workouts, and mentor.',
    'hero-badge-1': '3 in 1',
    'hero-badge-2': 'Diet + Training + Mentor',
    'tab-diet': '🍏 My Diet',
    'tab-chat': '💬 Mentor Chat',
    'calc-h': 'Interactive <span>Calculator</span>',
    'lbl-w': 'Weight (kg):',
    'lbl-h': 'Height (cm):',
    'lbl-a': 'Age:',
    'lbl-g': 'Gender:',
    'g-fem': 'Female',
    'g-male': 'Male',
    'calc-btn': 'Calculate',
    'calc-res-init': 'Fill inputs above and click calculate!',
    'calc-err': 'Please fill all fields.',
    'bmi-obese': 'Obese',
    'bmi-over': 'Overweight',
    'bmi-normal': 'Normal weight',
    'bmi-under': 'Underweight',
    dayWord: 'Day',
    watchVideo: '🎬 Watch Guide',
    testDayBtn: '⏳ Test: +1 Day',
    statusLocked: 'Locked',
    statusActive: 'Active',
    weekLocked: 'This day is locked.',
    dietToday: "🌅 TODAY's Menu",
    dietTomorrow: "🌌 TOMORROW's Prep",
    'd-brk': '🌅 BREAKFAST:',
    'd-lnc': '🏙️ LUNCH:',
    'd-snk': '🌆 SNACK:',
    'd-dnr': '🌌 DINNER:',
    'diet-no-data': '🍏 Premium active! Please complete the calculator above.',
    'q16-title': 'What is your height?',
    'q17-title': 'What is your current weight?',
    'quiz-cont': 'Continue',
    'timer-text': '⚠️ Special offer expires in:',
    'calc-res-tmpl':
      "🎯 <strong>Analysis Complete! Your goal is within reach:</strong><br><br><span style='font-size: 18px; display:block; margin-bottom: 10px;'>🔥 Daily Calorie Target: <strong>{kcal} kcal/day</strong></span><span style='font-size:15px; display:block; margin-bottom: 15px;'>📊 Your BMI: <strong>{bmi}</strong> ({status})</span><br><br>🚀 <strong>Activate your PREMIUM access below</strong> to unlock your personal dashboard!",
  },
  az: {
    'nav-program': 'Proqram',
    'nav-calculator': 'Kalkulyator',
    'btn-login': 'Daxil ol',
    'gate-btn': 'Təhlil et və aktivləşdir',
    'plan-main-title': 'Effektiv pəhriz saxlamağa başlayın!',
    'plan-sub-title': 'Plan seçin və PREMİUM giriş əldə edin',
    'plan-1m': '1 Ay',
    'plan-3m': '3 Ay',
    'plan-12m': '12 Ay',
    'plan-1m-day': 'Gündəlik sadəcə 0.8 AZN',
    'plan-3m-day': 'Gündəlik sadəcə 2 AZN',
    'plan-12m-day': 'Gündəlik sadəcə 5 AZN',
    'plan-access': '<strong>Tam giriş</strong> əldə edirsiniz',
    'plan-btn': 'Seçirəm',
    'sum-sel-plan': 'Seçilmiş abunə planı:',
    'sum-date': 'Sifariş tarixi:',
    'sum-valid': 'Bitmə tarixi:',
    'sum-amount': 'Ödəniləcək məbləğ:',
    'sum-method': 'Ödəniş üsulu:',
    'sum-card-pay': 'Kartla ödəniş',
    'sum-next': 'İrəli ❯',
    'pay-btn-prefix': 'Ödə',
    'pay-btn-suffix': 'və Kabineti Aç',
    'pay-ready': 'Plan Hazırdır!',
    'pay-title': 'Ödəniş',
    'card-num': 'Kartın nömrəsi:',
    'card-exp': 'Bitmə tarixi:',
    'auth-title': '<span>HomeFit</span> Giriş',
    'auth-pass': 'Şifrə:',
    'auth-no-acc': 'Hesabınız yoxdur?',
    'auth-create': 'Qeydiyyat',
    'auth-reg-title': 'Qeydiyyat',
    'auth-your-name': 'Adınız:',
    'auth-reg-btn': 'Hesab Yarat',
    'auth-has-acc': 'Artıq hesabınız var?',
    'hero-title': 'Şəxsi <br /><span>Nutrisioloq və Məşqçiniz</span>',
    'hero-desc': 'Testi tamamlayın və planınızı aktivləşdirin.',
    'hero-badge-1': '3-ü 1-də',
    'hero-badge-2': 'Rasion + Məşq + Mentor',
    'tab-diet': '🍏 Pəhrizim',
    'tab-chat': '💬 Mentor Çatı',
    'calc-h': 'İnteraktiv <span>Kalkulyator</span>',
    'lbl-w': 'Çəkiniz (kq):',
    'lbl-h': 'Boyunuz (sm):',
    'lbl-a': 'Yaş:',
    'lbl-g': 'Cins:',
    'g-fem': 'Qadın',
    'g-male': 'Kişi',
    'calc-btn': 'Hesabla',
    'calc-res-init': 'Məlumatları daxil edin və düyməyə basın!',
    'calc-err': 'Zəhmət olmasa bütün xanaları doldurun.',
    'bmi-obese': 'Piylənmə',
    'bmi-over': 'Artıq çəki',
    'bmi-normal': 'Normal çəki',
    'bmi-under': 'Çəki azlığı',
    dayWord: 'Gün',
    watchVideo: '🎬 Məşq təlimatı',
    testDayBtn: '⏳ Test: +1 gün',
    statusLocked: 'Kilidli',
    statusActive: 'Aktiv',
    weekLocked: 'Bu gün kilidlənib.',
    dietToday: '🌅 BUGÜNKÜ rasion',
    dietTomorrow: '🌌 SABAHKI hazırlıq',
    'd-brk': '🌅 SƏHƏR YEMƏYİ:',
    'd-lnc': '🏙️ NAHAR:',
    'd-snk': '🌆 QƏLYALTI:',
    'd-dnr': '🌌 ŞAM YEMƏYİ:',
    'diet-no-data':
      '🍏 Premium aktivdir! Menyunu hazırlamaq üçün kalkulyatoru doldurun.',
    'q16-title': 'Boyunuz nə qədərdir?',
    'q17-title': 'Hazırkı çəkiniz nə qədərdir?',
    'quiz-cont': 'Davam et',
    'timer-text': '⚠️ Şəxsi endirim müddəti bitir:',
    'calc-res-tmpl':
      "🎯 <strong>Analiz tamamlandı! Hədəfiniz çox yaxındır:</strong><br><br><span style='font-size: 18px; display:block; margin-bottom: 10px;'>🔥 Fərdi kalori norması: <strong>{kcal} kkal/gün</strong></span><span style='font-size:15px; display:block; margin-bottom: 15px;'>📊 BİM: <strong>{bmi}</strong> ({status})</span><br><br>🚀 <strong>PREMİUM girişi aktivləşdirin</strong> və şəxsi kabinetinizi açın!",
  },
}

// === 3. СЕТКА ВОПРОСОВ КВИЗА ===
const quizQuestions = [
  {
    title: {
      ru: 'Чего вы хотите достичь?',
      en: 'What is your goal?',
      az: 'Nəyə nail olmaq istəyirsiniz?',
    },
    multiple: true,
    options: [
      {
        value: 'shape',
        text: {
          ru: '💪 Прийти в форму и сделать рельеф',
          en: '💪 Get in shape & tone',
          az: '💪 Formaya düşmək və relyef',
        },
        img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'weight',
        text: {
          ru: '⚖️ Похудеть и сбросить жир',
          en: '⚖️ Lose body fat',
          az: '⚖️ Arıqlamaq və yağ yandırmaq',
        },
        img: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'stamina',
        text: {
          ru: '🔋 Повысить энергии и выносливость',
          en: '🔋 Boost energy level',
          az: '🔋 Enerjini artırmaq',
        },
        img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop',
      },
    ],
  },
  {
    title: {
      ru: 'В какое время суток вам удобнее тренироваться дома?',
      en: 'What time of day do you prefer to train at home?',
      az: 'Evdə günün hansı vaxtı məшq etmək rahatdır?',
    },
    multiple: false,
    options: [
      {
        value: 'morning',
        text: {
          ru: '🌅 Утром (заряд бодрости)',
          en: '🌅 Morning energy',
          az: '🌅 Səhər tezdən',
        },
        img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'evening',
        text: {
          ru: '🌌 Вечером (разгрузка после работы)',
          en: '🌌 Evening de-stress',
          az: '🌌 Axşam işdən sonra',
        },
        img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop',
      },
    ],
  },
  {
    title: {
      ru: 'Выберите ваши главные проблемные зоны:',
      en: 'Select your main target zones:',
      az: 'Əsas problemli nahiyələrinizi seçin:',
    },
    multiple: true,
    options: [
      {
        value: 'abs',
        text: {
          ru: '🤰 Живот и бока',
          en: '🤰 Belly & core',
          az: '🤰 Qarın və yanlar',
        },
        img: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'legs',
        text: {
          ru: '🍗 Ноги и ягодицы',
          en: '🍗 Legs & glutes',
          az: '🍗 Ayaqlar və çanaq',
        },
        img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'arms',
        text: {
          ru: '💪 Руки и плечи',
          en: '💪 Arms & shoulders',
          az: '💪 Qollar və çiyinlər',
        },
        img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=400&auto=format&fit=crop',
      },
    ],
  },
  {
    title: {
      ru: 'Сколько чистой питьевой воды вы выпиваете?',
      en: 'How much pure water do you drink?',
      az: 'Gündə nə qədər təmiz su içirsiniz?',
    },
    multiple: false,
    options: [
      {
        value: 'low_1',
        text: {
          ru: '🚨 Меньше 1 литра',
          en: '🚨 Less than 1 liter',
          az: '🚨 1 litrdən az',
        },
        img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=400&auto=format&fit=crop',
        water: 'low',
      },
      {
        value: 'normal_1',
        text: {
          ru: '💧 1.5 - 2.5 литра',
          en: '💧 1.5 - 2.5 liters',
          az: '💧 1.5 - 2.5 litr',
        },
        img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=400&auto=format&fit=crop',
        water: 'normal',
      },
    ],
  },
  {
    title: {
      ru: 'Укажите ваш тип питания / предпочтения:',
      en: 'Your nutrition type / restrictions:',
      az: 'Qidalanma seçimləriniz:',
    },
    multiple: true,
    options: [
      {
        value: 'all',
        text: {
          ru: '🥩 Ем всё',
          en: '🥩 Standard macro',
          az: '🥩 Hər şey yeyirəm',
        },
        img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'veg',
        text: {
          ru: '🥬 Вегетарианское',
          en: '🥬 Vegetarian',
          az: '🥬 Vegetarian (ətsiz)',
        },
        img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop',
      },
      {
        value: 'lactose',
        text: {
          ru: '🥛 Без лактозы',
          en: '🥛 Lactose-free',
          az: '🥛 Laktozasız',
        },
        img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=400&auto=format&fit=crop',
      },
    ],
  },
]

// === 4. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ИНТЕРФЕЙСА ===
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (translations[currentLang] && translations[currentLang][key]) {
      if (el.tagName === 'INPUT')
        el.placeholder = translations[currentLang][key]
      else el.innerHTML = translations[currentLang][key]
    }
  })
}

function updatePaymentButtonText() {
  const finalPayBtn = document.getElementById('submit-pay-btn')
  if (!finalPayBtn) return
  let finalPrice = Math.round(parseInt(selectedPriceAZN) * (1 - activeDiscount))
  finalPayBtn.innerHTML = `Оплатить ${finalPrice} AZN`
}

function updateSummaryPrices() {
  let base = parseInt(selectedPriceAZN)
  let finalPrice = Math.round(base * (1 - activeDiscount))
  const sPrice = document.getElementById('summary-price')
  const sFootPrice = document.getElementById('summary-footer-price')
  if (sPrice) sPrice.textContent = `${finalPrice} AZN`
  if (sFootPrice) sFootPrice.textContent = `${finalPrice} AZN `
  updatePaymentButtonText()
}

function startScarcityTimer() {
  let deadline = localStorage.getItem('homefit_discount_deadline')
  if (!deadline) {
    deadline = new Date().getTime() + 3 * 60 * 60 * 1000
    localStorage.setItem('homefit_discount_deadline', deadline)
  }
  const timerInterval = setInterval(() => {
    const diff = deadline - new Date().getTime()
    const clock = document.getElementById('countdown-clock')
    if (diff <= 0) {
      clearInterval(timerInterval)
      if (clock) clock.textContent = '00:00:00'
      activeDiscount = 0.0
      updateSummaryPrices()
      return
    }
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24)
      .toString()
      .padStart(2, '0')
    const m = Math.floor((diff / 1000 / 60) % 60)
      .toString()
      .padStart(2, '0')
    const s = Math.floor((diff / 1000) % 60)
      .toString()
      .padStart(2, '0')
    if (clock) clock.textContent = `${h}:${m}:${s}`
  }, 1000)
}

// === 5. ЛОГИКА ДИНАМИЧЕСКОГО КВИЗА ===
function finishQuiz() {
  calculateAndPersonalize()
  startScarcityTimer()
  const qProg = document.getElementById('quiz-progress')
  if (qProg) qProg.style.width = '100%'

  const quizFlow = document.getElementById('quiz-flow')
  if (quizFlow) quizFlow.style.display = 'none'

  const loadingScreen = document.getElementById('quiz-loading-screen')
  const orderSummary = document.getElementById('paywall-order-summary')
  if (loadingScreen) loadingScreen.style.display = 'block'

  setTimeout(() => {
    if (loadingScreen) loadingScreen.style.display = 'none'
    if (orderSummary) orderSummary.style.display = 'block'

    const sPlanName = document.getElementById('summary-plan-name')
    const sDate = document.getElementById('summary-date')
    const sExpiry = document.getElementById('summary-expiry')

    if (sPlanName)
      sPlanName.textContent =
        translations[currentLang][selectedPlanKey] || selectedPlanKey
    updateSummaryPrices()

    if (sDate) sDate.textContent = new Date().toLocaleDateString()
    let expDate = new Date()
    expDate.setMonth(
      expDate.getMonth() +
        (selectedPlanKey === 'plan-1m'
          ? 1
          : selectedPlanKey === 'plan-12m'
            ? 12
            : 3),
    )
    if (sExpiry) sExpiry.textContent = expDate.toLocaleDateString()
  }, 1500)
}

function renderBiometricsStep(type) {
  const t = translations[currentLang]
  const dynamicContainer = document.getElementById('dynamic-quiz-container')
  if (!dynamicContainer) return

  if (type === 'height') {
    dynamicContainer.innerHTML = `
      <h3 style="text-align: center;">${t['q16-title']}</h3>
      <div class="quiz-input-wrapper">
        <input type="number" id="quiz-height-input" placeholder="175" class="quiz-premium-input" />
        <span class="quiz-input-unit">см</span>
      </div>
      <button id="quiz-next-height" class="test-day-btn" style="width:100%; max-width:300px; display:block; margin:0 auto; padding:12px; background:var(--accent-green); color:#000; font-weight:700; border:none;">${t['quiz-cont']}</button>
    `
    document
      .getElementById('quiz-next-height')
      ?.addEventListener('click', () => {
        const val = document.getElementById('quiz-height-input').value
        const hInput = document.getElementById('height')
        if (val && hInput) hInput.value = val
        renderBiometricsStep('weight')
      })
  } else {
    dynamicContainer.innerHTML = `
      <h3 style="text-align: center;">${t['q17-title']}</h3>
      <div class="quiz-input-wrapper">
        <input type="number" id="quiz-weight-input" placeholder="80" class="quiz-premium-input" />
        <span class="quiz-input-unit">кг</span>
      </div>
      <button id="quiz-finish-btn" class="test-day-btn" style="width:100%; max-width:300px; display:block; margin:0 auto; padding:12px; background:var(--accent-green); color:#000; font-weight:700; border:none;">${t['gate-btn']}</button>
    `
    document
      .getElementById('quiz-finish-btn')
      ?.addEventListener('click', () => {
        const val = document.getElementById('quiz-weight-input').value
        const wInput = document.getElementById('weight')
        if (val && wInput) wInput.value = val
        finishQuiz()
      })
  }
}

function renderCurrentQuestion() {
  const dynamicContainer = document.getElementById('dynamic-quiz-container')
  if (!dynamicContainer) return

  const totalSteps = quizQuestions.length + 2
  const progressPercent = (currentQuestionIndex / totalSteps) * 100
  const qProg = document.getElementById('quiz-progress')
  if (qProg) qProg.style.width = `${progressPercent}%`

  if (currentQuestionIndex >= quizQuestions.length) {
    const topW = document.getElementById('weight')?.value
    const topH = document.getElementById('height')?.value
    if (topW && topH) {
      finishQuiz()
      return
    }
    renderBiometricsStep(topH ? 'weight' : 'height')
    return
  }

  const q = quizQuestions[currentQuestionIndex]
  const currentTitle = q.title[currentLang] || q.title['en']

  let html = `
    <h3 style="text-align: center; margin-bottom: 25px;">${currentTitle}</h3>
    <div class="quiz-options-grid">
  `

  q.options.forEach((opt, idx) => {
    const optText = opt.text[currentLang] || opt.text['en']
    html += `
      <div class="quiz-card" data-idx="${idx}" data-value="${opt.value}">
        <div class="quiz-card-img-wrap"><img src="${opt.img}" alt="option"></div>
        <div class="quiz-card-info"><span>${optText}</span></div>
      </div>
    `
  })

  html += `</div>`
  if (q.multiple) {
    html += `<button id="quiz-multi-next-btn" class="test-day-btn" style="width:100%; max-width:300px; display:block; margin:25px auto 0; padding:12px; background:var(--accent-green); color:#000; font-weight:700; border:none;">Продолжить</button>`
  }

  dynamicContainer.innerHTML = html

  dynamicContainer.querySelectorAll('.quiz-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (q.multiple) {
        card.classList.toggle('selected')
      } else {
        const opt = q.options[parseInt(card.getAttribute('data-idx'))]
        if (opt.water) selectedUserPreferences.waterStatus = opt.water
        currentQuestionIndex++
        renderCurrentQuestion()
      }
    })
  })

  document
    .getElementById('quiz-multi-next-btn')
    ?.addEventListener('click', () => {
      dynamicContainer.querySelectorAll('.quiz-card.selected').forEach((c) => {
        const val = c.getAttribute('data-value')
        if (currentQuestionIndex === 0) selectedUserPreferences.goals.push(val)
        if (currentQuestionIndex === 2) selectedUserPreferences.zones.push(val)
        if (currentQuestionIndex === 4)
          selectedUserPreferences.dietTypes.push(val)
      })
      currentQuestionIndex++
      renderCurrentQuestion()
    })
}

// === 6. ФИТНЕС РАСЧЕТЫ И КАЛЬКУЛЯТОР ===
function calculateAndPersonalize() {
  const weight = parseFloat(document.getElementById('weight')?.value) || 75
  const height = parseFloat(document.getElementById('height')?.value) || 175
  const age = parseFloat(document.getElementById('age')?.value) || 25
  const gender = document.getElementById('gender')?.value || 'male'
  const resultDiv = document.getElementById('result')
  const t = translations[currentLang]

  if (
    !document.getElementById('weight')?.value ||
    !document.getElementById('height')?.value
  ) {
    if (resultDiv) {
      resultDiv.style.color = '#ff4757'
      resultDiv.innerHTML = t['calc-err']
    }
    return
  }
  localStorage.setItem('homefit_user_data', JSON.stringify({ gender, weight }))
  let bmr = 10 * weight + 6.25 * height - 5 * age
  bmr = gender === 'male' ? bmr + 5 : bmr - 161
  const lossCalories = Math.round(bmr * 1.375 * 0.85)
  const bmi = weight / (height / 100) ** 2

  if (resultDiv) {
    resultDiv.style.background = 'rgba(46, 213, 115, 0.05)'
    resultDiv.style.color = 'var(--accent-green)'
    resultDiv.innerHTML = t['calc-res-tmpl']
      .replace('{kcal}', lossCalories)
      .replace('{bmi}', bmi.toFixed(1))
      .replace('{status}', bmi >= 25 ? t['bmi-over'] : t['bmi-normal'])
  }
  renderDietUI()
}

// === 7. ЖИВОЙ СИНХРОННЫЙ РЕНДЕР ЛИЧНОГО КАБИНЕТА ===
function renderWorkoutsUI() {
  const panelWorkouts = document.getElementById('panel-workouts')
  if (!panelWorkouts) return
  const t = translations[currentLang]
  let html = `<div class="days-grid">`
  yearWorkoutPlan.forEach((dayData) => {
    const isUnlocked = dayData.day <= simulatedDay
    html += `
      <div class="day-card ${isUnlocked ? '' : 'locked'}">
        <div class="day-header">
          <span style="font-size:16px; font-weight:700;">${t['dayWord']} ${dayData.day}</span>
          <span class="day-status">${isUnlocked ? t['statusActive'] : t['statusLocked']}</span>
        </div>
        <p style="font-weight:600; margin: 0 0 15px 0; font-size:14px; color:var(--accent-green);">${dayData.title[currentLang] || dayData.title['en']}</p>
        <div class="exercises-list">
    `
    if (isUnlocked) {
      dayData.exercises.forEach((ex, idx) => {
        html += `
          <div class="exercise-item" data-ex-id="${dayData.day}-${idx}">
            <div class="exercise-header">▶ ${ex.name[currentLang] || ex.name['en']}</div>
            <div class="exercise-desc">${ex.desc[currentLang] || ex.desc['en']}</div>
            <div class="exercise-panel" id="panel-${dayData.day}-${idx}">
              <img src="${ex.img}" alt="guide"/>
              <a href="${ex.url}" target="_blank" class="yt-link-btn">${t['watchVideo']}</a>
            </div>
          </div>
        `
      })
    } else {
      html += `<p style="color:var(--text-muted); font-size:13px; margin:10px 0;">${t['weekLocked']}</p>`
    }
    html += `</div></div>`
  })
  panelWorkouts.innerHTML = html += `</div>`
  panelWorkouts.querySelectorAll('.exercise-item').forEach((item) => {
    item.addEventListener('click', () => {
      const p = document.getElementById(
        'panel-' + item.getAttribute('data-ex-id'),
      )
      if (p) p.style.display = p.style.display === 'block' ? 'none' : 'block'
    })
  })
}

function renderDietUI() {
  const panelDiet = document.getElementById('panel-diet')
  if (!panelDiet) return
  const currentEmail = localStorage.getItem('homefit_current_user')
  const users = JSON.parse(localStorage.getItem('homefit_users')) || []
  const user = users.find(
    (u) => u.email.toLowerCase() === (currentEmail || '').toLowerCase(),
  )
  const t = translations[currentLang]

  if (!user || !user.isPremium) {
    panelDiet.innerHTML = `<div style="padding: 40px; text-align: center; color: #ff4757; font-weight: 600;">🔒 План диеты заблокирован. Пожалуйста, оплатите Премиум-доступ.</div>`
    return
  }
  const savedData = localStorage.getItem('homefit_user_data')
  if (!savedData) {
    panelDiet.innerHTML = `<div style="padding: 40px; text-align: center; color: #ffa502; font-weight: 600;">${t['diet-no-data']}</div>`
    return
  }

  const nextDay = simulatedDay === 7 ? 1 : simulatedDay + 1
  let todayDiet = JSON.parse(
    JSON.stringify(
      dietDatabase[simulatedDay]?.[currentLang] ||
        dietDatabase[simulatedDay]?.['en'],
    ),
  )
  let tomorrowDiet = JSON.parse(
    JSON.stringify(
      dietDatabase[nextDay]?.[currentLang] || dietDatabase[nextDay]?.['en'],
    ),
  )

  if (selectedUserPreferences.dietTypes.includes('veg')) {
    const rMeat = (s) =>
      s.replace(
        /Куриное филе|Индейка|Говядина|Рыба|Chicken|Turkey|Beef|Fish/gi,
        '🥦 Тофу / Нут',
      )
    todayDiet.b = rMeat(todayDiet.b)
    todayDiet.l = rMeat(todayDiet.l)
    todayDiet.d = rMeat(todayDiet.d)
    tomorrowDiet.b = rMeat(tomorrowDiet.b)
    tomorrowDiet.l = rMeat(tomorrowDiet.l)
    tomorrowDiet.d = rMeat(tomorrowDiet.d)
  }
  if (selectedUserPreferences.dietTypes.includes('lactose')) {
    const rDairy = (s) =>
      s.replace(
        /Творог|Кефир|Омлет|Cottage cheese|Kefir/gi,
        '🌱 Миндальный йогурт (Без лактозы)',
      )
    todayDiet.b = rDairy(todayDiet.b)
    todayDiet.s = rDairy(todayDiet.s)
    tomorrowDiet.b = rDairy(tomorrowDiet.b)
    tomorrowDiet.s = rDairy(tomorrowDiet.s)
  }
  let waterBanner = ''
  if (selectedUserPreferences.waterStatus === 'low') {
    waterBanner = `<div style="background: rgba(255,165,0,0.08); border-left: 4px solid var(--accent-orange); padding: 12px; border-radius: 8px; margin-bottom: 20px; font-size: 13px; color: var(--accent-orange);">⚠️ <strong>Напоминание по воде:</strong> Выявлен дефицит воды. Выпивайте по 1 стакану чистой воды перед каждым приемом пищи!</div>`
  }
  panelDiet.innerHTML = `
    <div class="diet-container">
      <div style="grid-column: 1 / -1;">${waterBanner}</div>
      <div class="diet-block" style="border-color: var(--accent-green);">
        <h3 style="color: var(--accent-green); margin-top:0; margin-bottom:15px;">${t['dietToday']} (${t['dayWord']} ${simulatedDay})</h3>
        <ul class="diet-list">
          <li><strong style="color: #ffa502;">${t['d-brk']}</strong> ${todayDiet.b}</li>
          <li><strong style="color: #2ed573;">${t['d-lnc']}</strong> ${todayDiet.l}</li>
          <li><strong style="color: #1e90ff;">${t['d-snk']}</strong> ${todayDiet.s}</li>
          <li><strong style="color: #ff4757;">${t['d-dnr']}</strong> ${todayDiet.d}</li>
        </ul>
      </div>
    </div>
  `
}

function renderChatUI() {
  const panelChat = document.getElementById('panel-chat')
  if (!panelChat) return
  const currentEmail = localStorage.getItem('homefit_current_user')
  const users = JSON.parse(localStorage.getItem('homefit_users')) || []
  const user = users.find(
    (u) => u.email.toLowerCase() === (currentEmail || '').toLowerCase(),
  )

  if (!user || !user.isPremium) {
    panelChat.innerHTML = `<div style="padding: 40px; text-align: center; color: #ff4757; font-weight: 600;">🔒 Чат с личным наставником доступен только Premium-пользователям.</div>`
    return
  }

  panelChat.innerHTML = `
    <div class="chat-container">
      <div class="messenger-gateways">
        <a href="https://wa.me/994500000000?text=Привет!_Я_активировал_премиум_HomeFit" target="_blank" class="wa-btn">Открыть WhatsApp куратора</a>
        <a href="https://t.me/HomeFit_Mentor_Bot?start=user_${user.name.toLowerCase()}" target="_blank" class="tg-btn">Открыть Telegram наставника</a>
      </div>
      <div class="chat-history" id="chat-history-box">
        <div class="chat-bubble coach">Привет, ${user.name}! Я твой персональный наставник. Задавай любой вопрос сюда, я на связи! 🍏🏋️</div>
      </div>
      <div class="chat-input-row">
        <input type="text" id="chat-user-message" placeholder="Задать вопрос тренеру..." />
        <button id="chat-send-btn" style="background: var(--accent-green); color:#000; border:none; padding:10px 20px; border-radius:8px;">Отправить</button>
      </div>
    </div>
  `
  const sBtn = document.getElementById('chat-send-btn')
  const iMsg = document.getElementById('chat-user-message')
  const box = document.getElementById('chat-history-box')

  sBtn?.addEventListener('click', () => {
    const text = iMsg.value.trim()
    if (!text) return
    const uNode = document.createElement('div')
    uNode.className = 'chat-bubble user'
    uNode.textContent = text
    box.appendChild(uNode)
    iMsg.value = ''
    box.scrollTop = box.scrollHeight
    setTimeout(() => {
      const cNode = document.createElement('div')
      cNode.className = 'chat-bubble coach'
      cNode.textContent =
        'Отличный вопрос! Отдыхай между подходами не более 45 секунд. Свежую зелень можно добавлять к обеду без ограничений!'
      box.appendChild(cNode)
      box.scrollTop = box.scrollHeight
    }, 1500)
  })
}

// === 8. УПРАВЛЕНИЕ АВТОРИЗАЦИЕЙ И СЕССИЯМИ ===
function checkAuthStatus() {
  const currentEmail = localStorage.getItem('homefit_current_user')
  const loginBtn = document.getElementById('open-auth-btn')
  const profileWrap = document.getElementById('user-profile-wrap')
  const welcomeText = document.getElementById('user-welcome-text')

  if (currentEmail) {
    const users = JSON.parse(localStorage.getItem('homefit_users')) || []
    const user = users.find(
      (u) => u.email.toLowerCase() === currentEmail.toLowerCase(),
    )
    if (user) {
      if (loginBtn) loginBtn.style.display = 'none'
      if (profileWrap) profileWrap.style.display = 'flex'
      if (welcomeText) welcomeText.textContent = `👋 Привет, ${user.name}!`

      if (user.isPremium) {
        const pGate = document.getElementById('paywall-gate')
        const pContent = document.getElementById('protected-workouts-content')
        if (pGate) pGate.style.display = 'none'
        if (pContent) pContent.classList.add('active-premium')
      } else {
        const pGate = document.getElementById('paywall-gate')
        const pContent = document.getElementById('protected-workouts-content')
        if (pGate) pGate.style.display = 'block'
        if (pContent) pContent.classList.remove('active-premium')
      }
      renderWorkoutsUI()
      renderDietUI()
      renderChatUI()
      return
    }
  }
  if (loginBtn) loginBtn.style.display = 'block'
  if (profileWrap) profileWrap.style.display = 'none'
  const pGate = document.getElementById('paywall-gate')
  const pContent = document.getElementById('protected-workouts-content')
  if (pGate) pGate.style.display = 'block'
  if (pContent) pContent.classList.remove('active-premium')
  renderWorkoutsUI()
  renderDietUI()
  renderChatUI()
}

function checkLuhn(cardNo) {
  let nSum = 0
  let isSecond = false
  for (let i = cardNo.length - 1; i >= 0; i--) {
    let d = cardNo.charCodeAt(i) - 48
    if (isSecond == true) d = d * 2
    nSum += Math.floor(d / 10)
    nSum += d % 10
    isSecond = !isSecond
  }
  return nSum % 10 == 0
}

// === 9. ИНИЦИАЛИЗАЦИЯ И СЛУШАТЕЛИ КЛИКОВ (После полной декларации функций) ===
document.addEventListener('DOMContentLoaded', () => {
  const authModal = document.getElementById('auth-modal')
  const unlockBtn = document.getElementById('unlock-btn')
  const quizFlow = document.getElementById('quiz-flow')
  const calcActionBtn = document.getElementById('calc-action-btn')
  const pricingCards = document.querySelectorAll('.pricing-card')
  const cardNumberInput = document.getElementById('card-number')
  const cardExpiryInput = document.getElementById('card-expiry')
  const cardCvvInput = document.getElementById('card-cvv')
  const visualCardInner = document.getElementById('visual-card')
  const langSelect = document.getElementById('lang-select') // ОБЪЯВЛЕНИЕ ПЕРЕМЕННОЙ (Исправляет баг ts(1128))

  // Переключение языка
  if (langSelect) {
    langSelect.value = currentLang
    langSelect.addEventListener('change', (e) => {
      currentLang = e.target.value
      localStorage.setItem('homefit_lang', currentLang)
      applyTranslations()
      updatePaymentButtonText()
      renderWorkoutsUI()
      renderDietUI()
      renderChatUI()
      if (quizFlow && quizFlow.style.display === 'block')
        renderCurrentQuestion()
    })
  }

  // Перекрутка дней
  document.getElementById('test-day-btn')?.addEventListener('click', () => {
    simulatedDay = simulatedDay < 7 ? simulatedDay + 1 : 1
    localStorage.setItem('homefit_sim_day', simulatedDay)
    renderWorkoutsUI()
    renderDietUI()
    renderChatUI()
  })

  if (calcActionBtn)
    calcActionBtn.addEventListener('click', calculateAndPersonalize)

  unlockBtn?.addEventListener('click', () => {
    const sOffer = document.getElementById('paywall-step-offer')
    if (sOffer) sOffer.style.display = 'none'
    if (quizFlow) quizFlow.style.display = 'block'
    currentQuestionIndex = 0
    renderCurrentQuestion()
  })

  pricingCards.forEach((card) => {
    card.addEventListener('click', () => {
      pricingCards.forEach((c) => c.classList.remove('active'))
      card.classList.add('active')
      selectedPriceAZN = card.getAttribute('data-price') || '60'
      selectedPlanKey =
        selectedPriceAZN === '25'
          ? 'plan-1m'
          : selectedPriceAZN === '150'
            ? 'plan-12m'
            : 'plan-3m'
      updatePaymentButtonText()
    })
  })

  cardNumberInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    let matches = val.match(/\d{1,4}/g)
    let formatted = matches ? matches.join(' ') : ''
    e.target.value = formatted
    const vCardNum = document.getElementById('vis-card-num')
    if (vCardNum) vCardNum.textContent = formatted || '0000 0000 0000 0000'
  })

  cardExpiryInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '')
    if (val.length >= 2) val = val.substring(0, 2) + '/' + val.substring(2, 4)
    e.target.value = val
    const vCardExp = document.getElementById('vis-card-exp')
    if (vCardExp) vCardExp.textContent = val || 'MM/YY'
  })

  cardCvvInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '')
    e.target.value = val
    const vCardCvv = document.getElementById('vis-card-cvv')
    if (vCardCvv) vCardCvv.textContent = val || '***'
  })

  cardCvvInput?.addEventListener('focus', () =>
    visualCardInner?.classList.add('is-flipped'),
  )
  cardCvvInput?.addEventListener('blur', () =>
    visualCardInner?.classList.remove('is-flipped'),
  )

  document
    .getElementById('proceed-to-card-btn')
    ?.addEventListener('click', () => {
      const pSummary = document.getElementById('paywall-order-summary')
      const pPayment = document.getElementById('paywall-step-payment')
      if (pSummary) pSummary.style.display = 'none'
      if (pPayment) pPayment.style.display = 'block'
    })

  // РЕГИСТРАЦИЯ
  document
    .getElementById('auth-register-submit')
    ?.addEventListener('click', () => {
      const name = document.getElementById('reg-name').value.trim()
      const email = document.getElementById('reg-email').value.trim()
      const pass = document.getElementById('reg-pass').value.trim()
      const errorDiv = document.getElementById('auth-reg-error')

      if (!name || !email || !pass) {
        if (errorDiv) {
          errorDiv.textContent = 'Заполните все поля!'
          errorDiv.style.display = 'block'
        }
        return
      }
      const users = JSON.parse(localStorage.getItem('homefit_users')) || []
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        if (errorDiv) {
          errorDiv.textContent = 'Этот Email уже занят!'
          errorDiv.style.display = 'block'
        }
        return
      }

      if (email.toLowerCase() === 'eminaliyev928@gmail.com') {
        users.push({ name, email, pass, isPremium: true, isVerified: true })
        localStorage.setItem('homefit_users', JSON.stringify(users))
        localStorage.setItem('homefit_current_user', email)
        if (errorDiv) errorDiv.style.display = 'none'
        if (authModal) authModal.classList.remove('open')
        checkAuthStatus()
        alert('👑 Успешный вход! Вам выдан статус Администратора.')
        return
      }

      realVerificationCode = Math.floor(1000 + Math.random() * 9000).toString()
      tempUserRegisterData = {
        name,
        email,
        pass,
        isPremium: false,
        isVerified: false,
      }
      if (errorDiv) errorDiv.style.display = 'none'

      if (typeof emailjs !== 'undefined') {
        if (errorDiv) {
          errorDiv.textContent = '⌛ Отправка секретного кода...'
          errorDiv.style.display = 'block'
        }
        emailjs
          .send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
            user_name: name,
            user_email: email,
            verify_code: realVerificationCode,
            time: new Date().toLocaleString(),
          })
          .then(() => {
            document.getElementById('auth-register-form').style.display = 'none'
            document.getElementById('auth-verify-block').style.display = 'block'
          })
          .catch(() => {
            document.getElementById('auth-register-form').style.display = 'none'
            document.getElementById('auth-verify-block').style.display = 'block'
          })
      } else {
        console.log('Тестовый код активации: ', realVerificationCode)
        document.getElementById('auth-register-form').style.display = 'none'
        document.getElementById('auth-verify-block').style.display = 'block'
      }
    })

  document
    .getElementById('submit-email-code-btn')
    ?.addEventListener('click', () => {
      const codeInput = document
        .getElementById('email-verify-code-input')
        .value.trim()
      const codeErr = document.getElementById('auth-email-code-error')
      if (codeInput !== realVerificationCode) {
        if (codeErr) {
          codeErr.textContent = '❌ Неверный код активации!'
          codeErr.style.display = 'block'
        }
        return
      }
      if (codeErr) codeErr.style.display = 'none'
      const users = JSON.parse(localStorage.getItem('homefit_users')) || []
      tempUserRegisterData.isVerified = true
      users.push(tempUserRegisterData)
      localStorage.setItem('homefit_users', JSON.stringify(users))
      alert('🎉 Аккаунт подтвержден!')
      document.getElementById('auth-verify-block').style.display = 'none'
      document.getElementById('auth-login-form').style.display = 'block'
      document.getElementById('login-email').value = tempUserRegisterData.email
    })

  // ЛОГИН
  document
    .getElementById('auth-login-submit')
    ?.addEventListener('click', () => {
      const email = document.getElementById('login-email').value.trim()
      const pass = document.getElementById('login-pass').value.trim()
      const errorDiv = document.getElementById('auth-login-error')
      const users = JSON.parse(localStorage.getItem('homefit_users')) || []
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.pass === pass,
      )

      if (!user) {
        if (errorDiv) {
          errorDiv.textContent = 'Неверный логин или пароль!'
          errorDiv.style.display = 'block'
        }
        return
      }
      if (
        !user.isVerified &&
        email.toLowerCase() !== 'eminaliyev928@gmail.com'
      ) {
        if (errorDiv) {
          errorDiv.textContent = '⚠️ Ошибка: ваш Email не подтвержден!'
          errorDiv.style.display = 'block'
        }
        return
      }
      localStorage.setItem('homefit_current_user', email)
      if (errorDiv) errorDiv.style.display = 'none'
      if (authModal) authModal.classList.remove('open')
      checkAuthStatus()
    })

  // КАРТА
  document.getElementById('payment-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const num = cardNumberInput.value.replace(/\s+/g, '')
    const exp = cardExpiryInput.value
    const cvv = cardCvvInput.value
    const errDiv = document.getElementById('auth-pay-error')

    if (!checkLuhn(num) || num.length < 16) {
      if (errDiv) {
        errDiv.textContent = '❌ Неверный номер карты (ошибка Луна).'
        errDiv.style.display = 'block'
      }
      return
    }
    if (!/^\d{2}\/\d{2}$/.test(exp)) {
      if (errDiv) {
        errDiv.textContent = '❌ Неверный формат даты MM/YY.'
        errDiv.style.display = 'block'
      }
      return
    }
    if (cvv.length !== 3 || isNaN(cvv)) {
      if (errDiv) {
        errDiv.textContent = '❌ Ошибка CVV кода.'
        errDiv.style.display = 'block'
      }
      return
    }
    if (errDiv) errDiv.style.display = 'none'
    document.getElementById('paywall-step-payment').style.display = 'none'
    document.getElementById('paywall-step-sms').style.display = 'block'
  })

  document.getElementById('sms-confirm-btn')?.addEventListener('click', () => {
    const code = document.getElementById('sms-code-input').value.trim()
    const err = document.getElementById('auth-sms-error')
    if (code !== '1234') {
      if (err) {
        err.textContent = '❌ Неверный СМС-код.'
        err.style.display = 'block'
      }
      return
    }
    const currentEmail = localStorage.getItem('homefit_current_user')
    if (currentEmail) {
      const users = JSON.parse(localStorage.getItem('homefit_users')) || []
      const idx = users.findIndex(
        (u) => u.email.toLowerCase() === currentEmail.toLowerCase(),
      )
      if (idx !== -1) {
        users[idx].isPremium = true
        localStorage.setItem('homefit_users', JSON.stringify(users))
      }
    }
    document.getElementById('paywall-step-sms').style.display = 'none'
    checkAuthStatus()
  })

  // НАВИГАЦИЯ И МОДАЛКИ
  document
    .getElementById('open-auth-btn')
    ?.addEventListener('click', () => authModal?.classList.add('open'))
  document
    .getElementById('close-auth-btn')
    ?.addEventListener('click', () => authModal?.classList.remove('open'))

  document.getElementById('to-register-btn')?.addEventListener('click', (e) => {
    e.preventDefault()
    document.getElementById('auth-login-form').style.display = 'none'
    document.getElementById('auth-register-form').style.display = 'block'
  })
  document.getElementById('to-login-btn')?.addEventListener('click', (e) => {
    e.preventDefault()
    document.getElementById('auth-register-form').style.display = 'none'
    document.getElementById('auth-login-form').style.display = 'block'
  })

  document.querySelectorAll('.eco-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document
        .querySelectorAll('.eco-tab-btn')
        .forEach((b) => b.classList.remove('active'))
      document
        .querySelectorAll('.eco-panel')
        .forEach((p) => p.classList.remove('active'))
      btn.classList.add('active')
      document
        .getElementById(btn.getAttribute('data-target'))
        ?.classList.add('active')
    })
  })

  // Запуск системы при старте приложения
  checkAuthStatus()
  applyTranslations()
  updatePaymentButtonText()
})
