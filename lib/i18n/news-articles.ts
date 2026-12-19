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
    id: "whish-activity-cvd",
    category: "medicine",
    date: "2026-12-16",
    featured: true,
    dateLabel: { ru: "16 декабря 2026", en: "16 December 2026" },
    title: {
      ru: "Лёгкая дистанционная программа активности у пожилых женщин не снизила крупные сердечно-сосудистые события",
      en: "A light remote activity program in older women did not reduce major cardiovascular events",
    },
    happened: {
      ru: " В рандомизированном исследовании WHISH 49 331 женщину 66–99 лет (средний возраст 79,7 года) из когорты Women’s Health Initiative распределили к дистанционной программе или к обычной активности. Программа давала возрастные рекомендации, ежеквартальные рассылки, ежемесячные письма и автоматические звонки. За медиану 8,7 года самооценка ходьбы в группе вмешательства была выше на 3,2%, сидения — ниже на 1,5%, силовых занятий — выше на 4,4%, общей нагрузки — выше на 3,4%. Годовая частота инфаркта, инсульта или сердечно-сосудистой смерти составила 2,88% против 2,92% (ОР 0,99; 95% ДИ 0,95–1,02). Несердечно-сосудистая смерть (3,30% против 3,29%) и перелом бедра (0,98% против 0,98%) между группами не различались.",
      en: " In the WHISH randomized trial, 49,331 women aged 66–99 years (mean age 79.7) from the Women’s Health Initiative cohort were assigned to a remote program or to usual activity. The program provided age-relevant recommendations, quarterly newsletters, monthly emails, and automated calls. Over a median 8.7 years, the intervention group reported 3.2% more walking, 1.5% less sitting, 4.4% more strength training, and 3.4% more total exercise. The annualized rate of myocardial infarction, stroke, or cardiovascular death was 2.88% versus 2.92% (HR 0.99; 95% CI 0.95–1.02). Non-cardiovascular death (3.30% versus 3.29%) and hip fracture (0.98% versus 0.98%) did not differ between groups.",
    },
    means: {
      ru: " Небольшой сдвиг самооценки активности в этой лёгкой программе не сопровождался меньшим числом крупных сердечно-сосудистых событий. Работа проверяла именно такой дистанционный формат у пожилых женщин, а не пользу более интенсивных и очных тренировок. Безопасность нагрузки по-прежнему оценивают индивидуально.",
      en: " A small shift in self-reported activity in this light-touch program did not come with fewer major cardiovascular events. The trial tested this remote format in older women, not the effects of more intensive in-person training. Exercise safety is still assessed individually.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43197428/",
    sourceKind: "pubmed",
  },
  {
    id: "mhealth-t2d-guidance",
    category: "medicine",
    date: "2026-12-17",
    dateLabel: { ru: "17 декабря 2026", en: "17 December 2026" },
    title: {
      ru: "Автоматические подсказки по активности в приложениях скромно снижали HbA1c при СД2",
      en: "Automated activity prompts in apps modestly lowered HbA1c in type 2 diabetes",
    },
    happened: {
      ru: " Систематический обзор с метаанализом включил 22 рандомизированных исследования смартфон-программ с персональными советами по физической активности для взрослых с сахарным диабетом 2-го типа. В 8 исследованиях с советами специалиста HbA1c был ниже контроля на 0,145 процентного пункта (95% ДИ −0,287…−0,003). В 12 исследованиях с автоматическими подсказками разница составила −0,31 пункта (95% ДИ −0,48…−0,13). После анализа с учётом риска смещения оценка для советов специалиста перестала быть статистически значимой, а для автоматических подсказок сохранилась. Прямого различия между двумя подходами авторы не нашли (p = 0,16). Уверенность в доказательствах умеренная для советов специалиста и низкая для автоматических подсказок. Данные по самой физической активности были смешанными.",
      en: " A systematic review and meta-analysis included 22 randomized trials of smartphone programs with personalized physical-activity advice for adults with type 2 diabetes. Across 8 trials of clinician-delivered advice, HbA1c was 0.145 percentage points lower than control (95% CI −0.287 to −0.003). Across 12 trials of automated prompts, the difference was −0.31 points (95% CI −0.48 to −0.13). After a risk-of-bias analysis, the clinician-advice estimate was no longer statistically significant, while the automated-prompt estimate remained so. The authors found no direct difference between the two approaches (p = 0.16). Certainty was moderate for clinician advice and low for automated prompts. Findings on physical activity itself were mixed.",
    },
    means: {
      ru: " Цифровые подсказки по активности могут немного улучшать гликемию при СД2, но это дополнение к лечению. Обзор не доказал, что автоматические советы лучше живого специалиста, и не показал устойчивого роста самой активности.",
      en: " Digital activity prompts may slightly improve glycemia in type 2 diabetes, as an addition to treatment. The review did not show that automated advice is better than a clinician, and it did not show a stable rise in activity itself.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43204863/",
    sourceKind: "meta",
  },
  {
    id: "sglt2-vs-glp1-tte",
    category: "medicine",
    date: "2026-12-17",
    dateLabel: { ru: "17 декабря 2026", en: "17 December 2026" },
    title: {
      ru: "После выравнивания фона терапии SGLT2 и GLP-1 при СД2 не разошлись по сердечно-сосудистым исходам",
      en: "After aligning background therapy, SGLT2 inhibitors and GLP-1 agonists did not separate on cardiovascular outcomes in type 2 diabetes",
    },
    happened: {
      ru: " Исследователи эмулировали целевое испытание по электронным картам Пекина и национальному регистру смертности за 2016–2024 годы. Взрослых с сахарным диабетом 2-го типа на метформине, которым в 2020–2023 годах впервые назначили ингибитор SGLT2 или агонист GLP-1, сравнили после взвешивания по измеренным факторам. В основной когорте оставили только тех, кто получал метформин и ровно один новый класс: 84 480 человек. За 3 года расширенная сердечно-сосудистая точка составила 7,78% при SGLT2 и 7,83% при GLP-1 (ОР 1,00; 95% ДИ 0,92–1,08). Трёхкомпонентная MACE (ОР 0,95; 95% ДИ 0,84–1,07) и общая смертность (ОР 0,91; 95% ДИ 0,77–1,07) тоже не различались. В полной когорте оценки расходились, но там фоновый приём второго класса был 46,7% против 10,1%.",
      en: " Investigators emulated a target trial using Beijing electronic records and the national mortality surveillance system for 2016–2024. Adults with type 2 diabetes on metformin who first received an SGLT2 inhibitor or a GLP-1 receptor agonist in 2020–2023 were compared after weighting on measured factors. The primary cohort kept only people on metformin plus exactly one newer class: 84,480 people. Over 3 years, the expanded cardiovascular composite was 7.78% with an SGLT2 inhibitor and 7.83% with a GLP-1 agonist (HR 1.00; 95% CI 0.92–1.08). Three-point MACE (HR 0.95; 95% CI 0.84–1.07) and all-cause death (HR 0.91; 95% CI 0.77–1.07) also did not differ. Estimates diverged in the full cohort, where background use of the other class was 46.7% versus 10.1%.",
    },
    means: {
      ru: " В этих данных выбор между двумя классами после метформина не выглядел решающим для сердечно-сосудистых исходов, если фон лечения был сопоставим. Это наблюдательная эмуляция, а не прямое рандомизированное сравнение, поэтому назначение остаётся задачей лечащего врача с учётом почек, сердца, веса и переносимости.",
      en: " In these data, choosing between the two classes after metformin did not look decisive for cardiovascular outcomes once background therapy was comparable. This is an observational emulation, not a head-to-head randomized comparison, so prescribing remains a decision for the treating clinician, taking kidneys, heart disease, weight, and tolerability into account.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43206297/",
    sourceKind: "pubmed",
  },
  {
    id: "plant-protein-bp",
    category: "nutrition",
    date: "2026-12-16",
    dateLabel: { ru: "16 декабря 2026", en: "16 December 2026" },
    title: {
      ru: "Замена животного белка растительным умеренно снижала давление при прегипертензии и гипертензии",
      en: "Replacing animal protein with plant protein modestly lowered blood pressure in prehypertension and hypertension",
    },
    happened: {
      ru: " Систематический обзор с метаанализом включил 13 рандомизированных исследований (15 сравнений, 870 участников) с прегипертензией или гипертензией. Искали работы длительностью от 3 недель, где животный белок заменяли сопоставимым количеством растительного. Медианная доза растительного белка была 18 г/сутки, в основном из сои; контролем чаще служили молоко и молочные продукты. При исходном медианном давлении 136/85 мм рт. ст. систолическое давление снизилось на 4,38 мм рт. ст. (95% ДИ −6,62…−2,15), диастолическое — на 2,27 мм рт. ст. (95% ДИ −3,74…−0,81). Уверенность в доказательствах умеренная для систолического давления и низкая для диастолического.",
      en: " A systematic review and meta-analysis included 13 randomized trials (15 comparisons, 870 participants) in people with prehypertension or hypertension. Eligible trials lasted at least 3 weeks and replaced animal protein with a matched amount of plant protein. The median plant-protein dose was 18 g/day, predominantly from soy; comparators were mainly milk and dairy products. From a median baseline of 136/85 mm Hg, systolic pressure fell by 4.38 mm Hg (95% CI −6.62 to −2.15) and diastolic pressure by 2.27 mm Hg (95% CI −3.74 to −0.81). Certainty was moderate for systolic pressure and low for diastolic pressure.",
    },
    means: {
      ru: " Частичная замена молочного белка соевым может дать умеренное снижение давления, особенно систолического. Это дополнение к рациону и назначенной терапии, а не повод самостоятельно менять лекарства. Большая часть данных относится к сое, а не к любому растительному белку.",
      en: " Partly replacing dairy protein with soy may produce a modest blood-pressure reduction, especially for systolic pressure. This sits alongside diet and prescribed treatment; it is not a reason to change medicines independently. Most of the evidence concerns soy rather than every plant protein.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43198790/",
    sourceKind: "meta",
  },
  {
    id: "protein-source-sleep",
    category: "nutrition",
    date: "2026-12-18",
    dateLabel: { ru: "18 декабря 2026", en: "18 December 2026" },
    title: {
      ru: "Дополнительные 20 г казеина или сои не дали отдельного преимущества для сна у пожилых",
      en: "An extra 20 g of casein or soy did not show a separate sleep advantage in older adults",
    },
    happened: {
      ru: " В 16-недельном рандомизированном исследовании 55 пожилых жителей Сингапура 60–80 лет получали здоровый рацион либо тот же рацион плюс 20 г казеина или соевого белка в сутки. Качество сна оценивали по Питтсбургскому индексу. Общий балл сна улучшился за время исследования, но взаимодействия «группа × время» не было. Серотонин, 6-сульфатоксимелатонин и связанные с кишечником метаболиты значимо не изменились. У тех, кто исходно спал хуже, во времени улучшались балл сна и эффективность сна; в группе сои в разведочном внутригрупповом анализе также выросли Bifidobacterium и Faecalibacterium. Авторы прямо пишут, что эффект именно источника белка не показан.",
      en: " In a 16-week randomized trial, 55 older adults in Singapore aged 60–80 followed a healthy dietary pattern alone or the same pattern plus 20 g/day of casein or soy protein. Sleep quality was assessed with the Pittsburgh Sleep Quality Index. The global sleep score improved over the study, but there was no group-by-time interaction. Serotonin, 6-sulfatoxymelatonin, and gut-related metabolites did not change significantly. Among people who started as poor sleepers, sleep score and sleep efficiency improved over time; in the soy group, exploratory within-group analyses also found increases in Bifidobacterium and Faecalibacterium. The authors state that a protein-source effect was not demonstrated.",
    },
    means: {
      ru: " В этой небольшой работе сон улучшался на фоне здорового рациона в целом, а добавка казеина или сои не выделилась как отдельный фактор. Выводы о микробиоте в группе сои остаются разведочными.",
      en: " In this small trial, sleep improved alongside a healthy dietary pattern overall, and added casein or soy did not stand out as a separate factor. The microbiome findings in the soy group remain exploratory.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43209085/",
    sourceKind: "pubmed",
  },
  {
    id: "volume-progression-frequency",
    category: "training",
    date: "2026-11-17",
    dateLabel: { ru: "17 ноября 2026", en: "17 November 2026" },
    title: {
      ru: "Прирост двух подходов каждые 2 или 4 недели за 12 недель не разделил силу и толщину мышц",
      en: "Adding two sets every 2 or 4 weeks did not separate strength and muscle thickness over 12 weeks",
    },
    happened: {
      ru: " В исследовании с внутрисубъектным дизайном 21 женщина с любительским опытом силовых тренировок (средний возраст 23,3 года, стаж около 1,1 года) 12 недель тренировала квадрицепс. Одна сторона добавляла 2 недельных подхода каждые 2 недели, другая — каждые 4 недели; исходный объём учитывали относительно привычной нагрузки. Одноповторный максимум в жиме ногами вырос в обеих схемах (эффект времени p < 0,0001) без различия между ними (p = 0,317). Сумма толщины латеральной поверхности бедра тоже выросла (p < 0,001) без межсхемного различия (p = 0,616). Авторы относят вывод к относительно высоким объёмам, которые проверялись в работе.",
      en: " In a within-subject study, 21 recreationally trained women (mean age 23.3 years, about 1.1 years of training) trained the quadriceps for 12 weeks. One side added 2 weekly sets every 2 weeks and the other every 4 weeks; baseline volume was set relative to habitual training. Leg-press one-repetition maximum rose with both schedules (time effect p < 0.0001) with no difference between them (p = 0.317). The sum of lateral-thigh muscle thickness also rose (p < 0.001) with no between-schedule difference (p = 0.616). The authors limit the conclusion to the relatively high volumes tested.",
    },
    means: {
      ru: " При уже относительно высоком объёме разница между приростом подходов раз в две недели и раз в месяц за 12 недель не проявилась. Это не отменяет постепенного роста нагрузки, но и не требует жёсткого календаря добавления подходов. Выборка небольшая, только женщины, и работа не проверяла более длинный срок.",
      en: " With already relatively high volume, adding sets every two weeks versus every month did not separate 12-week results. That does not cancel gradual progression, and it also does not require a rigid calendar for adding sets. The sample is small, women only, and the study did not test a longer period.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43044063/",
    sourceKind: "pubmed",
  },
  {
    id: "evening-exercise-sleep",
    category: "training",
    date: "2026-12-16",
    dateLabel: { ru: "16 декабря 2026", en: "16 December 2026" },
    title: {
      ru: "Разовая вечерняя тренировка у здоровых взрослых не ухудшала сон той же ночи",
      en: "A single evening workout in healthy adults did not worsen sleep the same night",
    },
    happened: {
      ru: " Систематический обзор с метаанализом включил 22 рандомизированных перекрёстных или параллельных исследования у здоровых взрослых. Разовая вечерняя нагрузка повышала эффективность сна и долю стадии N2 и снижала долю N1. Значимых эффектов не нашли для общей длительности сна, времени засыпания, REM-сна, стадии N3 и общей самооценки качества сна; время бодрствования после засыпания имело тенденцию к снижению. Ответы различались по возрасту, индексу массы тела, полу, виду и интенсивности нагрузки, тренированности и способу оценки сна. В метарегрессии время бодрствования после засыпания было связано с индексом массы тела и интервалом между окончанием тренировки и сном.",
      en: " A systematic review and meta-analysis included 22 randomized crossover or parallel-group studies in healthy adults. A single evening exercise bout increased sleep efficiency and N2 sleep and reduced N1 sleep. No significant effects were found for total sleep time, sleep-onset latency, REM sleep, N3 sleep, or overall self-reported sleep quality; wake after sleep onset showed a trend toward reduction. Responses varied by age, body-mass index, sex, exercise type and intensity, training status, and sleep-assessment method. In meta-regression, wake after sleep onset was associated with body-mass index and with the interval between the end of exercise and sleep.",
    },
    means: {
      ru: " Для здоровых взрослых вечерняя тренировка в этих работах чаще выглядела нейтральной или слегка полезной для непрерывности сна. Индивидуальная реакция всё равно зависит от интенсивности, времени до отбоя и привычного сна, поэтому ориентир — собственная переносимость, а не запрет на вечернюю нагрузку.",
      en: " For healthy adults, evening exercise in these studies more often looked neutral or slightly helpful for sleep continuity. Individual response still depends on intensity, time before bed, and usual sleep, so the practical guide is personal tolerance rather than a ban on evening training.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43196447/",
    sourceKind: "meta",
  },
];
