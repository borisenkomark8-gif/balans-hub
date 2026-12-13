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
    id: "nexaf-af-exercise",
    category: "medicine",
    date: "2026-12-02",
    featured: true,
    dateLabel: { ru: "2 декабря 2026", en: "2 December 2026" },
    title: {
      ru: "Год тренировок снизил время в фибрилляции предсердий и не добавил качества жизни сверх обычной помощи",
      en: "A year of exercise lowered atrial fibrillation burden, without an added quality-of-life gain",
    },
    happened: {
      ru: " В многоцентровом рандомизированном исследовании NEXAF 295 взрослых 18–80 лет с пароксизмальной или персистирующей фибрилляцией предсердий и низкой исходной активностью сравнили обычную помощь и ту же помощь плюс 12 месяцев тренировок (очные занятия и дистанционный формат). Пиковое потребление кислорода выросло сильнее в группе тренировок: разница 2,1 мл/кг/мин (95% ДИ 1,2–2,9). Среднее бремя фибрилляции за год составило 3,9% времени (медиана 0,22%) против 7,1% (медиана 0,52%); скорректированная разница средних — 3,4 процентного пункта (95% ДИ 0,6–6,2). Общий балл качества жизни AFEQT улучшился в обеих группах без значимой разницы между ними (1,2 балла; 95% ДИ −1,8 до 4,2).",
      en: " In the multicenter NEXAF trial, 295 adults aged 18–80 with paroxysmal or persistent atrial fibrillation and low recent activity were assigned to usual care or usual care plus 12 months of supervised and e-health exercise. Peak oxygen uptake rose more with exercise (difference 2.1 mL/kg/min, 95% CI 1.2 to 2.9). Mean time in atrial fibrillation over the year was 3.9% (median 0.22%) versus 7.1% (median 0.52%); the adjusted mean difference was 3.4 percentage points (95% CI 0.6 to 6.2). The overall AFEQT quality-of-life score improved in both groups, with no significant between-group difference (1.2 points, 95% CI −1.8 to 4.2).",
    },
    means: {
      ru: " Регулярные тренировки у малоподвижных людей с непостоянной фибрилляцией предсердий могут уменьшать долю времени в аритмии и повышать аэробную подготовленность. В этом исследовании они не дали отдельного выигрыша по опроснику качества жизни. Формат и интенсивность нагрузки при аритмии выбирают с лечащим кардиологом: результат испытания не заменяет индивидуальный допуск к занятиям.",
      en: " Regular training may reduce time in arrhythmia and raise aerobic fitness in previously inactive people with non-permanent atrial fibrillation. In this trial it did not add a separate gain on the quality-of-life questionnaire. Modality and intensity still belong with the treating cardiologist: a trial result is not an individual clearance to exercise.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43126528/",
    sourceKind: "pubmed",
  },
  {
    id: "stay-strong-lymphoma",
    category: "medicine",
    date: "2026-12-10",
    dateLabel: { ru: "10 декабря 2026", en: "10 December 2026" },
    title: {
      ru: "Силовые во время химиотерапии при лимфоме повысили силу, но не безжировую массу конечностей",
      en: "Resistance training during lymphoma chemotherapy improved strength, not appendicular lean mass",
    },
    happened: {
      ru: " В рандомизированном исследовании STAY STRONG пациентов с лимфомой на первой линии химиотерапии сравнивали с обычным наблюдением или с групповыми прогрессивными силовыми тренировками трижды в неделю в течение 16 недель. Рандомизированы 42 человека, итоговую оценку завершили 83%, посещаемость занятий — 77% (межквартильный размах 58–88%). Разница по аппендикулярной тощей массе (DEXA) была неопределённой: 0,31 кг (95% ДИ −0,90 до 1,52). В пользу тренировок отличались сила разгибателей колена — на 7,64 кг (95% ДИ 0,59–14,7) — и тест «встань-сядь» за 30 секунд — на 3,30 повторения (95% ДИ 0,54–6,06).",
      en: " In the STAY STRONG randomized trial, adults with lymphoma on first-line chemotherapy received usual care or supervised group progressive resistance training three times a week for 16 weeks. Forty-two patients were randomized, 83% completed the post-test, and session attendance was 77% (IQR 58–88%). The between-group difference in DEXA appendicular lean mass was uncertain: 0.31 kg (95% CI −0.90 to 1.52). Training was ahead for isometric knee-extension strength by 7.64 kg (95% CI 0.59 to 14.7) and for the 30-second sit-to-stand by 3.30 repetitions (95% CI 0.54 to 6.06).",
    },
    means: {
      ru: " На фоне химиотерапии контролируемые силовые занятия могут поддерживать силу ног и способность вставать со стула, даже если безжировая масса конечностей между группами не разошлась. Выборка небольшая, а доверительный интервал для силы широкий. Такие занятия имеют смысл только в программе, которую согласуют онкологи и специалисты по реабилитации.",
      en: " During chemotherapy, supervised resistance training may support leg strength and chair-stand ability even when appendicular lean mass does not clearly diverge. The sample was small and the confidence interval for strength was wide. This kind of training belongs in a program agreed with oncology and rehabilitation clinicians.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43165046/",
    sourceKind: "pubmed",
  },
  {
    id: "cgm-primary-care-t2d",
    category: "medicine",
    date: "2026-12-01",
    dateLabel: { ru: "1 декабря 2026", en: "1 December 2026" },
    title: {
      ru: "Непрерывный мониторинг глюкозы скромно снизил HbA1c при СД2 на инсулине в первичной помощи",
      en: "Continuous glucose monitoring modestly lowered HbA1c in insulin-treated type 2 diabetes in primary care",
    },
    happened: {
      ru: " Кластерное рандомизированное исследование в 50 клиниках первичной помощи (Миннесота и Висконсин) включило 360 взрослых 18–75 лет с сахарным диабетом 2-го типа на инсулине и исходным HbA1c 7,5–12% (в среднем 8,8%). Клиники вели пациентов либо с непрерывным мониторингом глюкозы (192 человека), либо с глюкометром (168) в обычной практике в течение 12 месяцев. HbA1c снизился на 0,80 п.п. при мониторинге и на 0,47 п.п. при глюкометре; скорректированная разница — −0,33 п.п. (95% ДИ −0,59 до −0,07). По шкале диабет-специфического дистресса группы значимо не разошлись. Авторы отмечают смену условий помощи, влияние пандемии и заметный переход участников между группами.",
      en: " A cluster randomized trial in 50 primary care clinics in Minnesota and Wisconsin enrolled 360 adults aged 18–75 with insulin-treated type 2 diabetes and baseline HbA1c 7.5–12% (mean 8.8%). Clinics managed patients with continuous glucose monitoring (n = 192) or fingerstick monitoring (n = 168) for 12 months in routine care. HbA1c fell by 0.80 percentage points with continuous monitoring and 0.47 with fingerstick monitoring; the adjusted difference was −0.33 percentage points (95% CI −0.59 to −0.07). Diabetes-distress scores did not meaningfully differ. The authors note a changing care environment, pandemic effects, and substantial crossover between groups.",
    },
    means: {
      ru: " В реальной первичной помощи непрерывный мониторинг может чуть сильнее снижать HbA1c, чем редкие проколы пальца, но это скромная разница и не облегчение эмоциональной нагрузки диабета. Решение о датчике остаётся частью плана лечения, а не заменой лекарств, питания и наблюдения.",
      en: " In routine primary care, continuous monitoring may lower HbA1c a little more than fingerstick checks, but the gap is modest and it did not relieve diabetes-related distress. A sensor remains one part of the care plan, alongside medicines, food, and follow-up.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43112592/",
    sourceKind: "pubmed",
  },
  {
    id: "caffeine-reaction-time",
    category: "nutrition",
    date: "2026-12-04",
    dateLabel: { ru: "4 декабря 2026", en: "4 December 2026" },
    title: {
      ru: "Острый кофеин у спортсменов связан с более короткой реакцией, но уверенность доказательства очень низкая",
      en: "Acute caffeine in athletes is linked to faster reactions, at very low certainty",
    },
    happened: {
      ru: " Многоуровневый метаанализ 24 исследований (параллельные и перекрёстные испытания у спортсменов) оценил разовый приём кофеина против плацебо или контроля без кофеина. Время реакции было короче на кофеине (SMD −0,62; 95% ДИ −0,94 до −0,30), но неоднородность высокая (I² 84,9%), а предиктивный интервал пересекает ноль (от −2,09 до 0,84). Точность ответов и итоговый балл задания не показали ясной разницы. Связи с дозой устойчиво не нашли. По GRADE уверенность для всех исходов очень низкая.",
      en: " A multilevel meta-analysis of 24 parallel and crossover trials in athletes compared a single caffeine dose with placebo or a caffeine-free control. Reaction time was shorter with caffeine (SMD −0.62, 95% CI −0.94 to −0.30), but heterogeneity was high (I² 84.9%) and the prediction interval crossed zero (−2.09 to 0.84). Accuracy and task score did not show a clear difference. A consistent dose pattern was not found. GRADE certainty was very low for every outcome.",
    },
    means: {
      ru: " Более быстрый ответ в тестовом задании не означает более точные решения в виде спорта. По этой сводке кофеин не выглядит надёжным «ускорителем мышления»: эффект по скорости неоднороден, а точность не подтверждена. Переносимость, сон и тревога важнее универсальной дозы, и обзор не задаёт схему приёма.",
      en: " A faster response on a test task is not the same as better decisions in sport. On this synthesis, caffeine is not a reliable cognitive accelerator: the speed effect is inconsistent, and accuracy was not shown. Tolerance, sleep, and anxiety matter more than a universal dose, and the review does not set an intake schedule.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43140073/",
    sourceKind: "meta",
  },
  {
    id: "vegan-omni-myops",
    category: "nutrition",
    date: "2026-12-02",
    dateLabel: { ru: "2 декабря 2026", en: "2 December 2026" },
    title: {
      ru: "За неделю веганский и смешанный рацион на уровне нормы белка одинаково поддерживали синтез мышечного белка",
      en: "Over one week, a vegan or omnivorous diet at the protein RDA supported similar muscle protein synthesis",
    },
    happened: {
      ru: " В рандомизированном исследовании 22 здоровых пожилых (12 мужчин и 10 женщин, средний возраст 67 лет) после привычного рациона 7 дней ели веганскую диету или смешанную диету с тем же количеством белка: 0,8 г на кг массы тела в сутки. Суточный белок снизился на 26% относительно привычного. Синтез миофибриллярного белка в покое значимо не изменился и не различался между диетами. Три односторонние силовые тренировки повысили синтез на 17% относительно привычного периода (смешанный рацион 1,74 ± 0,26 %/сут, веганский 1,88 ± 0,28 %/сут), и в работавшей мышце скорость была на 29% выше, чем в покое. Между диетами различия синтеза, толщины квадрицепса и экспрессии мРНК не было.",
      en: " In a randomized trial, 22 healthy older adults (12 men and 10 women, mean age 67) ate a vegan or an isonitrogenous omnivorous diet at 0.8 g protein/kg/day for 7 days after their habitual diet. Daily protein fell by 26% versus habitual intake. Rested myofibrillar protein synthesis did not change significantly and did not differ by diet. Three unilateral resistance bouts raised synthesis by 17% versus the habitual period (omnivorous 1.74 ± 0.26 %/day, vegan 1.88 ± 0.28 %/day), and exercised muscle ran 29% faster than rested muscle. Synthesis, quadriceps thickness, and mRNA expression did not differ between diets.",
    },
    means: {
      ru: " На коротком отрезке у здоровых пожилых источник белка — растительный рацион или смешанный — не разошёлся по суточному синтезу мышечного белка, если оба давали рекомендованную норму. Силовая нагрузка сдвинула синтез заметнее, чем выбор диеты. Это не доказательство, что 0,8 г/кг достаточно для набора массы, и не вывод о неделях и месяцах, о дефиците белка или о витамине B12.",
      en: " Over a short window in healthy older adults, a fully plant diet and a mixed diet did not diverge on daily muscle protein synthesis when both met the protein RDA. The resistance bouts moved synthesis more than the diet contrast. This does not show that 0.8 g/kg is enough for muscle gain, and it says nothing about months of eating, intakes below the RDA, or vitamin B12.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43098422/",
    sourceKind: "pubmed",
  },
  {
    id: "rt-postexercise-hypotension",
    category: "training",
    date: "2026-12-03",
    dateLabel: { ru: "3 декабря 2026", en: "3 December 2026" },
    title: {
      ru: "Одна динамическая силовая сессия снижает систолическое давление в ближайший час почти при любой интенсивности",
      en: "One dynamic resistance session lowers systolic pressure within the hour across intensities",
    },
    happened: {
      ru: " Байесовский сетевой метаанализ включил 23 рандомизированных испытания (40 тренировочных рукавов, суммарно 771 наблюдение) с измерением давления в течение 60 минут после одной силовой сессии у взрослых. Динамические форматы — высокая, средняя и низкая интенсивность, низкая интенсивность с ограничением кровотока и комбинированная нагрузка — снижали систолическое давление относительно контроля примерно на 6–8 мм рт. ст.; для средней интенсивности разница составила −7,95 мм рт. ст. (95% CrI −11,63 до −4,36), без значимых различий между этими форматами. Диастолическое давление снижали средняя интенсивность (−6,41 мм рт. ст.), низкая с ограничением кровотока (−4,41) и комбинированная работа (−4,28). Низкоинтенсивная изометрия не снижала ни систолическое, ни диастолическое давление. Для средней интенсивности уверенность умеренная; эффект относится к одной сессии, а не к курсу тренировок.",
      en: " A Bayesian network meta-analysis included 23 randomized trials (40 exercise arms; summed arm sample 771) that measured blood pressure within 60 minutes after a single resistance session in adults. Dynamic formats — high, moderate, and low intensity, low intensity with blood-flow restriction, and combined training — lowered systolic pressure versus control by about 6–8 mm Hg. For moderate intensity the difference was −7.95 mm Hg (95% CrI −11.63 to −4.36), with no significant differences among those formats. Diastolic pressure fell after moderate intensity (−6.41 mm Hg), low intensity with blood-flow restriction (−4.41), and combined work (−4.28). Low-intensity isometrics lowered neither systolic nor diastolic pressure. Certainty for moderate-intensity work was moderate; the effect is from one session, not a training cycle.",
    },
    means: {
      ru: " После обычной динамической силовой сессии систолическое давление часто ниже в ближайший час, и гоняться за особой интенсивностью ради этого острого эффекта не нужно. Это не лечение гипертензии и не замена курса тренировок или назначенной терапии: изометрия низкой интенсивности в сводке такого снижения не дала, а перенос на месяцы наблюдения не изучался.",
      en: " After an ordinary dynamic resistance session, systolic pressure is often lower for the next hour, and chasing a special intensity for that acute effect is unnecessary. This is not hypertension treatment and does not replace a training plan or prescribed therapy: low-intensity isometrics did not show the drop in this synthesis, and months of follow-up were not the question.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43131259/",
    sourceKind: "meta",
  },
  {
    id: "rt-failure-frail-intensity",
    category: "training",
    date: "2026-11-26",
    dateLabel: { ru: "26 ноября 2026", en: "26 November 2026" },
    title: {
      ru: "У frail пожилых силовые до отказа повысили силу при интенсивности от 20% до 80% повторного максимума",
      en: "In frail older adults, training to failure raised strength from 20% to 80% of 1RM",
    },
    happened: {
      ru: " В 12-недельном рандомизированном исследовании 295 frail пожилых, живущих дома (средний возраст 74 года, 69% женщины), дважды в неделю выполняли контролируемые силовые тренировки до волевого мышечного отказа. Интенсивность назначали на один из 13 уровней от 20% до 80% повторного максимума; отдельно рандомизировали добавку пищевого белка. В целом жим ногами вырос со 101 ± 27 до 126 ± 35 кг, разгибание ног — с 52 ± 17 до 69 ± 21 кг. SPPB прибавил 0,4 балла (с 9,7 до 10,1), «встань-сядь» пять раз ускорился на 1,0 с, а за 30 секунд прибавилось около 1 повторения. Скорость ходьбы на 4 м почти не изменилась. Оптимальной интенсивности не нашли, и белковая добавка не меняла связь интенсивности с ответом.",
      en: " In a 12-week randomized trial, 295 community-dwelling frail older adults (mean age 74, 69% women) did supervised resistance training to volitional failure twice a week. Intensity was set to one of 13 levels from 20% to 80% of 1RM, with a second randomization to a dietary protein intervention or not. Overall, leg press rose from 101 ± 27 to 126 ± 35 kg and leg extension from 52 ± 17 to 69 ± 21 kg. SPPB rose by 0.4 points (9.7 to 10.1), the five-times chair stand was 1.0 s faster, and the 30-second chair stand gained about 1 repetition. Four-metre gait speed barely changed. No optimal intensity was found, and the protein arm did not change the intensity–response pattern.",
    },
    means: {
      ru: " Когда подход доводят до реального усилия, у frail пожилых широкий диапазон отягощений дал сходный прирост силы; прибавка в бытовых тестах была небольшой, а походка не ускорилась. Это довод в пользу посильной контролируемой нагрузки, а не приглашение тренироваться до отказа в одиночку или через боль. Белковая добавка в этом испытании не перестроила ответ на интенсивность — вопрос нормы белка в рационе она не закрывает.",
      en: " When sets were taken to a real effort, a wide load range produced a similar strength gain in frail older adults; everyday test gains were small, and walking speed did not pick up. That supports feasible supervised loading, not training to failure alone or through pain. The protein arm did not reshape the intensity response — it does not settle how much protein the diet should contain.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43095819/",
    sourceKind: "pubmed",
  },
];
