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
    id: "remap-cap-oseltamivir-icu",
    category: "medicine",
    date: "2026-12-16",
    featured: true,
    dateLabel: { ru: "16 декабря 2026", en: "16 December 2026" },
    title: {
      ru: "В REMAP-CAP осельтамивир не улучшил выживание при тяжёлом гриппе в реанимации",
      en: "In REMAP-CAP, oseltamivir did not improve survival in critically ill influenza",
    },
    happened: {
      ru: " В открытом адаптивном исследовании REMAP-CAP 442 человека от 12 лет с подтверждённым гриппом и органной поддержкой в реанимации распределили к осельтамивиру на 5 дней (n = 162), на 10 дней (n = 156) или без противовирусного лечения (n = 124). Набор шёл с 1 марта 2020 года по 13 марта 2026 года в 139 центрах 18 стран. На плановом анализе обе схемы осельтамивира достигли заранее заданного порога неэффективности, и набор в эти группы остановили. К 90-му дню умерли 17 из 124 человек без противовирусной терапии (14%), 32 из 162 при 5-дневном курсе (20%) и 30 из 155 при 10-дневном (19%). Скорректированное отношение шансов смерти составило 2,13 (95% вероятностный интервал 1,03–4,52) для 5 дней и 2,17 (1,05–4,64) для 10 дней. Заметных различий в связанных с лечением нежелательных явлениях не отметили. Электронная публикация в The Lancet вышла 16 декабря 2026 года.",
      en: " In the open-label adaptive REMAP-CAP trial, 442 people aged 12 years and older with confirmed influenza and organ support in intensive care were assigned to oseltamivir for 5 days (n = 162), 10 days (n = 156), or no antiviral treatment (n = 124). Enrollment ran from 1 March 2020 to 13 March 2026 at 139 sites in 18 countries. At a scheduled analysis, both oseltamivir durations met a predefined inferiority threshold, and recruitment to those groups stopped. By day 90, 17 of 124 people without antiviral treatment had died (14%), versus 32 of 162 on the 5-day course (20%) and 30 of 155 on the 10-day course (19%). The adjusted odds ratio for death was 2.13 (95% credible interval 1.03–4.52) for 5 days and 2.17 (1.05–4.64) for 10 days. No notable differences in attributable adverse events were reported. The Lancet paper appeared online on 16 December 2026.",
    },
    means: {
      ru: " Для тяжёлого гриппа с органной поддержкой эти данные не подтверждают пользу осельтамивира и оставляют сигнал возможного вреда. Это открытое сравнение в реанимации, а не оценка амбулаторного гриппа и не повод самостоятельно менять назначения. Решение о противовирусной терапии остаётся за лечащей командой с учётом тяжести болезни и действующих рекомендаций.",
      en: " For influenza severe enough to need organ support, these data do not support a survival benefit from oseltamivir and leave a possible harm signal. This was an open-label intensive-care comparison, not an assessment of outpatient influenza and not a reason to change prescribed treatment independently. Antiviral decisions remain with the treating team, taking illness severity and current guidance into account.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43198583/",
    sourceKind: "pubmed",
  },
  {
    id: "itbs-postoperative-delirium",
    category: "medicine",
    date: "2026-12-26",
    dateLabel: { ru: "26 декабря 2026", en: "26 December 2026" },
    title: {
      ru: "Магнитная стимуляция iTBS реже сопровождалась послеоперационным делирием у пожилых",
      en: "iTBS brain stimulation came with less postoperative delirium in older surgical patients",
    },
    happened: {
      ru: " В одноцентровом рандомизированном исследовании с имитацией стимуляции 152 пожилых пациента после большой внесердечной операции получили активную или ложную интермиттирующую тета-стимуляцию (iTBS) дорсолатеральной префронтальной коры до введения в наркоз и через 30 минут после экстубации. Пациенты и оценщики исходов не знали распределения. За три послеоперационных дня делирий возник у 6,6% в группе активной стимуляции и у 23,7% при имитации (относительный риск 0,3; p = 0,007). Также лучше были оценки боли и качества сна. В медиационном анализе защитный эффект в основном шёл через улучшение сна, а снижение боли было дополнительным путём. Длительность делирия и срок госпитализации между группами значимо не различались.",
      en: " In a single-center randomized sham-controlled trial, 152 older adults undergoing major non-cardiac surgery received active or sham intermittent theta-burst stimulation (iTBS) over the dorsolateral prefrontal cortex before anesthesia and 30 minutes after extubation. Patients and outcome assessors were blinded. Within three postoperative days, delirium occurred in 6.6% of the active-stimulation group and 23.7% of the sham group (relative risk 0.3; p = 0.007). Pain scores and sleep quality were also better. In mediation analysis, the protective association ran mainly through better sleep, with pain reduction as a secondary pathway. Delirium duration and hospital stay did not differ significantly.",
    },
    means: {
      ru: " В этой небольшой одноцентровой выборке короткая магнитная стимуляция сопровождалась меньшей частотой делирия, но длительность эпизодов и срок пребывания в больнице не изменились. Это исследовательский метод периоперационной помощи, а не готовая замена контролю боли, сна и стандартной профилактике делирия.",
      en: " In this small single-center sample, brief magnetic stimulation came with a lower delirium rate, but episode duration and hospital stay did not change. This is an investigational perioperative method, not a ready replacement for pain control, sleep support, and standard delirium prevention.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43242793/",
    sourceKind: "pubmed",
  },
  {
    id: "migraine-icbt-disability",
    category: "medicine",
    date: "2026-11-05",
    dateLabel: { ru: "5 ноября 2026", en: "5 November 2026" },
    title: {
      ru: "Интернет-КПТ при частой мигрени снизила ограничение активности, но не число приступов",
      en: "Internet CBT for frequent migraine reduced activity limitation, but not attack frequency",
    },
    happened: {
      ru: " В рандомизированном исследовании в шведской первичной помощи 154 человека с частой эпизодической или хронической мигренью (средний возраст 45,8 года, 88% женщин, в среднем 10 дней мигрени в месяц) получили обычное лечение либо обычное лечение плюс программу принятия и КПТ через интернет с поддержкой терапевта. Через 12 месяцев ограничение из-за головной боли по HIT-6 снизилось сильнее при добавлении программы (β = −3,406; 95% ДИ −5,970…−0,841). Психическое благополучие по MHC-SF было выше сразу после программы и через 12 месяцев. Через 6 месяцев эти различия не были значимыми. Число дней мигрени в месяц и интенсивность боли между группами не различались ни в одной точке наблюдения. Электронная публикация вышла 5 ноября 2026 года, журнальный номер — декабрь. Открытая страница Examine с этой темой появилась 27–28 декабря.",
      en: " In a randomized trial in Swedish primary care, 154 people with frequent episodic or chronic migraine (mean age 45.8 years, 88% women, about 10 migraine days a month) received usual care or usual care plus a therapist-supported internet acceptance-based CBT program. At 12 months, headache-related disability on HIT-6 fell more when the program was added (β = −3.406; 95% CI −5.970 to −0.841). Mental well-being on MHC-SF was higher just after the program and at 12 months. At 6 months those differences were not significant. Monthly migraine days and pain intensity did not differ at any follow-up. The paper appeared online on 5 November 2026 and in the December issue. An open Examine page on the topic appeared on 27–28 December.",
    },
    means: {
      ru: " Психологическая программа в этой выборке чаще уменьшала повседневное бремя мигрени и поддерживала самочувствие, не снижая частоту и силу приступов. Это дополнение к обычному лечению, а не замена назначенной терапии. Эффект через полгода ещё не был устойчивым.",
      en: " In this sample, the psychological program more often reduced the daily burden of migraine and supported well-being without lowering attack frequency or pain intensity. It complements usual care rather than replacing prescribed treatment. The effect was not yet stable at six months.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43036772/",
    sourceKind: "pubmed",
  },
  {
    id: "masld-diet-steatosis",
    category: "nutrition",
    date: "2026-12-26",
    dateLabel: { ru: "26 декабря 2026", en: "26 December 2026" },
    title: {
      ru: "Диетические вмешательства при MASLD чаще уменьшали стеатоз, но не фиброз печени",
      en: "Dietary interventions in MASLD more often reduced liver fat, but not fibrosis",
    },
    happened: {
      ru: " Систематический обзор с метаанализом включил 32 рандомизированных исследования и 2008 взрослых с метаболически ассоциированной стеатотической болезнью печени. Количественный синтез по визуализации печени удалось провести для 10 исследований (11 групп вмешательства, 795 человек): DASH, средиземноморский рацион, интервальное голодание или низкоуглеводный высокожировой подход. В совокупности диетические вмешательства уменьшали стеатоз, но не фиброз. Польза для стеатоза частично зависела от возраста, снижения массы тела и изменения калорийности. При раздельном анализе средиземноморский рацион и интервальное голодание тоже уменьшали стеатоз, но результат зависел от метода оценки печени. Клинически значимое улучшение фиброза отметили только в 3 из 21 группы с такими данными: одна программа DASH и две средиземноморские.",
      en: " A systematic review and meta-analysis included 32 randomized trials and 2,008 adults with metabolic dysfunction-associated steatotic liver disease. Imaging-based pooling was possible for 10 trials (11 intervention groups, 795 people) of DASH, Mediterranean, intermittent-fasting, or low-carbohydrate high-fat approaches. Overall, dietary interventions improved steatosis but not fibrosis. The steatosis benefit was partly influenced by age, weight loss, and change in energy intake. Analyzed separately, Mediterranean and intermittent-fasting diets also improved steatosis, although findings varied by liver-assessment method. Clinically significant fibrosis improvement appeared in only 3 of 21 intervention groups with fibrosis data: one DASH and two Mediterranean programs.",
    },
    means: {
      ru: " Изменение рациона может уменьшать жир в печени, особенно вместе со снижением веса и калорийности, но рассчитывать на обратное развитие фиброза по этим данным рано. Выбор схемы питания при MASLD остаётся индивидуальным и согласуется с наблюдением врача, а не с одной «печёночной диетой».",
      en: " Changing the diet may reduce liver fat, especially alongside weight and energy-intake changes, but these data do not yet support expecting fibrosis reversal. The eating pattern in MASLD remains individual and is aligned with clinical follow-up rather than one universal liver diet.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43243077/",
    sourceKind: "meta",
  },
  {
    id: "sterol-fiber-soymilk-ldl",
    category: "nutrition",
    date: "2026-10-25",
    dateLabel: { ru: "25 октября 2026", en: "25 October 2026" },
    title: {
      ru: "Соевое молоко со стеролами и клетчаткой чуть сильнее снизило ЛПНП, чем обычное",
      en: "Soymilk with sterols and fiber lowered LDL slightly more than plain soymilk",
    },
    happened: {
      ru: " В рандомизированном исследовании 242 взрослых с ЛПНП выше 130 мг/дл, без лечения или на стабильной гиполипидемической терапии, 8 недель пили по две порции соевого молока по 180 мл в день: обычного (n = 119) или обогащённого растительными стеролами и растворимой клетчаткой (n = 123). Обе версии давали 5 г соевого белка на порцию; обогащённая дополнительно содержала 1 г свободных стеролов и 5 г инулина, всего 5,8 г клетчатки на порцию. К 8-й неделе снижение ЛПНП было больше в обогащённой группе: скорректированная разница 5,5 мг/дл (95% ДИ 0,6–10,4). Глюкоза натощак, ЛПВП, триглицериды и отношение общего холестерина к ЛПВП между группами не различались. Регистрация исследования была ретроспективной; набор шёл в 2013–2014 годах. Электронная публикация вышла 25 октября 2026 года; открытая страница Examine с этой темой появилась 28 декабря.",
      en: " In a randomized trial, 242 adults with LDL cholesterol above 130 mg/dL, untreated or on stable lipid-lowering therapy, drank two 180-mL servings of soymilk daily for 8 weeks: plain soymilk (n = 119) or soymilk enriched with plant sterols and soluble fiber (n = 123). Both products provided 5 g soy protein per serving; the enriched version also contained 1 g free plant sterols and 5 g inulin, for 5.8 g fiber per serving. At week 8, LDL-C fell more with the enriched drink: adjusted difference 5.5 mg/dL (95% CI 0.6–10.4). Fasting glucose, HDL-C, triglycerides, and the total-to-HDL cholesterol ratio did not differ between groups. Trial registration was retrospective, and enrollment ran in 2013–2014. The paper appeared online on 25 October 2026; an open Examine page on the topic appeared on 28 December.",
    },
    means: {
      ru: " Добавка стеролов и растворимой клетчатки к соевому напитку в этой выборке дала небольшой дополнительный сдвиг ЛПНП. Нижняя граница интервала близка к нулю, а исследование старое и зарегистрировано задним числом. Такой продукт не заменяет назначенную гиполипидемическую терапию и общий рацион.",
      en: " Adding sterols and soluble fiber to a soy drink produced a small extra LDL shift in this sample. The lower confidence bound sits close to zero, and the trial is old and retrospectively registered. Such a product does not replace prescribed lipid-lowering therapy or the overall diet.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42927524/",
    sourceKind: "pubmed",
  },
  {
    id: "bfr-bone-density-meta",
    category: "training",
    date: "2026-11-05",
    dateLabel: { ru: "5 ноября 2026", en: "5 November 2026" },
    title: {
      ru: "Тренировки с ограничением кровотока чуть повышали минеральную плотность кости",
      en: "Blood-flow-restriction training modestly raised bone mineral density",
    },
    happened: {
      ru: " Систематический обзор с трёхуровневым метаанализом включил 22 отчёта рандомизированных исследований о тренировках с ограничением кровотока и костных исходах. Для минеральной плотности кости объединили 38 размеров эффекта: стандартизованная разница 0,20 (95% ДИ 0,08–0,32). Интервал прогноза оставался выше нуля, но авторы отдельно отметили, что это не доказывает клинически важный эффект для каждой группы. Уверенность в оценке плотности по GRADE — умеренная после снижения за неточность. По маркерам костного обмена после повторных тренировок ясного эффекта не нашли. Сводная оценка регуляторных биомаркеров была положительной, но интервал прогноза включал отсутствие эффекта. Польза относительно обычных тяжёлых силовых тренировок осталась неопределённой. Электронная публикация вышла 5 ноября 2026 года; открытая страница Examine с этой темой появилась 27–28 декабря.",
      en: " A systematic review with a three-level meta-analysis included 22 reports of randomized trials on blood-flow-restriction training and bone outcomes. For bone mineral density, 38 effect sizes were pooled: standardized mean difference 0.20 (95% CI 0.08–0.32). The prediction interval stayed above zero, but the authors noted that this does not establish a clinically important benefit for every group. GRADE certainty for density was moderate after downgrading for imprecision. Repeated-training bone-turnover markers showed no clear effect. The pooled regulatory-biomarker estimate was positive, but the prediction interval included no effect. Benefit versus conventional high-load training remained uncertain. The paper appeared online on 5 November 2026; an open Examine page on the topic appeared on 27–28 December.",
    },
    means: {
      ru: " Лёгкая нагрузка с ограничением кровотока может немного повышать плотность кости, но данных недостаточно, чтобы говорить о профилактике переломов или о замене тяжёлых силовых тренировок. Протоколы в исследованиях сильно различались, поэтому такой формат остаётся дополнительным инструментом, а не универсальной схемой для кости.",
      en: " Light loading with blood-flow restriction may slightly raise bone density, but the evidence is not enough to claim fracture prevention or replacement of heavy resistance training. Protocols varied widely across trials, so this format remains an adjunct rather than a universal bone program.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43060964/",
    sourceKind: "meta",
  },
  {
    id: "lengthened-partials-quad-growth",
    category: "training",
    date: "2026-07-02",
    dateLabel: { ru: "2 июля 2026", en: "2 July 2026" },
    title: {
      ru: "Частичные повторы в растянутой позиции дали прирост квадрицепса как полная амплитуда с большим весом",
      en: "Lengthened partials matched full-range heavier training for quadriceps growth",
    },
    happened: {
      ru: " В 8-недельном исследовании 45 человек случайно распределили к разгибанию колена в укороченной частичной амплитуде (0–50°, 80% одноповторного максимума), в удлинённой частичной амплитуде (40–90°, 55% максимума), в полной амплитуде (0–90°, 80% максимума) или к контролю. Толщину, угол перистости и длину пучков латеральной широкой мышцы измеряли на 25, 50 и 75% длины бедра. Прирост толщины в удлинённой частичной и полной группах был больше, чем в укороченной частичной, на ряде участков; между удлинённой частичной и полной амплитудой различий по толщине не нашли. Длина пучков выросла сильнее в удлинённой частичной группе, чем в полной, на 25 и 75% длины бедра и сильнее, чем в укороченной, на всех участках. Электронная публикация вышла 2 июля 2026 года, журнальный номер Journal of Strength and Conditioning Research — 1 декабря. Открытая страница Examine с этой темой появилась около 22–23 декабря.",
      en: " In an 8-week study, 45 people were randomly assigned to knee-extension training with shortened partial range of motion (0–50°, 80% of one-repetition maximum), lengthened partial range (40–90°, 55% of maximum), full range (0–90°, 80% of maximum), or control. Vastus lateralis thickness, pennation angle, and fascicle length were measured at 25, 50, and 75% of femur length. Thickness gains in the lengthened-partial and full-range groups exceeded the shortened-partial group at several sites; lengthened partials and full range did not differ for thickness. Fascicle length increased more with lengthened partials than with full range at 25 and 75% of femur length, and more than with shortened partials at every site. The paper appeared online on 2 July 2026 and in the 1 December Journal of Strength and Conditioning Research issue. An open Examine page on the topic appeared around 22–23 December.",
    },
    means: {
      ru: " Для роста квадрицепса в этом коротком исследовании работа в растянутой половине амплитуды с более лёгким весом выглядела сопоставимой с тяжёлой полной амплитудой, а короткие повторы в укороченной позиции отставали. Это одно упражнение на разгибание колена у 45 человек, а не универсальное правило для всех движений и не оценка силы или риска травмы.",
      en: " For quadriceps growth in this short trial, work in the lengthened half-range with a lighter load looked similar to heavier full-range training, while short reps in the shortened position lagged. This was one knee-extension exercise in 45 people, not a universal rule for every lift and not an assessment of strength or injury risk.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42392615/",
    sourceKind: "pubmed",
  },
];
