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
    id: "cap-five-vs-seven-days",
    category: "medicine",
    date: "2026-12-28",
    featured: true,
    dateLabel: { ru: "28 декабря 2026", en: "28 December 2026" },
    title: {
      ru: "При ранней стабилизации пневмонии 5 дней антибиотика не уступили курсу от 7 дней",
      en: "After early stability in pneumonia, 5 days of antibiotics were not inferior to 7 or more",
    },
    happened: {
      ru: " В многоцентровом открытом исследовании не меньшей эффективности 395 взрослых, госпитализированных с рентгенологически подтверждённой внебольничной пневмонией, достигли клинической стабильности через 3–5 дней после начала лечения. Их распределили к 5 дням антибиотика (n = 198) или к курсу от 7 дней (n = 197); двое отозвали согласие, в анализе осталось 393 человека. Медиана возраста составила 75 лет. Исключали иммунодефицит, внелёгочную инфекцию, осложнённую пневмонию и реанимацию. К 90-му дню умерли 6 из 196 человек в группе 5 дней (3,1%) и 4 из 197 в группе от 7 дней (2,0%). Абсолютная разница риска составила 1,1 процентного пункта (95% ДИ −2,0…4,1): верхняя граница осталась ниже порога 6%. Анализ по протоколу дал сходный результат (−0,1 пункта; 95% ДИ −3,0…2,8). Несоблюдение назначенной длительности было выше в группе 5 дней: 22% против 7%. Электронная публикация вышла 28 декабря 2026 года.",
      en: " In a multicenter open-label non-inferiority trial, 395 adults hospitalized with radiologically confirmed community-acquired pneumonia reached clinical stability 3–5 days after treatment started. They were assigned to 5 days of antibiotics (n = 198) or at least 7 days (n = 197); two withdrew consent, leaving 393 people in the analysis. Median age was 75 years. Immunosuppression, extrapulmonary infection, complicated pneumonia, and intensive care were excluded. By day 90, 6 of 196 people in the 5-day group (3.1%) and 4 of 197 in the ≥7-day group (2.0%) had died. The absolute risk difference was 1.1 percentage points (95% CI −2.0 to 4.1): the upper bound stayed below the 6% margin. The per-protocol analysis was similar (−0.1 points; 95% CI −3.0 to 2.8). Non-adherence to the assigned duration was higher in the 5-day group: 22% versus 7%. The paper appeared online on 28 December 2026.",
    },
    means: {
      ru: " У госпитализированных взрослых, которые быстро стабилизировались, короткий курс в этой выборке не выглядел хуже более длинного по смертности за 90 дней. Это касается отобранной группы без тяжёлых осложнений, а не любой пневмонии. Длительность антибиотика определяет лечащий врач по клинике, возбудителю и динамике, а не универсальная цифра.",
      en: " In hospitalized adults who stabilized quickly, the shorter course in this sample did not look worse than the longer course for 90-day mortality. This applies to a selected group without severe complications, not to every pneumonia. Antibiotic duration is decided by the treating clinician from the clinical picture, pathogen, and course, not by one universal number.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43250993/",
    sourceKind: "pubmed",
  },
  {
    id: "tnk-vs-alteplase-older-stroke",
    category: "medicine",
    date: "2026-12-31",
    dateLabel: { ru: "31 декабря 2026", en: "31 December 2026" },
    title: {
      ru: "У пациентов 80 лет и старше тенектеплаза чаще давала функциональную независимость после инсульта",
      en: "In patients aged 80 and older, tenecteplase more often led to functional independence after stroke",
    },
    happened: {
      ru: " Метаанализ включил 5 рандомизированных исследований и 1328 человек 80 лет и старше с острым ишемическим инсультом, которым тромболизис начали в течение 4,5 часа. Тенектеплазу 0,25 мг/кг сравнили с альтеплазой 0,9 мг/кг. Функциональная независимость через 90 дней встречалась чаще при тенектеплазе: 47,5% против 39,9% (относительный риск 1,21; 95% ДИ 1,06–1,38; I² = 0%). Отличный исход составил 33,0% против 25,0% (ОР 1,46; 95% ДИ 0,89–2,40). Симптомное внутричерепное кровоизлияние было сходным: 3,2% против 3,0% (ОР 1,10; 95% ДИ 0,49–2,46). Смертность за 90 дней тоже не различалась значимо: 19,5% против 20,8% (ОР 0,90; 95% ДИ 0,71–1,15). Электронная публикация вышла 31 декабря 2026 года.",
      en: " A meta-analysis included 5 randomized trials and 1,328 people aged 80 years and older with acute ischemic stroke who received thrombolysis within 4.5 hours. Tenecteplase 0.25 mg/kg was compared with alteplase 0.9 mg/kg. Functional independence at 90 days was more common with tenecteplase: 47.5% versus 39.9% (risk ratio 1.21; 95% CI 1.06–1.38; I² = 0%). An excellent outcome occurred in 33.0% versus 25.0% (RR 1.46; 95% CI 0.89–2.40). Symptomatic intracranial hemorrhage was similar: 3.2% versus 3.0% (RR 1.10; 95% CI 0.49–2.46). 90-day mortality also did not differ significantly: 19.5% versus 20.8% (RR 0.90; 95% CI 0.71–1.15). The paper appeared online on 31 December 2026.",
    },
    means: {
      ru: " В этой возрастной группе тенектеплаза выглядела как рабочий вариант тромболизиса: больше людей сохраняли самостоятельность, а кровотечения и смерть не выросли. Выбор препарата, окна лечения и показаний остаётся решением инсультной команды, а не самостоятельной схемой.",
      en: " In this age group, tenecteplase looked like a workable thrombolysis option: more people kept independence, and bleeding and death did not rise. Drug choice, treatment window, and eligibility remain decisions for the stroke team, not a self-directed regimen.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43262662/",
    sourceKind: "meta",
  },
  {
    id: "endoscopic-lumbar-stenosis",
    category: "medicine",
    date: "2027-01-01",
    dateLabel: { ru: "1 января 2027", en: "1 January 2027" },
    title: {
      ru: "Эндоскопическая декомпрессия при стенозе позвоночника дала сходную функцию через год",
      en: "Endoscopic decompression for spinal stenosis gave similar function at one year",
    },
    happened: {
      ru: " В многоцентровом исследовании с ослеплённой оценкой 120 пациентов со стенозом поясничного отдела в Южной Корее распределили к полной эндоскопической или обычной декомпрессии. Операцию выполнили 114 человекам. Основной исход — индекс Освестри через 12 месяцев; эквивалентность требовала, чтобы 95% ДИ разницы укладывался в ±12,8 балла. Среднее улучшение индекса составило 29,9 балла после эндоскопии и 28,0 после обычной операции: разница −1,9 (95% ДИ −7,8…4,1). Абсолютные баллы через год тоже были близки: 10,9 против 9,9. Другие опросники через 12 месяцев не различались, хотя боль в ноге через 6 месяцев снижалась меньше после эндоскопии, ниже порога клинически заметной разницы. Эндоскопия занимала больше времени на уровень (медиана 140 против 86 минут), но давала меньший разрез, меньше отделяемого и более короткую госпитализацию. Нежелательные явления отметили у 10,0% против 20,4% (p = 0,187); мощности для этого сравнения не хватало. Публикация вышла 1 января 2027 года.",
      en: " In a multicenter assessor-blind trial, 120 patients with lumbar spinal stenosis in South Korea were assigned to full-endoscopic or conventional decompression. Surgery was performed in 114 people. The primary outcome was the Oswestry Disability Index at 12 months; equivalence required the 95% CI of the difference to lie within ±12.8 points. Mean improvement was 29.9 points after endoscopy and 28.0 after conventional surgery: a difference of −1.9 (95% CI −7.8 to 4.1). Absolute scores at one year were also close: 10.9 versus 9.9. Other questionnaires did not differ at 12 months, although leg pain improved less after endoscopy at 6 months, below the minimal clinically important difference. Endoscopy took longer per level (median 140 versus 86 minutes) but produced a smaller incision, less drainage, and a shorter hospital stay. Adverse events occurred in 10.0% versus 20.4% (p = 0.187); the trial was not powered for that comparison. The paper was published on 1 January 2027.",
    },
    means: {
      ru: " Через год функция после двух видов декомпрессии выглядела сопоставимой, а ранний послеоперационный период при эндоскопии был короче. Более долгая операция и опыт хирурга остаются частью выбора метода. Решение об операции и доступе принимает спинальная команда после оценки стеноза и симптомов.",
      en: " At one year, function after the two decompression methods looked comparable, and the early recovery period after endoscopy was shorter. Longer operating time and surgeon experience remain part of method choice. The decision to operate, and which approach to use, belongs to the spine team after assessment of stenosis and symptoms.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43263193/",
    sourceKind: "pubmed",
  },
  {
    id: "fish-oil-cert2-mokari",
    category: "nutrition",
    date: "2026-09-09",
    dateLabel: { ru: "9 сентября 2026", en: "9 September 2026" },
    title: {
      ru: "Рыбий жир на фоне кардиозащитного рациона снизил липидомную шкалу CERT2",
      en: "Fish oil on top of a cardioprotective diet lowered the CERT2 lipidomic score",
    },
    happened: {
      ru: " В исследовании MoKaRi 65 взрослых 20–80 лет с ЛПНП ≥3,0 ммоль/л без гиполипидемических препаратов 20 недель получали персональный кардиозащитный рацион либо тот же рацион плюс 3 г в сутки ЭПК+ДГК. Затем следовало 20 недель наблюдения. Исследовательский исход — изменение шкалы CERT2, которая опирается на церамиды и фосфатидилхолины. Снижение CERT2 было больше в группе рыбьего жира: на 10-й неделе разница −2,44 (95% ДИ −3,42…−1,47), на 20-й неделе −2,18 (−3,15…−1,21). К 40-й неделе эффект ослаб, но сохранился: −1,63 (−2,61…−0,65). Благоприятные сдвиги отношений церамидов и фосфатидилхолинов отметили только при добавлении рыбьего жира. Исследование изначально не рассчитывали под CERT2. Электронная публикация вышла 9 сентября 2026 года; открытая страница Examine с этой темой появилась около 1 января 2027 года.",
      en: " In the MoKaRi trial, 65 adults aged 20–80 years with LDL-C ≥3.0 mmol/L and no lipid-lowering drugs received a personalized cardioprotective diet, or the same diet plus 3 g/day of EPA+DHA, for 20 weeks. A 20-week follow-up followed. The exploratory endpoint was change in the CERT2 score, which is based on ceramides and phosphatidylcholines. CERT2 fell more in the fish-oil group: at week 10 the difference was −2.44 (95% CI −3.42 to −1.47), and at week 20 it was −2.18 (−3.15 to −1.21). By week 40 the effect had attenuated but remained: −1.63 (−2.61 to −0.65). Favorable shifts in ceramide–phosphatidylcholine ratios appeared only with added fish oil. The trial was not originally powered for CERT2. The paper appeared online on 9 September 2026; an open Examine page on the topic appeared around 1 January 2027.",
    },
    means: {
      ru: " Высокая доза омега-3 рядом с продуманным рационом сдвинула лабораторную шкалу риска, но это ещё не доказательство меньшего числа инфарктов или инсультов. CERT2 здесь маркер, а не повод самостоятельно назначать 3 г ЭПК+ДГК. Решение о добавке зависит от рациона, липидов и лечащего врача.",
      en: " A high omega-3 dose alongside a planned diet shifted a laboratory risk score, but that is not yet proof of fewer heart attacks or strokes. CERT2 here is a marker, not a reason to self-prescribe 3 g of EPA+DHA. Supplement decisions still depend on diet, lipids, and the treating clinician.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42716852/",
    sourceKind: "pubmed",
  },
  {
    id: "hemodialysis-probiotic-zonulin",
    category: "nutrition",
    date: "2026-11-09",
    dateLabel: { ru: "9 ноября 2026", en: "9 November 2026" },
    title: {
      ru: "Пробиотик при гемодиализе не снизил зонулин, хотя фосфор уменьшился сильнее",
      en: "A probiotic in hemodialysis did not lower zonulin, although phosphorus fell more",
    },
    happened: {
      ru: " В тройном слепом плацебо-контролируемом исследовании 40 пациентов на поддерживающем гемодиализе 6 месяцев получали пробиотическую формулу или плацебо. Основной исход — разница в изменении сывороточного зонулина, косвенного маркера кишечной проницаемости. Зонулин вырос в обеих группах: с 288,2 до 425,3 нг/мл на плацебо и с 239,5 до 453,7 нг/мл на пробиотике. Разница между группами не была значимой (p = 0,882; ANCOVA p = 0,463). Мочевина до диализа снизилась внутри группы пробиотика, но межгрупповое отличие не подтвердилось (p = 0,305). Сывороточный фосфор снизился сильнее на пробиотике (p = 0,011). Антропометрия и гемодинамика не различались. Журнальный выпуск датирован январём–мартом 2027 года; открытая страница Examine с этой темой появилась около 1 января. Платный текст Examine не использовался.",
      en: " In a triple-blind placebo-controlled trial, 40 patients on maintenance hemodialysis received a probiotic formula or placebo for 6 months. The primary outcome was the between-group difference in change in serum zonulin, an indirect marker of intestinal permeability. Zonulin rose in both groups: from 288.2 to 425.3 ng/mL on placebo and from 239.5 to 453.7 ng/mL on the probiotic. The between-group difference was not significant (p = 0.882; ANCOVA p = 0.463). Pre-dialysis urea fell within the probiotic group, but the between-group difference was not confirmed (p = 0.305). Serum phosphorus fell more with the probiotic (p = 0.011). Anthropometry and hemodynamics did not differ. The journal issue is dated January–March 2027; an open Examine page on the topic appeared around 1 January. Paid Examine text was not used.",
    },
    means: {
      ru: " В этой небольшой выборке пробиотик не показал измеримого влияния на зонулин. Снижение фосфора — вторичный сигнал, а не основание менять фосфатсвязывающую терапию или диету при диализе. Такие решения остаются за нефрологом.",
      en: " In this small sample, the probiotic did not show a measurable effect on zonulin. The phosphorus drop is a secondary signal, not a reason to change phosphate-binder therapy or the dialysis diet. Those decisions stay with the nephrologist.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43050303/",
    sourceKind: "pubmed",
  },
  {
    id: "hiit-rt-obesity-hypertension",
    category: "training",
    date: "2026-12-29",
    dateLabel: { ru: "29 декабря 2026", en: "29 December 2026" },
    title: {
      ru: "HIIT вместе с силовыми тренировками снизили давление у мужчин с ожирением и гипертензией",
      en: "HIIT plus resistance training lowered blood pressure in men with obesity and hypertension",
    },
    happened: {
      ru: " В рандомизированном исследовании 60 мужчин среднего возраста с ожирением и артериальной гипертензией распределили к комбинированной программе или контролю (по 30 человек). В группе вмешательства средний возраст был 46,1 года, ИМТ 34,5 кг/м². 16 недель, трижды в неделю, выполняли HIIT (10 интервалов по 1 минуте при 80–100% максимальной ЧСС с 2 минутами восстановления) и силовую работу (8 упражнений, 3×8–12 повторений при 60–80% 1ПМ). Взаимодействия группа × время были значимы для давления, VO2max и массы тела (p ≤ 0,038). В группе тренировок систолическое давление снизилось с 134,71 до 129,39 мм рт. ст., диастолическое — с 89,56 до 80,55 мм рт. ст. VO2max вырос с 29,34 до 35,10 мл/кг/мин, масса тела — с 95,61 до 88,72 кг. Электронная публикация вышла 29 декабря 2026 года.",
      en: " In a randomized trial, 60 middle-aged men with obesity and hypertension were assigned to a combined program or control (30 each). In the intervention group, mean age was 46.1 years and BMI 34.5 kg/m². For 16 weeks, three times weekly, they performed HIIT (10 × 1-minute intervals at 80–100% of maximum heart rate with 2 minutes of recovery) and resistance work (8 exercises, 3 × 8–12 reps at 60–80% 1RM). Group × time interactions were significant for blood pressure, VO2max, and body weight (p ≤ 0.038). In the training group, systolic pressure fell from 134.71 to 129.39 mm Hg and diastolic pressure from 89.56 to 80.55 mm Hg. VO2max rose from 29.34 to 35.10 mL/kg/min, and body weight from 95.61 to 88.72 kg. The paper appeared online on 29 December 2026.",
    },
    means: {
      ru: " Под наблюдением сочетание интервальной и силовой работы в этой выборке сопровождалось более низким давлением, лучшей выносливостью и снижением веса. HIIT при гипертензии требует оценки переносимости и не заменяет назначенные препараты. Интенсивность и допуск к нагрузке определяют индивидуально.",
      en: " Under supervision, combining interval and resistance work in this sample came with lower blood pressure, better fitness, and weight loss. HIIT in hypertension needs a check of tolerance and does not replace prescribed medicines. Intensity and clearance for exercise are decided individually.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43254006/",
    sourceKind: "pubmed",
  },
  {
    id: "balance-pain-falls-older",
    category: "training",
    date: "2027-01-01",
    dateLabel: { ru: "январь 2027", en: "January 2027" },
    title: {
      ru: "Баланс плюс работа с болью снизили падения у пожилых людей с болью",
      en: "Balance training plus pain management reduced falls in older adults with pain",
    },
    happened: {
      ru: " В рандомизированном исследовании 114 пожилых людей, живущих дома и испытывающих боль, распределили к 12 неделям еженедельных занятий или к ежемесячной образовательной встрече (по 57 человек). Занятия сочетали тренировку баланса на поролоновой подушке и работу с восприятием боли и избеганием активности. Падения учитывали каждый месяц. По сравнению с контролем в группе вмешательства частота падений была ниже на 58% (отношение частот 0,42; 95% ДИ 0,23–0,76). Также лучше изменились интенсивность боли, катастрофизация боли, тест «встать со стула», реактивный баланс и число шагов за день. Публичный список MASS на 1 января 2027 года по-прежнему открывался материалом Fiber 101; закрытый январский выпуск не использовался.",
      en: " In a randomized trial, 114 community-dwelling older adults with pain were assigned to 12 weeks of weekly sessions or a monthly educational class (57 each). The sessions combined balance training on a foam pad with work on pain perception and activity avoidance. Falls were recorded every month. Compared with control, the intervention group had a 58% lower fall rate (rate ratio 0.42; 95% CI 0.23–0.76). Pain intensity, pain catastrophizing, the sit-to-stand test, reactive balance, and daily step counts also improved more. The public MASS listing on 1 January 2027 still opened with Fiber 101; the paywalled January issue was not used.",
    },
    means: {
      ru: " У пожилых людей с болью программа, которая тренирует равновесие и помогает меньше избегать движения из-за боли, в этой выборке сопровождалась меньшим числом падений. Это групповой результат 12 недель, а не универсальный домашний комплекс. Формат занятий и безопасность подбирают с учётом боли, равновесия и сопутствующих болезней.",
      en: " In older adults with pain, a program that trains balance and helps people avoid less movement because of pain came with fewer falls in this sample. This is a 12-week group result, not a universal home routine. Session format and safety still depend on pain, balance, and other conditions.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43253137/",
    sourceKind: "pubmed",
  },
];
