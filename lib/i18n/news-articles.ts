import type { Locale } from "./config";

export type NewsArticle = {
  id: string;
  category: "medicine" | "nutrition" | "training";
  date: string;
  dateLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  happened: Record<Locale, string>;
  means: Record<Locale, string>;
  sourceHref: string;
  sourceKind: "pubmed" | "cochrane" | "meta";
  featured?: boolean;
};

export const newsArticles: NewsArticle[] = [
  {
    id: "crhcp-7y",
    category: "medicine",
    date: "2026-12-15",
    featured: true,
    dateLabel: { ru: "15 декабря 2026", en: "15 December 2026" },
    title: {
      ru: "Сельская программа интенсивного контроля давления снижала сердечно-сосудистые события и на седьмом году",
      en: "A village program of intensive blood-pressure control still cut cardiovascular events at year 7",
    },
    happened: {
      ru: " В номере Circulation от 15 декабря 2026 года вышло 7-летнее наблюдение кластерного исследования CRHCP в сельском Китае; электронная версия появилась 28 августа 2026. В 326 деревнях 33 995 взрослых 40 лет и старше с повышенным давлением распределили к цели ниже 130/80 мм рт. ст. или к обычной помощи. Четыре года подготовленные немедицинские работники под наблюдением врача подбирали терапию, помогали с домашним измерением и приверженностью, а лекарства были льготными или бесплатными. Следующие три года льготы и стимулы убрали, но наблюдение у тех же работников сохранилось; в постпрограммный период вошли 31 334 человека. К концу 7 лет давление было 138,8/80,7 против 152,3/86,1 мм рт. ст. (разница −13,5/−5,4), цель ниже 130/80 достигли 33,9% против 10,5%. Комбинированные события — инфаркт, инсульт, госпитализация с сердечной недостаточностью или сердечно-сосудистая смерть — за 7 лет случались реже: 2,4% против 3,0% на человеко-год (ОР 0,76; 95% ДИ 0,72–0,81). За постпрограммные 3 года — 3,4% против 4,2% (ОР 0,79; 95% ДИ 0,73–0,85). Чаще были гипотония (ОР 1,58) и лёгкая гипокалиемия (ОР 1,38).",
      en: " The 15 December 2026 issue of Circulation reports 7-year follow-up of the cluster-randomized CRHCP trial in rural China; the electronic version appeared on 28 August 2026. In 326 villages, 33,995 adults aged 40 or older with elevated blood pressure were assigned to a target below 130/80 mm Hg or to usual care. For 4 years, trained nonphysician community providers, supervised by a physician, titrated treatment and supported home monitoring and adherence, with discounted or free medicines. Those discounts and incentives stopped for the next 3 years, while care with the same providers continued; 31,334 people entered the posttrial period. At 7 years, blood pressure was 138.8/80.7 versus 152.3/86.1 mm Hg (difference −13.5/−5.4), and 33.9% versus 10.5% were below 130/80. The composite of myocardial infarction, stroke, heart-failure hospitalization, or cardiovascular death was lower over 7 years: 2.4% versus 3.0% per person-year (HR 0.76; 95% CI 0.72–0.81). Over the 3 posttrial years the rates were 3.4% versus 4.2% (HR 0.79; 95% CI 0.73–0.85). Hypotension (RR 1.58) and mild hypokalemia (RR 1.38) were more common.",
    },
    means: {
      ru: " Организованное наблюдение и более низкая цель давления могут сохранять эффект и после отмены бесплатных лекарств и стимулов. Самостоятельно ужесточать терапию из-за этой программы не стоит: в ней же росли гипотония и лёгкое снижение калия, а перенос модели на другую систему помощи нужно оценивать отдельно.",
      en: " Organized follow-up and a lower blood-pressure target can keep working after free medicines and incentives are withdrawn. This is not a reason to intensify treatment on your own: the same program increased hypotension and mild hypokalemia, and whether the model fits another health system is a separate question.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42666029/",
    sourceKind: "pubmed",
  },
  {
    id: "pregnancy-tight-bp",
    category: "medicine",
    date: "2026-12-14",
    dateLabel: { ru: "14 декабря 2026", en: "14 December 2026" },
    title: {
      ru: "Более низкая цель давления при нетяжёлой хронической гипертензии беременных уменьшила составную точку исходов",
      en: "A lower blood-pressure target in nonsevere chronic hypertension of pregnancy reduced a composite of outcomes",
    },
    happened: {
      ru: " В открытом исследовании в 11 больницах Китая женщин с нетяжёлой хронической гипертензией и одноплодной беременностью сроком до 19 недель и 6 дней распределили к цели ниже 140/90 мм рт. ст. или к менее жёсткому диапазону 140–155/90–105 мм рт. ст. Из 453 рандомизированных в анализ вошли 418 (212 и 206). Составная точка неблагоприятных исходов матери и новорождённого была реже при более низкой цели: 20% против 29% (скорректированное ОШ 0,60; 95% ДИ 0,38–0,97). Реже встречались тяжёлая гипертензия (скорректированное ОШ 0,39) и преэклампсия с тяжёлыми признаками (скорректированное ОШ 0,48). Авторы пишут, что рост плода не ухудшился. Аспирин, который получали около 60% участниц, не был независимо связан с исходами.",
      en: " In an open-label trial at 11 hospitals in China, women with nonsevere chronic hypertension and a singleton pregnancy at or before 19 weeks and 6 days were assigned to a target below 140/90 mm Hg or to a less-tight range of 140–155/90–105 mm Hg. Of 453 women randomized, 418 were analyzed (212 and 206). The composite of adverse maternal and neonatal outcomes was less common with the lower target: 20% versus 29% (adjusted OR 0.60; 95% CI 0.38–0.97). Severe hypertension (adjusted OR 0.39) and preeclampsia with severe features (adjusted OR 0.48) were also less common. The authors report no impairment of fetal growth. Aspirin, used by about 60% of the cohort, was not independently associated with the outcomes.",
    },
    means: {
      ru: " Цель давления при хронической гипертензии беременных задаёт акушер, а не самостоятельная коррекция лекарств. Работа поддерживает более низкий порог в этой группе, но она открытая и проведена в одной стране.",
      en: " In pregnancy with chronic hypertension, the blood-pressure target is set by the obstetric team, not by adjusting medicines independently. The trial supports a lower threshold in this group, and it was open-label and conducted in one country.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43186376/",
    sourceKind: "pubmed",
  },
  {
    id: "exercise-chemo-rdi",
    category: "medicine",
    date: "2026-12-13",
    dateLabel: { ru: "13 декабря 2026", en: "13 December 2026" },
    title: {
      ru: "Тренировки на фоне химиотерапии не ухудшали доставку запланированной дозы",
      en: "Exercise during chemotherapy did not worsen delivery of the planned dose",
    },
    happened: {
      ru: " Систематический обзор с метаанализом включил 47 рандомизированных исследований (4616 участников; 44 вошли в расчёты) и сравнил тренировки во время химиотерапии с обычной помощью или отложенной нагрузкой. Поиск обновляли до ноября 2026 года. Средняя относительная интенсивность дозы была немного выше при тренировках: разница 2,1 процентного пункта (14 исследований; 95% ДИ 0,5–3,6). Раннее прекращение лечения встречалось реже (12 исследований; ОР 0,70; 95% ДИ 0,54–0,91), но эта оценка зависела от одного исследования с восстановленными числами. Доля достигших порога интенсивности дозы, снижения дозы и отсрочки значимо не различались. Ни одно исследование не имело низкого риска смещения, в основном потому что онкологи знали о распределении; уверенность в доказательствах низкая или очень низкая.",
      en: " A systematic review and meta-analysis included 47 randomized trials (4,616 participants; 44 in the analyses) comparing exercise during chemotherapy with usual care or delayed exercise. Searches were updated through November 2026. Mean relative dose intensity was slightly higher with exercise: a difference of 2.1 percentage points (14 trials; 95% CI 0.5–3.6). Early discontinuation was less common (12 trials; RR 0.70; 95% CI 0.54–0.91), but that estimate depended on one trial with back-calculated counts. The share reaching the dose-intensity threshold, dose reductions, and delays did not differ significantly. No trial was at low risk of bias, mainly because oncologists knew the assignment; certainty was low or very low.",
    },
    means: {
      ru: " В этих работах нагрузка во время химиотерапии не выглядела помехой для проведения лечения, но и заметного выигрыша в дозе она не доказала. Формат тренировок при онкологическом лечении выбирают вместе с командой, которая ведёт химиотерапию.",
      en: " In these trials, exercise during chemotherapy did not look like a barrier to delivering treatment, and it also did not show a clear gain in dose delivered. How to train during cancer treatment is a decision to make with the team running the chemotherapy.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43181654/",
    sourceKind: "meta",
  },
  {
    id: "postexercise-fluid",
    category: "nutrition",
    date: "2026-12-12",
    dateLabel: { ru: "12 декабря 2026", en: "12 December 2026" },
    title: {
      ru: "После заметной потери пота с задержкой жидкости сильнее всего был связан натрий в напитке",
      en: "After substantial sweat loss, drink sodium tracked most closely with fluid retention",
    },
    happened: {
      ru: " Быстрый обзор с метаанализом и метарегрессией включил 32 рандомизированных исследования (358 участников: 305 мужчин и 53 женщины) с обезвоживанием от нагрузки не меньше 1,8% массы тела и заданным объёмом питья в ближайшие 60–90 минут. Поиск вели до января 2026 года. Вода удерживалась примерно на 68% через 60 минут, на 56% через 120 и на 48% через 180. В модели с поправками натрий был наиболее устойчиво связан с задержкой жидкости: около 2,5% удержанного объёма на каждые 10 ммоль/л. Углеводы давали меньшую добавку, около 0,78% на каждый 1% массы/объёма, а белок тоже был положительным предиктором. Напитки с натрием выше 32 ммоль/л удерживали на 17,5–31,4% больше жидкости, чем вода; диапазон 15–32 ммоль/л — на 8,6–13,1%.",
      en: " A rapid review with meta-analysis and meta-regression included 32 randomized trials (358 participants: 305 men and 53 women) of exercise dehydration of at least 1.8% of body mass and a fixed drink volume within 60–90 minutes. Searches ran through January 2026. Water retention was about 68% at 60 minutes, 56% at 120, and 48% at 180. In adjusted models, sodium was the component most consistently associated with retention: about 2.5% of ingested volume per 10 mmol/L. Carbohydrate added less, about 0.78% per 1% weight/volume, and protein was also a positive predictor. Drinks above 32 mmol/L sodium retained 17.5–31.4% more fluid than water; the 15–32 mmol/L range retained 8.6–13.1% more.",
    },
    means: {
      ru: " После тренировки с явной потерей пота в этих работах лучше удерживалась жидкость с натрием, а не просто большой объём воды. Это не правило на каждый обычный день. Один из старших авторов сообщал гранты и консультации производителей напитков, поэтому вывод относится к концентрации натрия в испытаниях, а не к марке.",
      en: " After a session with clear sweat loss, drinks that contained sodium retained more fluid in these trials than a large volume of water alone. That is not a rule for an ordinary day. A senior author disclosed grants and consulting from beverage companies, so the finding is about sodium concentration in the trials, not about a brand.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43179389/",
    sourceKind: "meta",
  },
  {
    id: "oat-bran-daytime-sbp",
    category: "nutrition",
    date: "2026-12-10",
    dateLabel: { ru: "10 декабря 2026", en: "10 December 2026" },
    title: {
      ru: "Отруби овса поверх обучения DASH: через 12 недель дневное систолическое давление было ниже",
      en: "Oat bran added to DASH education: daytime systolic pressure was lower at 12 weeks",
    },
    happened: {
      ru: " В рандомизированном исследовании 70 взрослых с гипертензией все получили обучение по диете DASH, а группа вмешательства дополнительно получала отруби овса. До 12 недель дошли 27 и 26 человек. Среди завершивших дневное систолическое давление в группе отрубей было ниже: среднее 127,1±11,4 против 135,8±7,4 мм рт. ст. (p = 0,002), максимальное 147,3±17,4 против 162,4±23,9 (p = 0,013), минимальное 102,9±18,0 против 110,8±7,6 (p = 0,049). Такого же эффекта для ночных показателей авторы не показали. Ренин повышался реже в группе отрубей, чем в контроле (p = 0,028).",
      en: " In a randomized trial of 70 adults with hypertension, everyone received DASH diet education, and the intervention group also received oat bran. Completers at 12 weeks were 27 and 26. Among completers, daytime systolic pressure was lower with oat bran: average 127.1±11.4 versus 135.8±7.4 mm Hg (p = 0.002), maximum 147.3±17.4 versus 162.4±23.9 (p = 0.013), and minimum 102.9±18.0 versus 110.8±7.6 (p = 0.049). The authors did not show the same effect for nighttime readings. Renin rose less often with oat bran than with control (p = 0.028).",
    },
    means: {
      ru: " Дополнительная клетчатка в виде овсяных отрубей может дополнять уже начатые изменения рациона, но выборка небольшая, отсев заметный, а доза в открытой аннотации не указана. Отруби не заменяют назначенную терапию давления.",
      en: " Extra fiber as oat bran may sit alongside diet changes that are already underway, but the sample is small, dropout was substantial, and the open abstract does not state the dose. Oat bran does not replace prescribed blood-pressure treatment.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43178705/",
    sourceKind: "pubmed",
  },
  {
    id: "steps-hiit-vo2",
    category: "training",
    date: "2026-12-10",
    dateLabel: { ru: "10 декабря 2026", en: "10 December 2026" },
    title: {
      ru: "При одном и том же коротком HIIT VO2max вырос больше, если дневные шаги не урезали",
      en: "With the same short HIIT block, VO2max rose more when daily steps were not cut",
    },
    happened: {
      ru: " Двадцать четыре тренированных мужчины-любителя (VO2max 57,2±4,8 мл/кг/мин, исходно около 11 000±3500 шагов в день) выполнили 5 интервальных тренировок за 9 дней. Их распределили к низкой фоновой активности, около 5000 шагов в день, или к высокой, около 15 000; интенсивность и посещаемость HIIT были сопоставимы. VO2max вырос на 4,4% при высоких шагах и на 0,3% при низких (взаимодействие группа × время, p = 0,011). Первый вентиляционный порог вырос примерно на 12% против 1% (p = 0,002). Постпрандиальные глюкоза и триглицериды между группами значимо не разошлись.",
      en: " Twenty-four recreationally trained men (VO2max 57.2±4.8 mL/kg/min, about 11,000±3,500 steps a day at baseline) completed 5 interval sessions over 9 days. They were assigned to low background activity, about 5,000 steps a day, or high, about 15,000; HIIT intensity and attendance were comparable. VO2max rose 4.4% with high steps and 0.3% with low steps (group × time interaction, p = 0.011). The first ventilatory threshold rose by about 12% versus 1% (p = 0.002). Postprandial glucose and triglycerides did not differ significantly between groups.",
    },
    means: {
      ru: " Короткий блок интервалов в этой работе не заменял обычные шаги: резкое снижение дневной активности совпало с почти нулевым приростом VO2max. Выборка небольшая, только мужчины и всего девять дней, поэтому это аргумент не обнулять ходьбу ради тренировок, а не норма шагов для всех.",
      en: " In this trial a short interval block did not replace ordinary steps: cutting daily activity coincided with almost no rise in VO2max. The sample is small, men only, and only nine days, so the practical point is not to erase walking in favor of workouts, not a step target for everyone.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43165520/",
    sourceKind: "pubmed",
  },
  {
    id: "rep-targets-twins",
    category: "training",
    date: "2026-12-14",
    dateLabel: { ru: "14 декабря 2026", en: "14 December 2026" },
    title: {
      ru: "Цели в 10 и 20 повторений за 13 недель не разделились у однояйцевых близнецов",
      en: "Targets of 10 and 20 repetitions did not separate over 13 weeks in identical twins",
    },
    happened: {
      ru: " Семь пар однояйцевых близнецов (14 человек) 13 недель тренировались на профиците энергии. Внутри пары одного близнеца случайно назначали на программу с целью 10 повторений в подходе, другого — на 20. Обе схемы в среднем улучшали часть показателей. Точечные оценки безжировой массы разошлись: +1,76±2,57 кг при 10 повторениях и −0,21±1,40 кг при 20; мышечная масса +1,94±2,33 кг против 0,00±1,39 кг. Все межгрупповые байесовские интервалы пересекали ноль, а байесовские факторы указывали максимум на слабые доказательства различия. Стандартизованные различия были небольшими: около 0,30 для безжировой массы и 0,27 для мышечной. Контрасты силы приседа 3,44 кг и жима лёжа 1,50 кг тоже включали ноль в 95% интервале. Регистрация исследования ретроспективная.",
      en: " Seven identical-twin pairs (14 people) trained for 13 weeks in an energy surplus. Within each pair, one twin was randomized to a program targeting 10 repetitions per set and the other to 20. Both programs improved some outcomes on average. Point estimates for fat-free mass diverged: +1.76±2.57 kg with 10 repetitions and −0.21±1.40 kg with 20; muscle mass was +1.94±2.33 kg versus 0.00±1.39 kg. Every between-group Bayesian interval crossed zero, and Bayes factors indicated at most weak evidence of a difference. Standardized differences were small, about 0.30 for fat-free mass and 0.27 for muscle mass. Strength contrasts of 3.44 kg for the squat and 1.50 kg for the bench press also included zero in the 95% interval. Trial registration was retrospective.",
    },
    means: {
      ru: " По этому небольшому исследованию нельзя выбрать «правильную» цель повторений: 10 и 20 за 13 недель не показали устойчивого преимущества. Практичнее держать диапазон, в котором получается прогрессировать нагрузку, чем менять программу из-за числа повторений само по себе.",
      en: " This small study cannot crown a correct repetition target: 10 and 20 repetitions over 13 weeks did not show a stable advantage. A range in which the load can keep progressing is more useful than changing a program for the repetition count alone.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43188244/",
    sourceKind: "pubmed",
  },
];
