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
    id: "ischemia-extend-mortality",
    category: "medicine",
    date: "2026-12-22",
    featured: true,
    dateLabel: { ru: "22 декабря 2026", en: "22 December 2026" },
    title: {
      ru: "В ISCHEMIA-EXTEND ранняя инвазивная тактика не снизила долгосрочную смертность при стабильной ИБС",
      en: "In ISCHEMIA-EXTEND, an early invasive strategy did not lower long-term mortality in stable coronary disease",
    },
    happened: {
      ru: " В долгосрочном наблюдении международного исследования ISCHEMIA 5179 человек с хронической ишемической болезнью сердца, умеренной или тяжёлой ишемией, фракцией выброса 35% и выше и без поражения ствола левой коронарной артерии сравнили раннюю инвазивную стратегию (медикаментозная терапия плюс коронарография и реваскуляризация, если она была выполнима) и исходную консервативную стратегию с инвазивным лечением при неэффективности лекарств. Медиана возраста — 64 года, 23% женщин, 42% с сахарным диабетом. За медиану 9 лет умер 1071 человек. 11-летняя смертность от всех причин составила 25,8% при инвазивной тактике и 26,9% при консервативной (разница −1,0 процентного пункта; 95% ДИ −4,2…2,1; скорректированное ОР 0,97). Сердечно-сосудистая смертность — 15,8% против 17,1% (ОР 0,88; ДИ 0,75–1,02), несердечно-сосудистая — 9,1% против 8,1%. Ограниченное среднее время выживания за 11 лет различалось на 14 дней (ДИ −41…70).",
      en: " In long-term follow-up of the international ISCHEMIA trial, 5,179 people with chronic coronary disease, moderate or severe ischemia, ejection fraction of 35% or higher, and no left-main disease were compared after an initial invasive strategy (guideline-directed medical therapy plus angiography and revascularization when feasible) or an initial conservative strategy with invasive care if medical therapy failed. Median age was 64 years; 23% were women and 42% had diabetes. Over a median 9 years, 1,071 people died. Eleven-year all-cause mortality was 25.8% with the invasive strategy and 26.9% with the conservative strategy (difference −1.0 percentage point; 95% CI −4.2 to 2.1; adjusted HR 0.97). Cardiovascular mortality was 15.8% versus 17.1% (HR 0.88; CI 0.75–1.02), and noncardiovascular mortality was 9.1% versus 8.1%. Eleven-year restricted mean survival differed by 14 days (CI −41 to 70).",
    },
    means: {
      ru: " При такой стабильной ИБС и современной медикаментозной терапии ранняя реваскуляризация в этом наблюдении не дала ясного преимущества по выживанию. Выбор тактики по-прежнему зависит от симптомов, анатомии поражения, переносимости лечения и совместного решения с кардиологом, а не от одной цифры смертности.",
      en: " In this stable coronary-disease setting with contemporary medical therapy, early revascularization did not show a clear survival advantage in this follow-up. The choice of strategy still depends on symptoms, anatomy, treatment tolerance, and a shared decision with a cardiologist.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42998244/",
    sourceKind: "pubmed",
  },
  {
    id: "tri-fr-tricuspid-followup",
    category: "medicine",
    date: "2026-12-22",
    dateLabel: { ru: "22 декабря 2026", en: "22 December 2026" },
    title: {
      ru: "После пластики трикуспидального клапана реже случались госпитализации из-за сердечной недостаточности",
      en: "After tricuspid edge-to-edge repair, heart-failure hospitalizations were less frequent",
    },
    happened: {
      ru: " Во вторичном анализе продлённого наблюдения французского исследования TRI-FR 300 человек с тяжёлой симптомной трикуспидальной регургитацией сравнили транскатетерную пластику «край-в-край» плюс оптимизированную медикаментозную терапию и одну медикаментозную терапию. За медиану 30,8 месяца комбинированная точка (первая госпитализация из-за сердечной недостаточности, операция на трикуспидальном клапане или сердечно-сосудистая смерть) встречалась реже при пластике (ОР 0,56; 95% ДИ 0,36–0,88). Повторные госпитализации тоже были реже (отношение частот 0,52). Сердечно-сосудистая смерть или операция на клапане между группами значимо не различались (ОР 0,75). На последней оценке ядра лаборатории тяжёлая или более выраженная регургитация сохранялась у 6,8% после пластики и у 53,5% при одной терапии. Электронная публикация вышла 23 ноября 2026 года, журнальный номер Circulation — 22 декабря.",
      en: " In a secondary analysis of extended follow-up from the French TRI-FR trial, 300 people with severe symptomatic tricuspid regurgitation were compared after transcatheter edge-to-edge repair plus optimized medical therapy or medical therapy alone. Over a median 30.8 months, the composite of first heart-failure hospitalization, tricuspid surgery, or cardiovascular death was lower with repair (HR 0.56; 95% CI 0.36–0.88). Recurrent hospitalizations were also less frequent (rate ratio 0.52). Cardiovascular death or valve surgery did not differ significantly (HR 0.75). At the last core-laboratory assessment, severe or greater regurgitation remained in 6.8% after repair and 53.5% with medical therapy alone. The paper appeared online on 23 November 2026 and in the 22 December Circulation issue.",
    },
    means: {
      ru: " В этой выборке пластика чаще уменьшала регургитацию и сопровождалась меньшим числом госпитализаций, но преимущество по смерти или операции на клапане не подтвердилось. Отбор на вмешательство остаётся решением кардиологической команды с учётом симптомов, анатомии клапана и рисков процедуры.",
      en: " In this sample, repair more often reduced regurgitation and came with fewer hospitalizations, but a benefit for death or valve surgery was not confirmed. Referral for the procedure remains a cardiology-team decision that takes symptoms, valve anatomy, and procedural risk into account.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43074159/",
    sourceKind: "pubmed",
  },
  {
    id: "smartphone-apps-t2d-hba1c",
    category: "medicine",
    date: "2026-12-23",
    dateLabel: { ru: "23 декабря 2026", en: "23 December 2026" },
    title: {
      ru: "Приложения для смартфона в среднем снижали HbA1c при СД2, но уверенность в оценке осталась низкой",
      en: "Smartphone apps lowered HbA1c on average in type 2 diabetes, but certainty stayed low",
    },
    happened: {
      ru: " Систематический обзор с метаанализом включил 29 рандомизированных исследований и 25 441 взрослого с сахарным диабетом 2-го типа. Приложения для смартфона в среднем снижали HbA1c на 0,51 процентного пункта (95% ДИ −0,68…−0,35). Разброс между исследованиями был большим (I² = 90%), а интервал прогноза составил −1,35…0,29: в отдельных условиях эффект мог отсутствовать или менять направление. Снижение было больше при более высоком исходном HbA1c. Только 11 исследований сообщали исход, связанный с приверженностью, и лишь 6 измеряли собственно приём лекарств. Уверенность в оценке HbA1c по GRADE — низкая. После поправки на возможный эффект малых исследований средняя разница оставалась значимой (−0,39%).",
      en: " A systematic review and meta-analysis included 29 randomized trials and 25,441 adults with type 2 diabetes. Smartphone apps lowered HbA1c by 0.51 percentage points on average (95% CI −0.68 to −0.35). Between-study spread was large (I² = 90%), and the prediction interval was −1.35 to 0.29, so in some settings the effect could be absent or reverse. The reduction was larger when baseline HbA1c was higher. Only 11 trials reported an adherence-related outcome, and only 6 measured actual medicine-taking. GRADE certainty for HbA1c was low. After adjustment for possible small-study effects, the mean difference remained significant (−0.39%).",
    },
    means: {
      ru: " Цифровое сопровождение может помогать части людей с СД2, особенно при исходно более высокой гликемии, но это дополнение к лечению, а не замена очной помощи и назначенных препаратов. Разброс результатов и слабый учёт приверженности не позволяют обещать одинаковый эффект любому приложению.",
      en: " Digital support may help some people with type 2 diabetes, especially when baseline glycemia is higher, but it complements care rather than replacing in-person support or prescribed medicines. The spread of results and weak adherence reporting do not support promising the same effect from any app.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43233487/",
    sourceKind: "meta",
  },
  {
    id: "leucine-adf-weight-loss",
    category: "nutrition",
    date: "2026-12-22",
    dateLabel: { ru: "22 декабря 2026", en: "22 December 2026" },
    title: {
      ru: "Более высокая доза лейцина не сохранила мышцы лучше при четырёх неделях питания через день",
      en: "A higher leucine dose did not better preserve muscle during four weeks of alternate-day fasting",
    },
    happened: {
      ru: " В двойном слепом рандомизированном исследовании 92 молодых мужчин 21–35 лет с индексом массы тела от 23 кг/м² распределили к четырём дозам лейцина (0,02, 0,04, 0,06 и 0,08 г/кг на приём) на фоне 4 недель питания через день: в «голодные» дни около 25% расчётной энергии, в дни питания около 125%. Всю еду выдавали исследователи. Завершили протокол 80 человек. Масса тела снизилась в среднем на 4,7 кг (5,8%); жировая масса дала 2,8 кг, тощая — 1,9 кг. Взаимодействия дозы лейцина с изменением состава тела не было: показатели мышц снижались сходным образом во всех группах. Систолическое давление снизилось на 3,76 мм рт. ст., глюкоза натощак — на 0,25 ммоль/л, инсулинорезистентность по HOMA-IR — на 0,91. ЛПВП снизился значимо в группах 0,02 и 0,08 г/кг. Регистрация исследования была ретроспективной; потребление белка в дни питания тоже различалось между группами.",
      en: " In a double-blind randomized trial, 92 men aged 21–35 with a body-mass index of 23 kg/m² or higher were assigned to four leucine doses (0.02, 0.04, 0.06, and 0.08 g/kg per meal) during 4 weeks of alternate-day fasting: about 25% of estimated energy on fasting days and about 125% on feeding days. All food was provided. Eighty completed the protocol. Body mass fell by 4.7 kg on average (5.8%); fat mass accounted for 2.8 kg and lean mass for 1.9 kg. There was no leucine-dose interaction for body-composition change: muscle measures fell similarly in all groups. Systolic pressure fell by 3.76 mm Hg, fasting glucose by 0.25 mmol/L, and HOMA-IR by 0.91. HDL cholesterol fell significantly in the 0.02 and 0.08 g/kg groups. Trial registration was retrospective, and feeding-day protein intake also differed between groups.",
    },
    means: {
      ru: " В этой короткой мужской выборке увеличение лейцина не заменило общий контроль рациона для сохранения мышц при снижении веса. Потеря тощей массы оставалась заметной даже при более высоких дозах. Режим питания через день и добавки аминокислот не являются универсальной схемой и требуют оценки переносимости.",
      en: " In this short male sample, raising leucine did not replace overall diet control for preserving muscle during weight loss. Lean-mass loss remained noticeable even at higher doses. Alternate-day fasting and amino-acid supplements are not a universal plan and still depend on tolerance.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43229373/",
    sourceKind: "pubmed",
  },
  {
    id: "intact-whole-grains-t2d",
    category: "nutrition",
    date: "2026-10-26",
    dateLabel: { ru: "26 октября 2026", en: "26 October 2026" },
    title: {
      ru: "Менее обработанные цельные злаки чуть сильнее снизили HbA1c при СД2, чем молотые",
      en: "Less-processed whole grains lowered HbA1c slightly more than milled whole grains in type 2 diabetes",
    },
    happened: {
      ru: " В 12-недельном рандомизированном исследовании 160 взрослых с сахарным диабетом 2-го типа (средний возраст 58,5 года, ИМТ 33,7 кг/м², исходный HbA1c 56,4 ммоль/моль) получали цельнозерновые продукты из пшеницы, риса и овса либо в менее обработанном виде, либо в молотом. Продукты давали около 20% энергии рациона; потребление цельных и рафинированных злаков и нутриентов между группами не различалось. Анализ крови к концу исследования сдали 143 человека. HbA1c был ниже после менее обработанных злаков (средняя разница −2,2 ммоль/моль; 95% ДИ −4,2…−0,1) при отсутствии различия в массе тела. Среди вторичных исходов улучшение отметили только для самооценки работы кишечника. Электронная публикация вышла 26 октября 2026 года; открытая страница Examine с этой темой появилась 23 декабря.",
      en: " In a 12-week randomized trial, 160 adults with type 2 diabetes (mean age 58.5 years, BMI 33.7 kg/m², baseline HbA1c 56.4 mmol/mol) received whole-grain wheat, rice, and oat foods that were either less processed or milled. The foods supplied about 20% of dietary energy; whole-grain, refined-grain, and nutrient intakes did not differ between groups. End-of-trial blood samples were available for 143 people. HbA1c was lower after the less-processed grains (mean difference −2.2 mmol/mol; 95% CI −4.2 to −0.1), with no between-group difference in body weight. Among secondary outcomes, improvement was noted only for self-reported bowel habits. The paper appeared online on 26 October 2026; an open Examine page on the topic appeared on 23 December.",
    },
    means: {
      ru: " Степень обработки цельного зерна может иметь значение для гликемии, но разница в этом исследовании была небольшой, а верхняя граница интервала почти касалась нуля. Это сравнение двух видов цельных злаков, а не отказ от цельнозерновой муки. Рацион при СД2 по-прежнему согласуют с лечением и переносимостью.",
      en: " How whole grains are processed may matter for glycemia, but the difference in this trial was small and the upper confidence bound sat close to zero. This compared two kinds of whole grains, rather than removing whole-grain flour from the diet. Eating patterns in type 2 diabetes are still matched to treatment and tolerance.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42933538/",
    sourceKind: "pubmed",
  },
  {
    id: "elite-squat-hip-torque",
    category: "training",
    date: "2026-09-21",
    dateLabel: { ru: "21 сентября 2026", en: "21 September 2026" },
    title: {
      ru: "У элитных пауэрлифтеров тяжёлый присед опирался на больший момент в тазобедренном суставе, чем в коленном",
      en: "In elite powerlifters, a heavy squat relied on a larger hip torque than knee torque",
    },
    happened: {
      ru: " Восемь элитных пауэрлифтеров национального уровня выполнили одиночные приседания со штангой на спине при 90, 95 и 100% одноповторного максимума. Подъём разделили на участки до «мёртвой точки», на ней и после неё и сравнили моменты в тазобедренном и коленном суставах, скорость штанги и углы суставов. Момент в тазобедренном суставе был значимо выше коленного во всех фазах, особенно на «мёртвой точке», где отношение превышало 3:1. С ростом веса момент в колене на участке до «мёртвой точки» увеличился на 8% между 90 и 95% максимума, наклон корпуса к концу «мёртвой точки» стал больше, а скорость подъёма снизилась. Электронная публикация вышла 21 сентября 2026 года, журнальный номер — 1 ноября. Публичный выпуск Iron Culture от 23 декабря разбирал биомеханику почти максимального приседа у элитных атлетов; закрытый текст MASS не использовался.",
      en: " Eight elite national powerlifters performed single back squats at 90, 95, and 100% of one-repetition maximum. The ascent was split into presticking, sticking, and poststicking regions, and hip torque, knee torque, bar speed, and joint angles were compared. Hip torque was significantly higher than knee torque in every phase, especially in the sticking region, where the ratio exceeded 3:1. As load rose, knee torque in the presticking region increased by 8% between 90 and 95% of maximum, forward lean increased toward the end of the sticking region, and lifting speed fell. The paper appeared online on 21 September 2026 and in the 1 November issue. The public 23 December Iron Culture episode discussed near-maximal squat biomechanics in elite lifters; paywalled MASS text was not used.",
    },
    means: {
      ru: " Для тяжёлого соревновательного приседа сила разгибателей бедра выглядит не менее важной, чем работа колена. Это наблюдение техники у восьми элитных атлетов, а не программа для начинающих и не доказательство того, что больший момент в суставе сам по себе даёт больший рост мышцы.",
      en: " For a heavy competition squat, hip-extensor strength looks at least as important as knee demand. This is a technique observation in eight elite lifters, not a beginner program and not evidence that a larger joint torque by itself produces more muscle growth.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42342242/",
    sourceKind: "pubmed",
  },
  {
    id: "handgrip-isometric-bp",
    category: "training",
    date: "2026-10-25",
    dateLabel: { ru: "25 октября 2026", en: "25 October 2026" },
    title: {
      ru: "Четыре недели изометрического хвата снизили дневное давление сильнее контроля, а разгибание колена — нет",
      en: "Four weeks of isometric handgrip lowered daytime pressure versus control, while knee extension did not",
    },
    happened: {
      ru: " В рандомизированном исследовании 67 взрослых, уже получавших лекарства от гипертензии, распределили к контролю (n = 22), изометрическому хвату кисти (n = 22) или изометрическому разгибанию колена (n = 23). За 4 недели провели 12 контролируемых занятий: по 4 подхода на сторону с удержанием 2 минуты на 30% максимального усилия и отдыхом 1 минута. Суточное мониторирование давления сделали только после вмешательства, а исходное офисное давление использовали как ковариату. По сравнению с контролем в группе хвата дневное систолическое давление было 121,8 против 124,2 мм рт. ст., диастолическое — 76,3 против 80,8. Различий между разгибанием колена и контролем, между двумя тренировочными группами, а также по 24-часовому и ночному давлению не нашли. Журнальная публикация относится к ноябрю 2026 года; открытая страница Examine с этой темой появилась 22–23 декабря.",
      en: " In a randomized trial, 67 adults already taking antihypertensive medicines were assigned to control (n = 22), isometric handgrip (n = 22), or isometric knee extension (n = 23). Over 4 weeks they completed 12 supervised sessions: 4 sets per side of 2-minute holds at 30% of maximal effort, with 1 minute of rest. Ambulatory blood pressure was measured only after the intervention, and baseline office pressure was used as a covariate. Versus control, awake systolic pressure in the handgrip group was 121.8 versus 124.2 mm Hg, and diastolic pressure was 76.3 versus 80.8. No differences were found between knee extension and control, between the two exercise groups, or for 24-hour and sleep pressure. The journal publication is dated November 2026; an open Examine page on the topic appeared on 22–23 December.",
    },
    means: {
      ru: " Короткий блок изометрического хвата в этой выборке сопровождался небольшим снижением дневного давления, но отсутствие исходного суточного мониторирования не позволяет уверенно сказать, что группы стартовали одинаково. Большая мышечная масса сама по себе не дала лучшего эффекта. Изометрия не заменяет назначенную терапию гипертензии.",
      en: " A short block of isometric handgrip in this sample came with a small daytime pressure difference, but without baseline ambulatory monitoring it is hard to be sure the groups started alike. Larger muscle mass alone did not produce a better effect. Isometric exercise does not replace prescribed hypertension treatment.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42928564/",
    sourceKind: "pubmed",
  },
];
