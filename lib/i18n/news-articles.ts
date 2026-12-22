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
    id: "orforglipron-obesity-meta",
    category: "medicine",
    date: "2026-12-21",
    featured: true,
    dateLabel: { ru: "21 декабря 2026", en: "21 December 2026" },
    title: {
      ru: "Орфорглипрон чаще помогал достичь порогов снижения веса и целевого HbA1c, чем плацебо",
      en: "Orforglipron more often reached weight-loss thresholds and HbA1c targets than placebo",
    },
    happened: {
      ru: " Обновлённый систематический обзор с метаанализом включил 8 рандомизированных исследований и 6408 взрослых с ожирением, с сахарным диабетом 2-го типа или без него. По сравнению с плацебо орфорглипрон повышал долю людей со снижением веса не менее чем на 5% (ОР 2,79), 10% (ОР 4,41) и 15% (ОР 8,30), а также долю достигших HbA1c ≤6,5% (ОР 3,95) и ≤7% (ОР 2,44). Снижались аппетит, отношение альбумина к креатинину в моче и печёночные ферменты. Одновременно росли липаза и амилаза и чаще встречались желудочно-кишечные нежелательные явления. Частота смертей и серьёзных нежелательных явлений между группами значимо не различалась.",
      en: " An updated systematic review and meta-analysis included 8 randomized trials and 6,408 adults with obesity, with or without type 2 diabetes. Versus placebo, orforglipron increased the share of people losing at least 5% (RR 2.79), 10% (RR 4.41), and 15% (RR 8.30) of body weight, and the share reaching HbA1c ≤6.5% (RR 3.95) and ≤7% (RR 2.44). Appetite, urine albumin-to-creatinine ratio, and liver enzymes fell. Lipase and amylase rose, and gastrointestinal adverse events were more common. Deaths and serious adverse events did not differ significantly between groups.",
    },
    means: {
      ru: " В этих испытаниях препарат чаще давал клинически заметное снижение веса и улучшение гликемии, чем плацебо, ценой более частых желудочно-кишечных эффектов и роста панкреатических ферментов. Назначение, доза и контроль переносимости остаются задачей лечащего врача, а не самостоятельной схемой.",
      en: " In these trials the drug more often produced clinically noticeable weight loss and better glycemia than placebo, at the cost of more gastrointestinal effects and higher pancreatic enzymes. Prescribing, dose, and tolerability checks remain a decision for the treating clinician.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43221852/",
    sourceKind: "meta",
  },
  {
    id: "triple-polypill-switch",
    category: "medicine",
    date: "2026-12-20",
    dateLabel: { ru: "20 декабря 2026", en: "20 December 2026" },
    title: {
      ru: "Переход на тройную таблетку от давления снижал цифры тем сильнее, чем меньше лекарств было исходно",
      en: "Switching to a triple blood-pressure pill lowered readings more when fewer medicines were used at baseline",
    },
    happened: {
      ru: " Во вторичном анализе активной вводной фазы исследования ACT 2244 взрослых с гипертензией перевели с 0–3 антигипертензивных препаратов на одну таблетку с телмисартаном 20 мг, амлодипином 2,5 мг и индапамидом 1,25 мг. Исходное клиническое давление составляло 154/94, 146/87, 140/84 и 134/81 мм рт. ст. при 0, 1, 2 и 3 препаратах. Среднее изменение систолического и диастолического давления после перехода было −23/−13, −15/−8, −6/−3 и +0,4/+1,2 мм рт. ст. соответственно. Из-за непереносимости вводную фазу прервали 72 человека (3,2%). Для 10 самых частых исходных схем наблюдаемое снижение давления линейно совпадало с прогнозом модели, построенной на данных рандомизированных исследований.",
      en: " In a secondary analysis of the active run-in phase of the ACT trial, 2,244 adults with hypertension switched from 0–3 antihypertensive medicines to one pill containing telmisartan 20 mg, amlodipine 2.5 mg, and indapamide 1.25 mg. Baseline clinic pressure was 154/94, 146/87, 140/84, and 134/81 mm Hg on 0, 1, 2, and 3 medicines. Mean systolic/diastolic change after the switch was −23/−13, −15/−8, −6/−3, and +0.4/+1.2 mm Hg. Seventy-two people (3.2%) left the run-in because of intolerance. For the 10 most common baseline regimens, the observed pressure fall tracked a model built from randomized-trial data.",
    },
    means: {
      ru: " Комбинированная таблетка в этой фазе выглядела переносимой и давала предсказуемо большее снижение давления у тех, кто раньше лечился слабее. Это анализ вводного периода, а не самостоятельная схема замены терапии: смена препаратов остаётся решением врача с учётом давления, сопутствующих болезней и переносимости.",
      en: " In this phase the combination pill looked tolerable and produced a predictably larger pressure fall in people who had been treated less intensively. This is a run-in analysis, not a stand-alone switching plan: changing medicines remains a clinician decision that takes pressure, comorbidities, and tolerability into account.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43218230/",
    sourceKind: "pubmed",
  },
  {
    id: "mobilityapp-parkinson-gait",
    category: "medicine",
    date: "2026-12-22",
    dateLabel: { ru: "22 декабря 2026", en: "22 December 2026" },
    title: {
      ru: "Физиотерапия с акцентом на ходьбу не обошла обычную программу по скорости шага при паркинсонизме",
      en: "Gait-focused physiotherapy did not beat a standard program on walking speed in parkinsonism",
    },
    happened: {
      ru: " В двойном слепом рандомизированном исследовании MobilityAPP в пяти европейских центрах включили 160 человек со средним возрастом 67,4 года с болезнью Паркинсона, мультисистемной атрофией или прогрессирующим надъядерным параличом; 151 завершил протокол. После недели домашнего мониторинга участников на две недели направили на стационарную физиотерапию с акцентом на ходьбу или на стандартную программу, затем на пять недель домашних занятий. Первичная точка — изменение самостоятельно выбранной скорости ходьбы в тесте 2×10 м — между программами не различалась (95% ДИ −0,04…0,04; p = 0,949). При этом показатели мобильности в повседневной жизни чаще менялись в пользу программы с акцентом на ходьбу. В обеих группах отмечали благоприятные сдвиги баланса и общего впечатления об изменении. Авторы указывают на возможный потолочный эффект у участников с болезнью Паркинсона, которые исходно шли относительно быстро. Электронная публикация вышла 24 ноября 2026 года, журнальный номер — 22 декабря.",
      en: " In the double-blind MobilityAPP randomized trial at five European centers, 160 people with a mean age of 67.4 years and Parkinson disease, multiple system atrophy, or progressive supranuclear palsy were enrolled; 151 completed the protocol. After a week of home monitoring, participants received two weeks of inpatient gait-focused or standard physiotherapy, then five weeks of home training. The primary outcome, change in self-paced gait speed on a 2×10 m walk, did not differ between programs (95% CI −0.04 to 0.04; p = 0.949). Daily-life mobility measures more often favored the gait-focused program. Both groups showed favorable shifts in balance and global impression of change. The authors note a possible ceiling effect in participants with Parkinson disease who already walked relatively quickly. The paper appeared online on 24 November 2026 and in the 22 December issue.",
    },
    means: {
      ru: " Регулярная физиотерапия в этой работе выглядела безопасной и сопровождалась субъективным улучшением, но специальный акцент на ходьбе не дал преимущества по выбранной скорости шага. Формат занятий при паркинсонизме по-прежнему подбирают индивидуально, с учётом падений, стадии болезни и переносимости.",
      en: " Regular physiotherapy in this trial looked safe and came with perceived improvement, but a specific gait focus did not add an advantage for self-paced walking speed. Program format in parkinsonism is still chosen individually, taking falls, disease stage, and tolerance into account.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43077650/",
    sourceKind: "pubmed",
  },
  {
    id: "postpartum-diet-persistence",
    category: "nutrition",
    date: "2026-12-19",
    dateLabel: { ru: "19 декабря 2026", en: "19 December 2026" },
    title: {
      ru: "Послеродовая диетическая программа сохраняла меньший вес и жировую массу даже после завершения грудного вскармливания",
      en: "A postpartum dietary program kept lower weight and fat mass even after breastfeeding ended",
    },
    happened: {
      ru: " В факториальном рандомизированном исследовании 156 беременных с прегестационным индексом массы тела 25–35 кг/м² распределили к программе поддержки грудного вскармливания, 12-недельной диетической программе, обеим программам или обычной помощи. Программа поддержки вскармливания не изменила его длительность и другие исходы: к 6 месяцам 97% участниц ещё кормили грудью. Диетическая программа к медиане 15,8 месяца после родов снижала вес на 2,8 кг (95% ДИ 0,03–5,5), послеродовую прибавку веса на 2,8 кг (95% ДИ 0,3–5,3), долю жира на 2,7 процентного пункта (95% ДИ 0,9–4,5) и высокочувствительный С-реактивный белок на 46% (95% ДИ 17–65). В разведочном анализе более длительное и интенсивное вскармливание было связано с более благоприятной глюкозой натощак и составом тела независимо от снижения веса.",
      en: " In a factorial randomized trial, 156 pregnant women with a pre-pregnancy body-mass index of 25–35 kg/m² were assigned to breastfeeding promotion, a 12-week dietary program, both, or usual care. Breastfeeding promotion did not change breastfeeding duration or other outcomes: at 6 months, 97% of participants were still breastfeeding. By a median 15.8 months postpartum, the dietary program lowered weight by 2.8 kg (95% CI 0.03–5.5), postpartum weight retention by 2.8 kg (95% CI 0.3–5.3), body fat by 2.7 percentage points (95% CI 0.9–4.5), and high-sensitivity C-reactive protein by 46% (95% CI 17–65). In exploratory analyses, longer and more intensive breastfeeding was associated with more favorable fasting glucose and body composition independent of weight loss.",
    },
    means: {
      ru: " Короткая послеродовая работа с рационом в этой выборке оставляла след и после завершения кормления. Гипотезу о «перезагрузке» метаболизма самим вскармливанием проверить не удалось, потому что исходный уровень кормления и так был высоким. Послеродовое питание и нагрузку по-прежнему согласуют с восстановлением и рекомендациями наблюдающего врача.",
      en: " A short postpartum dietary program in this sample still left a mark after breastfeeding ended. The metabolic “reset” hypothesis for breastfeeding itself could not be tested, because breastfeeding rates were already high. Postpartum eating and activity are still matched to recovery and to advice from the clinician following the pregnancy.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43216637/",
    sourceKind: "pubmed",
  },
  {
    id: "tre-vs-energy-restriction",
    category: "nutrition",
    date: "2026-11-30",
    dateLabel: { ru: "30 ноября 2026", en: "30 November 2026" },
    title: {
      ru: "Интервальное питание без дефицита калорий слабее снижало вес, чем ограничение энергии",
      en: "Time-restricted eating without an energy deficit lowered weight less than calorie restriction",
    },
    happened: {
      ru: " В восьминедельном трёхгрупповом рандомизированном исследовании 85 малоподвижных женщин 19–65 лет с избыточной массой тела или ожирением и нелеченой дислипидемией распределили к питанию 16:8 без ограничения калорий, к дефициту около 500 ккал в сутки или к сочетанию обоих подходов. Исследование завершили 56 человек. Вес, окружность талии и жировая масса снизились во всех группах. По сравнению с ограничением энергии интервальное питание давало меньшее снижение веса (медианная разница +1,60 кг; 95% ДИ 0,50–3,90), жировой массы (+1,80 кг) и окружности талии (+2,00 см). Добавление интервального окна к дефициту калорий не улучшало результат относительно одного дефицита. Липиды и другие биохимические показатели значимо не изменились ни в одной группе после поправки на множественные сравнения.",
      en: " In an eight-week three-arm randomized trial, 85 sedentary women aged 19–65 with overweight or obesity and untreated dyslipidemia were assigned to 16:8 eating without calorie limits, an energy deficit of about 500 kcal/day, or both. Fifty-six completed the trial. Weight, waist circumference, and fat mass fell in all groups. Versus energy restriction, time-restricted eating produced smaller reductions in weight (median difference +1.60 kg; 95% CI 0.50–3.90), fat mass (+1.80 kg), and waist circumference (+2.00 cm). Adding the eating window to the calorie deficit did not improve results over the deficit alone. Lipids and other biochemical markers did not change significantly in any group after correction for multiple comparisons.",
    },
    means: {
      ru: " За восемь недель окно питания само по себе не заменяло дефицит энергии для снижения веса и не улучшало липиды в этой выборке. Отсев был заметным, срок короткий, участницы — только женщины, поэтому вывод нельзя переносить на любой режим интервального питания.",
      en: " Over eight weeks, an eating window alone did not replace an energy deficit for weight loss and did not improve lipids in this sample. Dropout was substantial, the trial was short, and participants were women only, so the finding does not apply to every time-restricted eating pattern.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43175009/",
    sourceKind: "pubmed",
  },
  {
    id: "high-load-1rm-practice",
    category: "training",
    date: "2026-12-18",
    dateLabel: { ru: "18 декабря 2026", en: "18 December 2026" },
    title: {
      ru: "Прирост одноповторного максимума требовал повторной работы с высоким весом, а не лёгких повторений",
      en: "One-repetition maximum gains required repeated high-load practice, not low-load repetitions",
    },
    happened: {
      ru: " 201 взрослый без опыта силовых тренировок (83 мужчины и 118 женщин, около 21 года) случайно распределили к высокому весу, низкому весу, только повторному тесту максимума или контролю. Группы нагрузки 6 недель трижды в неделю выполняли одностороннее сгибание локтя до отказа с весом 8–12 или 20–30 повторений. Через 6 недель одноповторный максимум в группе высокого веса был выше контроля на 0,63 кг, группы повторного теста — на 0,80 кг и группы низкого веса — на 1,12 кг. В группе низкого веса максимум снизился на 0,49 кг, а один дополнительный тест без тренировок не отличался от контроля (−0,16 кг). Изометрический момент и сила хвата между группами не различались. Изменение толщины мышцы не объясняло прирост максимума статистически значимо; изменение толщины дистального сухожилия короткой головки бицепса частично сопровождало прирост в группе высокого веса, и авторы отмечают чувствительность этой оценки к неучтённым факторам.",
      en: " 201 adults without resistance-training experience (83 men and 118 women, about 21 years old) were randomized to high load, low load, a mid-point one-repetition-maximum test only, or control. The load groups trained unilateral elbow flexion to failure three times weekly for 6 weeks with 8–12RM or 20–30RM. After 6 weeks, one-repetition maximum in the high-load group was 0.63 kg above control, 0.80 kg above the retest-only group, and 1.12 kg above the low-load group. One-repetition maximum fell by 0.49 kg with low-load training, and a single extra test without training did not differ from control (−0.16 kg). Isometric torque and grip strength did not differ between groups. Change in muscle thickness did not statistically mediate the one-repetition-maximum gain; change in distal biceps brachii short-head tendon thickness partly tracked the high-load gain, and the authors note that this estimate is sensitive to unmeasured confounding.",
    },
    means: {
      ru: " Для результата в конкретном тесте максимума важна повторная практика именно с высоким весом. Лёгкие подходы до отказа в этой работе не заменили такую практику. Выборка молодая и нетренированная, упражнение одно, срок короткий, а абсолютные различия в килограммах небольшие.",
      en: " For the specific one-repetition-maximum test, repeated practice with high loads mattered. Low-load sets to failure did not replace that practice here. The sample was young and untrained, the exercise was a single movement, the period was short, and the absolute kilogram differences were small.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43217809/",
    sourceKind: "pubmed",
  },
  {
    id: "spinning-hiit-sedentary",
    category: "training",
    date: "2026-12-21",
    dateLabel: { ru: "21 декабря 2026", en: "21 December 2026" },
    title: {
      ru: "Шесть недель интервального спиннинга сильнее подняли аэробную мощность, чем непрерывная умеренная езда",
      en: "Six weeks of spinning intervals raised aerobic power more than continuous moderate cycling",
    },
    happened: {
      ru: " В рандомизированном исследовании 30 малоподвижных студентов-мужчин 18–25 лет распределили к интервальной работе на спин-байке, непрерывной умеренной езде или контролю, по 10 человек в группе. Занятия шли трижды в неделю 6 недель. Интервальная группа чередовала 3 минуты на 80% резерва пульса и 3 минуты активного восстановления на 60%; непрерывная группа 30 минут ехала примерно на 70% резерва пульса. После интервальной программы выросли VO2max, максимальная мощность, максимальная вентиляция, лактатный порог и максимальный кислородный пульс; авторы оценивают прирост VO2max примерно в 10%. В группе непрерывной езды значимо выросла в основном максимальная вентиляция, а изменения VO2max и максимальной мощности внутри группы не достигли значимости. Спирометрия не изменилась. Максимальное давление вдоха выросло только после интервальной программы. Отказов и нежелательных явлений не зарегистрировали.",
      en: " In a randomized trial, 30 sedentary male college students aged 18–25 were assigned to spinning-based intervals, continuous moderate cycling, or control, 10 per group. Sessions ran three times weekly for 6 weeks. The interval group alternated 3 minutes at 80% of heart-rate reserve with 3 minutes of active recovery at 60%; the continuous group rode for 30 minutes at about 70% of heart-rate reserve. After the interval program, VO2max, maximal workload, maximal ventilation, lactate threshold, and maximal oxygen pulse rose; the authors estimate the VO2max gain at about 10%. In the continuous group, mainly maximal ventilation rose significantly, while within-group changes in VO2max and maximal workload were not significant. Spirometry did not change. Maximal inspiratory pressure rose only after the interval program. No withdrawals or adverse events were reported.",
    },
    means: {
      ru: " Короткий блок интервалов на велотренажёре в этой небольшой мужской выборке дал более заметный прирост аэробной мощности, чем умеренная непрерывная езда. Это не универсальный рецепт: интенсивность интервалов требует оценки переносимости, а результат относится к шести неделям у молодых малоподвижных мужчин.",
      en: " A short block of bike intervals in this small male sample produced a clearer rise in aerobic power than moderate continuous riding. This is not a universal prescription: interval intensity still depends on tolerance, and the result applies to six weeks in young sedentary men.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43222375/",
    sourceKind: "pubmed",
  },
];
