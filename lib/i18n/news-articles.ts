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
    id: "bridge-virtual-dpp-older",
    category: "medicine",
    date: "2026-12-30",
    featured: true,
    dateLabel: { ru: "30 декабря 2026", en: "30 December 2026" },
    title: {
      ru: "Виртуальная программа профилактики диабета у пожилых не уступила очным занятиям",
      en: "A virtual diabetes-prevention program in older adults was not inferior to in-person sessions",
    },
    happened: {
      ru: " В гибридном исследовании BRIDGE 234 взрослых 65 лет и старше с предиабетом и избыточной массой тела (средний возраст 73,2 года, средний ИМТ 31,2 кг/м²) распределили к 22 синхронным занятиям адаптированной программы профилактики диабета: виртуально (n = 116) или очно (n = 118) в течение года. Программа учитывала питание, физические ограничения и снижение слуха. Через 6 месяцев скорректированная разница в процентном изменении веса составила 0,65% (95% ДИ −0,59…1,88): виртуальный формат уложился в заранее заданный порог не меньшей эффективности 5%. Через 12 месяцев виртуальный формат тоже не уступил очному по весу (разница −0,07%; 95% ДИ −1,72…1,57) и по процентному изменению HbA1c (0,27%; 95% ДИ −1,13…1,67). Посещаемость была чуть выше онлайн: отношение частот 1,15 через 6 месяцев и 1,16 через 12 месяцев. К году не меньше восьми занятий посетили 79,3% в виртуальной группе и 72,9% в очной. Электронная публикация вышла 30 декабря 2026 года.",
      en: " In the BRIDGE hybrid trial, 234 adults aged 65 years and older with prediabetes and excess body weight (mean age 73.2 years, mean BMI 31.2 kg/m²) were assigned to 22 synchronous sessions of an age-adapted Diabetes Prevention Program delivered virtually (n = 116) or in person (n = 118) over one year. The program accounted for nutrition, physical limitations, and hearing loss. At 6 months, the adjusted between-group difference in percent weight change was 0.65% (95% CI −0.59 to 1.88): virtual delivery met the prespecified 5% non-inferiority margin. At 12 months, virtual delivery remained non-inferior for weight (difference −0.07%; 95% CI −1.72 to 1.57) and for percent HbA1c change (0.27%; 95% CI −1.13 to 1.67). Attendance was slightly higher online: rate ratios 1.15 at 6 months and 1.16 at 12 months. By one year, 79.3% of the virtual group and 72.9% of the in-person group had attended at least eight sessions. The paper appeared online on 30 December 2026.",
    },
    means: {
      ru: " Для пожилых людей с предиабетом онлайн-формат в этой выборке сохранял сопоставимое изменение веса и чуть более высокую посещаемость. Это расширяет доступ, но не заменяет очную помощь, когда она нужна, и не является индивидуальным назначением программы. Решение о формате зависит от слуха, мобильности, техники и наблюдения врача.",
      en: " For older adults with prediabetes, the online format in this sample kept weight change similar and attendance slightly higher. That can widen access, but it does not replace in-person care when it is needed and is not an individual prescription of the program. Format choice still depends on hearing, mobility, technology, and clinical follow-up.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43258673/",
    sourceKind: "pubmed",
  },
  {
    id: "cft-chronic-low-back-pain",
    category: "medicine",
    date: "2026-12-30",
    dateLabel: { ru: "30 декабря 2026", en: "30 December 2026" },
    title: {
      ru: "Когнитивная функциональная терапия при хронической боли в спине не уступила мануальной работе с упражнениями",
      en: "Cognitive functional therapy for chronic back pain was at least as effective as manual therapy plus exercises",
    },
    happened: {
      ru: " В рандомизированном исследовании в Рио-де-Жанейро 148 человек с хронической болью в пояснице 12 недель получали когнитивную функциональную терапию (n = 74) либо мануальную терапию вместе с упражнениями на контроль глубоких мышц живота и многораздельных мышц (n = 74). Когнитивная программа работала с представлениями о боли, возвращением к пугающим или болезненным движениям и образом жизни. Через 12 недель разница в ограничении активности составила −4,1 балла по шкале 0–100 (95% ДИ −9,2…0,9), а в интенсивности боли — 0,2 балла по шкале 0–10 (95% ДИ −0,8…1,1). Через 24 и 48 недель интервалы по основным исходам тоже пересекали ноль. По ряду психосоциальных показателей когнитивная терапия могла иметь преимущество. Общее впечатление от эффекта, удовлетворённость лечением и нарушение сна выглядели сходными. Электронная публикация вышла 30 декабря 2026 года.",
      en: " In a randomized trial in Rio de Janeiro, 148 people with chronic low back pain received 12 weeks of cognitive functional therapy (n = 74) or manual therapy plus motor-control exercises for the deep abdominal and multifidus muscles (n = 74). The cognitive program addressed pain beliefs, return to feared or painful activities, and lifestyle behaviors. At 12 weeks, the disability difference was −4.1 points on a 0–100 scale (95% CI −9.2 to 0.9), and the pain-intensity difference was 0.2 points on a 0–10 scale (95% CI −0.8 to 1.1). At 24 and 48 weeks, confidence intervals for the primary outcomes also crossed zero. Cognitive functional therapy may have helped several psychosocial outcomes. Global perceived effect, treatment satisfaction, and sleep disturbance appeared similar. The paper appeared online on 30 December 2026.",
    },
    means: {
      ru: " В этой выборке подход, который учит безопаснее двигаться и менять отношение к боли, выглядел не слабее привычной связки мануальной работы и упражнений по боли и ограничению активности. Интервалы широкие, поэтому говорить о явном превосходстве рано. Выбор метода остаётся индивидуальным и зависит от специалиста, а не от одной «лучшей» схемы для всех.",
      en: " In this sample, an approach that teaches safer movement and a different relationship to pain looked no weaker than the usual combination of manual therapy and exercises for pain and disability. The intervals are wide, so a clear superiority claim is premature. Method choice remains individual and depends on the clinician rather than one best scheme for everyone.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43259042/",
    sourceKind: "pubmed",
  },
  {
    id: "icu-high-dose-protein-mortality",
    category: "medicine",
    date: "2026-12-25",
    dateLabel: { ru: "25 декабря 2026", en: "25 December 2026" },
    title: {
      ru: "Высокие дозы белка в реанимации связали с более высокой смертностью",
      en: "High-dose protein in intensive care was linked to higher mortality",
    },
    happened: {
      ru: " Метаанализ включил 4 рандомизированных исследования и 6133 взрослых пациента реанимации: 3040 получали высокое белковое питание, 3093 — обычное. Смертность на самом длинном доступном сроке наблюдения составила 29,4% при высокой дозе белка и 27,5% в контроле (относительный риск 1,07; 95% ДИ 1,04–1,10; I² = 0%). После исключения единственного одноцентрового исследования направление и величина сохранились: 30,7% против 28,8% (ОР 1,07; 95% ДИ 1,02–1,12). Авторы также учитывали длительность вентиляции, пребывание в реанимации и больнице, острое повреждение почек и заместительную почечную терапию. Электронная публикация вышла 25 декабря 2026 года.",
      en: " A meta-analysis included 4 randomized trials and 6,133 critically ill adults: 3,040 received high-dose protein nutrition and 3,093 usual care. Mortality at the longest available follow-up was 29.4% with high-dose protein and 27.5% in the control groups (risk ratio 1.07; 95% CI 1.04–1.10; I² = 0%). After excluding the only single-center trial, the direction and size remained: 30.7% versus 28.8% (RR 1.07; 95% CI 1.02–1.12). The authors also extracted ventilation duration, ICU and hospital stay, acute kidney injury, and renal replacement therapy. The paper appeared online on 25 December 2026.",
    },
    means: {
      ru: " В реанимации больше белка не выглядит безопасной стратегией «на всякий случай»: в этих крупных исследованиях высокая доза сопровождалась небольшим, но устойчивым ростом смертности. Это данные интенсивной терапии, а не оценка белка у здоровых людей или при обычном амбулаторном питании. Количество белка в критическом состоянии определяет лечащая команда.",
      en: " In intensive care, more protein does not look like a safe just-in-case strategy: in these large trials, the higher dose came with a small but consistent rise in mortality. These are critical-care data, not an assessment of protein in healthy people or routine outpatient eating. Protein amount during critical illness is decided by the treating team.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43241751/",
    sourceKind: "meta",
  },
  {
    id: "whey-vs-other-proteins-active",
    category: "nutrition",
    date: "2026-12-28",
    dateLabel: { ru: "28 декабря 2026", en: "28 December 2026" },
    title: {
      ru: "Сывороточный белок не изменил состав тела сильнее других источников у физически активных взрослых",
      en: "Whey protein did not change body composition more than other protein sources in physically active adults",
    },
    happened: {
      ru: " Систематический обзор с метаанализом сравнил сывороточный белок с другими источниками белка по составу тела у физически активных взрослых. В анализ вошли 18 исследований. По сравнению с другими белками сывороточный не дал значимых отличий по массе тела (взвешенная разница −0,55 кг; 95% ДИ −1,32…0,21), ИМТ (0,31; −0,57…1,19), жировой массе (−0,32 кг; −1,07…0,43), проценту жира (−0,12; −0,65…0,42) и безжировой массе (0,51 кг; −0,24…1,27). Авторы проверили чувствительность к отдельным исследованиям и возможную публикационную систематическую ошибку. Электронная публикация вышла 28 декабря 2026 года.",
      en: " A systematic review and meta-analysis compared whey protein with other protein sources for body composition in physically active adults. Eighteen studies were included. Versus other proteins, whey showed no significant differences in body weight (weighted mean difference −0.55 kg; 95% CI −1.32 to 0.21), BMI (0.31; −0.57 to 1.19), fat mass (−0.32 kg; −1.07 to 0.43), fat-mass percentage (−0.12; −0.65 to 0.42), or fat-free mass (0.51 kg; −0.24 to 1.27). The authors checked sensitivity to individual studies and possible publication bias. The paper appeared online on 28 December 2026.",
    },
    means: {
      ru: " Если суточный белок уже набран, смена источника на сывороточный в этих данных не выглядела отдельным рычагом состава тела у активных взрослых. Удобство, переносимость и общий рацион важнее бренда белка. Это обобщение исследований, а не назначение добавки.",
      en: " When daily protein is already covered, switching the source to whey did not look like a separate body-composition lever in these data for active adults. Convenience, tolerance, and the overall diet matter more than the protein brand. This is a research synthesis, not a supplement prescription.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43251711/",
    sourceKind: "meta",
  },
  {
    id: "cab701-probiotic-body-fat",
    category: "nutrition",
    date: "2026-09-02",
    dateLabel: { ru: "2 сентября 2026", en: "2 September 2026" },
    title: {
      ru: "Штамм Lactococcus lactis CAB701 за 12 недель снизил жировую массу сильнее плацебо",
      en: "Lactococcus lactis CAB701 lowered fat mass more than placebo over 12 weeks",
    },
    happened: {
      ru: " В одноцентровом двойном слепом исследовании 100 взрослых в Южной Корее с избыточной массой тела или ожирением (средний возраст 48,9 года, средний ИМТ 25,8 кг/м², 19% мужчин) 12 недель получали 150 мг в сутки Lactococcus lactis subsp. lactis CAB701 или плацебо. Основной исход — изменение общей жировой массы по DXA. В анализе intention-to-treat скорректированная разница составила −1,59 кг (95% ДИ −2,50…−0,67); в анализе по протоколу −1,54 кг (−2,25…−0,83). Также снизились масса тела и ИМТ; процент жира отличался только в анализе по протоколу. Окружность талии, липиды, адипонектин и маркеры воспаления между группами не различались. Серьёзных нежелательных явлений, связанных с лечением, не сообщили. Электронная публикация вышла 2 сентября 2026 года; открытая страница Examine с этой темой появилась 30–31 декабря.",
      en: " In a single-center double-blind trial, 100 adults in South Korea with overweight or obesity (mean age 48.9 years, mean BMI 25.8 kg/m², 19% men) received 150 mg/day of Lactococcus lactis subsp. lactis CAB701 or placebo for 12 weeks. The primary outcome was change in total body fat mass by DXA. In the intention-to-treat analysis, the adjusted between-group difference was −1.59 kg (95% CI −2.50 to −0.67); in the per-protocol analysis it was −1.54 kg (−2.25 to −0.83). Body weight and BMI also fell; fat percentage differed only in the per-protocol analysis. Waist circumference, lipids, adiponectin, and inflammatory markers did not differ between groups. No treatment-related serious adverse events were reported. The paper appeared online on 2 September 2026; an open Examine page on the topic appeared on 30–31 December.",
    },
    means: {
      ru: " Один штамм в одном 12-недельном исследовании сдвинул жировую массу примерно на 1,5 кг относительно плацебо, но талия и липиды не изменились. Часть разницы могла зависеть от того, как менялся вес в группе плацебо, и устойчивость эффекта неизвестна. Это не замена рациону, движению и лечению ожирения и не повод покупать любой пробиотик.",
      en: " One strain in one 12-week trial shifted fat mass by about 1.5 kg versus placebo, but waist and lipids did not change. Part of the gap may depend on how weight moved in the placebo group, and durability is unknown. This does not replace diet, activity, and obesity care, and it is not a reason to buy any probiotic.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42684653/",
    sourceKind: "pubmed",
  },
  {
    id: "combined-band-training-24h-glucose",
    category: "training",
    date: "2026-10-15",
    dateLabel: { ru: "15 октября 2026", en: "15 October 2026" },
    title: {
      ru: "Только комбинированная тренировка снизила среднюю глюкозу за сутки у пожилых с СД2",
      en: "Only combined training lowered 24-hour mean glucose in older adults with type 2 diabetes",
    },
    happened: {
      ru: " В перекрёстном рандомизированном исследовании 30 пожилых взрослых с сахарным диабетом 2-го типа выполнили аэробную сессию, силовую работу с эспандерами и комбинированную тренировку; 23 человека завершили все три условия. Глюкозу отслеживали непрерывным мониторингом 14 дней. Контролем служило среднее четырёх дней без тренировки. После поправки Бонферрони только комбинированная сессия была связана с более низкой средней глюкозой за 24 часа относительно контроля (β = −0,513 ммоль/л; скорректированное p = 0,017). Аэробная нагрузка давала самое крутое острое снижение глюкозы (−0,0256 ммоль/л/мин), но 24-часовое отличие от контроля не сохранилось. Во вторичных сравнениях время в целевом диапазоне было выше после комбинированной работы, чем после аэробики, а индекс гликемического риска — ниже после силовой работы, чем после аэробики. Электронная публикация вышла 15 октября 2026 года; открытая страница Examine с этой темой появилась около 30 декабря.",
      en: " In a randomized crossover trial, 30 older adults with type 2 diabetes completed an aerobic session, elastic-band resistance work, and a combined session; 23 people finished all three conditions. Glucose was tracked with continuous monitoring for 14 days. The control condition was the average of four non-exercise days. After Bonferroni correction, only the combined session was associated with lower 24-hour mean glucose versus control (β = −0.513 mmol/L; adjusted p = 0.017). Aerobic exercise produced the steepest acute glucose decline (−0.0256 mmol/L/min), but the 24-hour difference from control did not remain. In secondary comparisons, time in range was higher after combined work than after aerobic exercise, and the glycemic risk index was lower after resistance work than after aerobic exercise. The paper appeared online on 15 October 2026; an open Examine page on the topic appeared around 30 December.",
    },
    means: {
      ru: " В этой небольшой острой пробе сочетание аэробики и доступной силовой работы с лентами выглядело полезнее для суточной глюкозы, чем каждый формат по отдельности. Это один день после нагрузки у 23 человек, а не доказательство долгосрочного снижения HbA1c и не схема для самостоятельной смены лечения диабета.",
      en: " In this small acute test, combining aerobic work with accessible band resistance looked more useful for 24-hour glucose than either format alone. This is one day after exercise in 23 people, not proof of long-term HbA1c lowering and not a scheme for changing diabetes treatment independently.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/42918637/",
    sourceKind: "pubmed",
  },
  {
    id: "per-session-volume-strength-hypertrophy",
    category: "training",
    date: "2026-12-08",
    dateLabel: { ru: "8 декабря 2026", en: "8 December 2026" },
    title: {
      ru: "Больше подходов за тренировку давали прирост, но отдача быстро снижалась",
      en: "More sets per session still helped, but returns diminished quickly",
    },
    happened: {
      ru: " Систематический обзор с многоуровневыми метарегрессиями оценил связь числа подходов за одну тренировку с ростом силы и мышечной массы. Подходы делили на прямые и косвенные; косвенные считали как 1, 0,5 или 0 в зависимости от метода. Для силы лучше работал «прямой» подсчёт, для гипертрофии — «дробный». Вероятность положительного наклона для обоих исходов составила 100%, но модели показали убывающую отдачу. Точка, после которой дополнительный выигрыш уже плохо отличим от минимально заметного эффекта, пришлась примерно на 2 прямых подхода для силы и около 11 дробных подходов для гипертрофии. Данных при очень высоких объёмах за сессию мало, поэтому пороги авторы просят читать осторожно. Публикация вышла 8 декабря 2026 года. Публичный список MASS в декабре по-прежнему открывался видео о прогрессии объёма; закрытый текст выпуска не использовался.",
      en: " A systematic review with multilevel meta-regressions examined how set volume in a single session relates to strength and muscle-mass gains. Sets were classed as direct or indirect; indirect sets were counted as 1, 0.5, or 0 depending on the method. Direct counting fit strength best, and fractional counting fit hypertrophy best. The probability of a positive slope was 100% for both outcomes, but the models showed diminishing returns. The point after which an extra gain was hard to distinguish from the smallest detectable effect sat around 2 direct sets for strength and about 11 fractional sets for hypertrophy. Data at very high per-session volumes are sparse, so the authors urge cautious reading of those thresholds. The paper was published on 8 December 2026. The public MASS listing in December still opened with a members video on progressing volume; the paywalled issue text was not used.",
    },
    means: {
      ru: " Для силы уже небольшое число прямых тяжёлых подходов за сессию может закрывать большую часть прироста, а для роста мышц полезный объём за тренировку выглядит выше и зависит от того, как считать косвенную работу. Это ориентир для планирования, а не жёсткий потолок: недельный объём, восстановление и техника по-прежнему важнее одной цифры.",
      en: " For strength, a small number of direct hard sets in a session may already capture much of the gain, while the useful per-session volume for muscle growth looks higher and depends on how indirect work is counted. This is a planning guide rather than a hard ceiling: weekly volume, recovery, and technique still matter more than one number.",
    },
    sourceHref: "https://pubmed.ncbi.nlm.nih.gov/43155272/",
    sourceKind: "meta",
  },
];
