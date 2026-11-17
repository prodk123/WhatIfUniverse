import { SimulatorConfig } from '@/types/simulator';

interface HealthSimOptions {
  slug: string;
  title: string;
  desc: string;
  explanation: string;
  scenarioType: 'exercise' | 'habit_cessation' | 'hydration' | 'sleep' | 'diet' | 'mindfulness';
  cals: number;
  healthImp: number;
  moneySaved: number;
  unitPerDay: number;
  unitLabel: string;
  unitPlural: string;
  weightLossPerWeek?: number;
  relatedSlugs?: string[];
  faqs: { question: string; answer: string }[];
}

const createHealthSim = (options: HealthSimOptions): SimulatorConfig => {
  const {
    slug,
    title,
    desc,
    explanation,
    scenarioType,
    cals,
    healthImp,
    moneySaved,
    unitPerDay,
    unitLabel,
    unitPlural,
    weightLossPerWeek = 0,
    relatedSlugs = [],
    faqs,
  } = options;

  const chartLines = [
    { key: 'healthScore', label: 'Health Vitality Index', color: '#8b5cf6' }
  ];

  let customInputs: any[] = [];

  if (scenarioType === 'habit_cessation') {
    chartLines.push({ key: 'cumulativeUnits', label: `${unitPlural} Avoided`, color: '#ef4444' });
    if (moneySaved > 0) chartLines.push({ key: 'moneySaved', label: 'Money Saved', color: '#10b981' });
    
    customInputs = [
      { name: 'years', label: 'Duration', type: 'slider', defaultValue: 5, min: 1, max: 20, step: 1, suffixStr: ' years', validation: [] },
      { name: 'habitCost', label: `Daily Spent on Habit`, type: 'slider', defaultValue: moneySaved, min: 0, max: 1000, step: 10, prefixStr: '$', validation: [] }
    ];
  } else if (scenarioType === 'exercise') {
    if (cals > 0) chartLines.push({ key: 'caloriesBurned', label: 'Calories Burned', color: '#f59e0b' });
    
    customInputs = [
      { name: 'daysPerWeek', label: 'Days Per Week', type: 'slider', defaultValue: 5, min: 1, max: 7, step: 1, suffixStr: ' days', validation: [] },
      { name: 'years', label: 'Duration', type: 'slider', defaultValue: 5, min: 1, max: 20, step: 1, suffixStr: ' years', validation: [] },
      { 
        name: 'intensity', 
        label: 'Pace / Effort Level', 
        type: 'select', 
        defaultValue: 1, 
        options: [
          { label: 'Light / Casual', value: 0.8 },
          { label: 'Moderate / Standard', value: 1.0 },
          { label: 'Vigorous / Strict', value: 1.2 },
        ], 
        validation: [] 
      },
    ];
  } else if (scenarioType === 'sleep') {
    chartLines.push({ key: 'cumulativeUnits', label: `Total ${unitPlural}`, color: '#3b82f6' });
    
    customInputs = [
      { name: 'years', label: 'Duration', type: 'slider', defaultValue: 5, min: 1, max: 20, step: 1, suffixStr: ' years', validation: [] },
    ];
  } else if (scenarioType === 'diet') {
    chartLines.push({ key: 'cumulativeUnits', label: `Total ${unitPlural}`, color: '#3b82f6' });
    if (weightLossPerWeek > 0) chartLines.push({ key: 'weightChange', label: 'Weight Loss (kg)', color: '#f59e0b' });
    
    customInputs = [
      { name: 'daysPerWeek', label: 'Days Per Week', type: 'slider', defaultValue: 7, min: 1, max: 7, step: 1, suffixStr: ' days', validation: [] },
      { name: 'months', label: 'Duration', type: 'slider', defaultValue: 6, min: 1, max: 24, step: 1, suffixStr: ' months', validation: [] },
      { 
        name: 'intensity', 
        label: 'Diet Strictness', 
        type: 'select', 
        defaultValue: 1, 
        options: [
          { label: '70% Adherence (Cheat Weekends)', value: 0.8 },
          { label: '85% Adherence (Standard)', value: 1.0 },
          { label: '100% Adherence (Very Strict)', value: 1.2 },
        ], 
        validation: [] 
      },
    ];
  } else {
    chartLines.push({ key: 'cumulativeUnits', label: `Total ${unitPlural}`, color: '#3b82f6' });
    
    customInputs = [
      { name: 'daysPerWeek', label: 'Days Per Week', type: 'slider', defaultValue: 7, min: 1, max: 7, step: 1, suffixStr: ' days', validation: [] },
      { name: 'years', label: 'Duration', type: 'slider', defaultValue: 5, min: 1, max: 20, step: 1, suffixStr: ' years', validation: [] },
    ];
  }

  return {
    slug,
    title,
    category: 'health',
    description: desc,
    explanation,
    inputs: customInputs,
    engine: 'health-projection',
    engineConfig: { 
      scenarioType,
      caloriesPerUnit: cals, 
      healthScoreImprovement: healthImp, 
      moneySavedPerDay: moneySaved,
      unitPerDay,
      unitLabel,
      unitPlural,
      weightLossPerWeek
    },
    chartType: 'line',
    chartKeys: {
      xAxis: scenarioType === 'diet' ? 'month' : 'year',
      lines: chartLines,
    },
    insights: [],
    faqs,
    relatedSlugs,
  };
};

export const healthSimulators: SimulatorConfig[] = [
  createHealthSim({
    slug: 'walk-10000-steps',
    title: 'What If I Walk 10,000 Steps Daily?',
    desc: 'The compound physiological and metabolic impact of walking 10,000 steps every day.',
    explanation: 'Daily walking represents the cornerstone of Non-Exercise Activity Thermogenesis (NEAT). Maintaining 10,000 steps daily expends 300 to 500 extra calories, enhances insulin sensitivity, and lowers all-cause mortality risk by up to 40%.',
    scenarioType: 'exercise',
    cals: 400,
    healthImp: 20,
    moneySaved: 0,
    unitPerDay: 10000,
    unitLabel: 'Step',
    unitPlural: 'Steps',
    weightLossPerWeek: 0.2,
    relatedSlugs: ['stand-at-work', 'run-5k-daily', 'sleep-8-hours', 'intermittent-fasting'],
    faqs: [
      { question: 'Is 10,000 steps a scientifically validated target or marketing?', answer: 'While 10,000 steps originated as a Japanese pedometer marketing campaign in 1965, contemporary clinical research (including Harvard and JAMA studies) demonstrates that mortality benefits plateau between 7,500 and 10,000 steps daily.' },
      { question: 'How many calories does walking 10,000 steps actually burn?', answer: 'Depending on body weight, walking cadence, and terrain, 10,000 steps burns between 350 and 500 calories. Over a full year, this totals approximately 140,000 calories burned—the equivalent of 35 to 40 pounds of body fat.' },
      { question: 'Can walking replace high-intensity cardio or resistance training?', answer: 'Walking excels at fat oxidation, blood glucose regulation, and joint preservation with minimal systemic fatigue. However, pairing daily steps with resistance training twice a week is recommended to preserve lean skeletal muscle mass.' },
      { question: 'How does walking immediately after meals impact blood sugar?', answer: 'A 10-minute walk after meals stimulates muscular GLUT4 glucose transporters independent of insulin, reducing postprandial glucose spikes by 20% to 35% and preventing mid-afternoon energy crashes.' },
      { question: 'How much time does it take to walk 10,000 steps per day?', answer: 'At a standard brisk pace of 100 steps per minute, 10,000 steps requires roughly 100 minutes throughout the day, which can be easily broken into three 30-minute intervals (morning, lunch, evening).' },
    ],
  }),

  createHealthSim({
    slug: 'quit-smoking',
    title: 'What If I Quit Smoking?',
    desc: 'Model pulmonary recovery, cardiovascular risk reduction, and financial savings from quitting cigarettes.',
    explanation: 'Quitting smoking triggers immediate biological restoration: blood pressure normalizes within hours, lung cilia regenerate within months, and lifetime stroke and heart disease risks plunge to baseline within 5 to 10 years.',
    scenarioType: 'habit_cessation',
    cals: 0,
    healthImp: 40,
    moneySaved: 250,
    unitPerDay: 15,
    unitLabel: 'Cigarette',
    unitPlural: 'Cigarettes',
    relatedSlugs: ['quit-alcohol', 'walk-10000-steps', 'sleep-8-hours', 'delay-gratification'],
    faqs: [
      { question: 'What biological healing happens within the first 48 hours of quitting?', answer: 'Within 20 minutes, blood pressure and pulse rate drop to normal. Within 12 hours, carbon monoxide levels in the bloodstream return to normal. Within 48 hours, damaged nerve endings begin regrowing and senses of taste and smell sharpen.' },
      { question: 'How long until lung capacity and cilia function fully recover?', answer: 'Bronchial cilia begin regrowing within 1 to 9 months, significantly improving mucus clearance and reducing respiratory infection risks. Overall lung function improves by 10% to 30% within a year.' },
      { question: 'How much money does a pack-a-day smoker save after 10 years?', answer: 'At an average price of $10 to $15 per pack, quitting saves between $3,650 and $5,500 annually. If invested into an index fund at 10% annual return, quitting generates over $65,000 in 10 years.' },
      { question: 'How can cravings and nicotine withdrawal be managed effectively?', answer: 'Nicotine cravings peak at 72 hours and gradually fade over 2 to 4 weeks. Evidence-based techniques include Nicotine Replacement Therapy (NRT), behavioral habit substitution (drinking ice water, brisk walking), and cognitive reframing.' },
      { question: 'Does quitting smoking instantly reduce coronary heart disease risk?', answer: 'Yes. After just 1 smoke-free year, excess coronary heart disease risk is cut in half compared to a continuing smoker. After 15 years, heart disease risk equals that of a non-smoker.' },
    ],
  }),

  createHealthSim({
    slug: 'run-5k-daily',
    title: 'What If I Run 5K Every Day?',
    desc: 'The cardiovascular adaptations, VO2 max improvements, and calorie burn of daily 5K running.',
    explanation: 'Running 5 kilometers (3.1 miles) daily builds elite cardiovascular endurance, increases left ventricular stroke volume, and elevates metabolic rate. Learn how to balance running volume with joint recovery and injury prevention.',
    scenarioType: 'exercise',
    cals: 350,
    healthImp: 25,
    moneySaved: 0,
    unitPerDay: 5,
    unitLabel: 'km',
    unitPlural: 'km',
    weightLossPerWeek: 0.3,
    relatedSlugs: ['walk-10000-steps', 'weight-lifting', 'eat-more-protein', 'sleep-8-hours'],
    faqs: [
      { question: 'Is running 5K every single day safe for knees and joints?', answer: 'For conditioned runners with proper biomechanics and footwear, running 5K daily is generally safe. However, novices should introduce rest days or low-impact cross-training (cycling, swimming) to avoid patellofemoral pain syndrome and shin splints.' },
      { question: 'How much does daily running improve resting heart rate and VO2 max?', answer: 'Consistent aerobic running expands cardiac stroke volume, typically lowering resting heart rate from 70–80 bpm down to 45–55 bpm over 12 months while boosting VO2 max by 15% to 25%.' },
      { question: 'What is the optimal pacing strategy for daily runs?', answer: 'Follow the 80/20 rule of endurance training: 80% of daily runs should be conducted at an easy conversational aerobic pace (Zone 2), reserving higher intensity intervals for only 1 or 2 sessions per week.' },
      { question: 'How many calories does a 5K run burn for an average adult?', answer: 'A 5K run burns approximately 300 to 450 calories depending on body weight, running efficiency, and terrain incline.' },
      { question: 'What nutrition is required to support daily running volume?', answer: 'Adequate complex carbohydrates (3–5g per kg of bodyweight) replenish depleted glycogen stores, while 1.4–1.8g of protein per kg facilitates muscle myofibrillar repair.' },
    ],
  }),

  createHealthSim({
    slug: 'drink-water',
    title: 'What If I Drink 3L of Water Daily?',
    desc: 'The cellular, cognitive, and metabolic benefits of optimal daily hydration.',
    explanation: 'Water constitutes approximately 60% of adult body mass. Ingesting 3 liters of water daily supports renal glomerular filtration, optimizes skin barrier hydration, prevents tension headaches, and enhances cognitive processing speed.',
    scenarioType: 'hydration',
    cals: 0,
    healthImp: 15,
    moneySaved: 0,
    unitPerDay: 3,
    unitLabel: 'Liter',
    unitPlural: 'Liters',
    relatedSlugs: ['sleep-8-hours', 'intermittent-fasting', 'walk-10000-steps', 'cut-sugar'],
    faqs: [
      { question: 'How does mild dehydration impact brain performance?', answer: 'Clinical studies show that fluid deficits as small as 1% to 2% of body mass impair working memory, concentration, mood, and subjective alertness while dramatically increasing headache frequency.' },
      { question: 'Does drinking water before meals assist in weight management?', answer: 'Yes. Ingesting 500ml of water 30 minutes before main meals expands stomach volume, triggering satiety mechanoreceptors and reducing spontaneous meal calorie intake by roughly 13%.' },
      { question: 'Can drinking too much water cause hyponatremia?', answer: 'Consuming water faster than the kidneys can excrete it (roughly 0.8 to 1.0 liter per hour) can dilute serum sodium levels. Spacing 3 liters evenly throughout waking hours eliminates this risk.' },
      { question: 'Do coffee, tea, and seltzer count toward daily hydration totals?', answer: 'Yes. Contrary to popular myth, moderate caffeinated beverages (up to 400mg caffeine) contribute net positive hydration according to the National Academies of Sciences.' },
      { question: 'What are the indicators of optimal daily hydration?', answer: 'Light straw-colored or pale yellow urine is the gold standard indicator. Dark amber urine signals fluid restriction, while completely clear urine across all voids indicates over-hydration.' },
    ],
  }),

  createHealthSim({
    slug: 'sleep-8-hours',
    title: 'What If I Sleep 8 Hours Every Night?',
    desc: 'The restorative neurological, endocrine, and immunological compounding of 8 hours of sleep.',
    explanation: 'Sleep is not passive downtime—it is an active metabolic maintenance state. Eight hours of consolidated sleep enables glymphatic waste clearance from brain tissue, pulsatile human growth hormone release, and testosterone synthesis.',
    scenarioType: 'sleep',
    cals: 0,
    healthImp: 35,
    moneySaved: 0,
    unitPerDay: 8,
    unitLabel: 'Hour',
    unitPlural: 'Hours',
    relatedSlugs: ['no-screens-before-bed', 'meditate-daily', 'drink-water', 'walk-10000-steps'],
    faqs: [
      { question: 'What is the Glymphatic System and why does sleep trigger it?', answer: 'During slow-wave deep sleep, interstitial space in brain tissue expands by 60%, allowing cerebrospinal fluid to flush out metabolic waste products, including amyloid-beta and tau proteins associated with neurodegeneration.' },
      { question: 'How does chronic sleep deprivation (under 6 hours) impact hunger hormones?', answer: 'Sleeping under 6 hours lowers leptin (the satiety hormone) by 18% and elevates ghrelin (the hunger hormone) by 28%, causing cravings for refined carbohydrates and a 300–500 surplus calorie intake daily.' },
      { question: 'Can lost weekday sleep be recovered by sleeping in on weekends?', answer: 'No. Irregular weekend sleep schedules induce "social jetlag," disrupting master circadian clock genes in the suprachiasmatic nucleus and failing to reverse metabolic dysregulation.' },
      { question: 'What is the optimal bedroom environment for deep sleep architecture?', answer: 'Sleep clinicians recommend maintaining a cool ambient temperature (65°F to 68°F / 18°C to 20°C), absolute darkness via blackout shades, and zero ambient blue light.' },
      { question: 'How does 8 hours of sleep affect athletic performance and recovery?', answer: 'Stanford research on collegiate athletes found that extending sleep to 8–10 hours improved sprint times, shooting accuracy, reaction times, and reduced injury incidence by over 40%.' },
    ],
  }),

  createHealthSim({
    slug: 'intermittent-fasting',
    title: 'What If I Do 16/8 Intermittent Fasting?',
    desc: 'Calculate metabolic flexibility, cellular autophagy, and fat loss from a 16-hour daily fast.',
    explanation: 'The 16/8 time-restricted feeding protocol consolidates daily caloric intake into an 8-hour window. This extended fasting period lowers basal insulin, triggers cellular autophagy, and accelerates hepatic lipid oxidation.',
    scenarioType: 'diet',
    cals: 250,
    healthImp: 25,
    moneySaved: 0,
    unitPerDay: 16,
    unitLabel: 'Hour Fasted',
    unitPlural: 'Hours Fasted',
    weightLossPerWeek: 0.25,
    relatedSlugs: ['cut-sugar', 'walk-10000-steps', 'eat-more-protein', 'drink-water'],
    faqs: [
      { question: 'What is cellular autophagy and when does fasting activate it?', answer: 'Autophagy is an evolutionary recycling mechanism where cells degrade damaged organelles and misfolded proteins. In humans, autophagy markers begin rising around 14 to 16 hours into a fast and peak after 24 hours.' },
      { question: 'Does intermittent fasting slow down resting metabolic rate?', answer: 'No. Short-term fasting (up to 48 hours) actually increases circulating epinephrine and norepinephrine, maintaining or slightly increasing resting metabolic rate while preserving lean mass.' },
      { question: 'What beverages break a fast during the 16-hour fasting window?', answer: 'Any beverage containing calories (milk, creamers, fruit juice, sugary sodas) triggers an insulin response and halts fasting. Black coffee, unsweetened green/black tea, and plain water do not break a fast.' },
      { question: 'Is intermittent fasting equally effective for men and women?', answer: 'While both sexes benefit from improved insulin sensitivity, women can be more sensitive to hormonal fluctuations. Many women find a 14/10 or 15/9 feeding window more sustainable than rigid 16/8 schedules.' },
      { question: 'How does fasting compare to standard continuous calorie restriction for fat loss?', answer: 'Clinical trials demonstrate comparable weight loss outcomes between both approaches. The advantage of intermittent fasting lies in behavioral simplicity: eliminating breakfast often eliminates 300 to 500 daily calories effortlessly.' },
    ],
  }),

  createHealthSim({
    slug: 'weight-lifting',
    title: 'What If I Lift Weights 4x a Week?',
    desc: 'The multi-year impact of progressive resistance training on muscle mass, bone density, and metabolism.',
    explanation: 'Resistance training stimulates myofibrillar hypertrophy, triggers mechanical bone remodeling to prevent osteoporosis, and increases resting metabolic rate by adding metabolically active lean tissue.',
    scenarioType: 'exercise',
    cals: 300,
    healthImp: 30,
    moneySaved: 0,
    unitPerDay: 1,
    unitLabel: 'Session',
    unitPlural: 'Sessions',
    weightLossPerWeek: 0.1,
    relatedSlugs: ['eat-more-protein', 'sleep-8-hours', 'stretching', 'run-5k-daily'],
    faqs: [
      { question: 'How many pounds of lean muscle can a natural trainee realistically gain in year 1?', answer: 'Following the Lyle McDonald model, a dedicated natural trainee can gain roughly 1.5 to 2.0 lbs (0.7–0.9 kg) of muscle per month in Year 1 (approx. 20–25 lbs total), with gains halving in subsequent years.' },
      { question: 'How does lifting weights prevent age-related sarcopenia and bone loss?', answer: 'Beginning at age 30, sedentary individuals lose 3% to 5% of muscle mass per decade. Heavy compound lifting applies tensile force across bones, signaling osteoblasts to increase bone mineral density.' },
      { question: 'What are the most effective compound lifts for a 4-day workout split?', answer: 'An Upper/Lower split built around foundational multi-joint movements: barbell squats, conventional deadlifts, bench presses, overhead presses, and weighted pull-ups or barbell rows.' },
      { question: 'Does lifting weights burn calories only during the workout session?', answer: 'No. High-intensity resistance training creates Excess Post-Exercise Oxygen Consumption (EPOC), elevating caloric burn for up to 24–48 hours post-workout while building metabolically demanding muscle tissue.' },
      { question: 'How much rest between sets is scientifically optimal for muscle growth?', answer: 'Meta-analyses by Dr. Brad Schoenfeld demonstrate that 2 to 3 minutes of rest between compound sets produces superior hypertrophy and strength compared to short 30-to-60-second rests by allowing maximal motor unit recruitment.' },
    ],
  }),

  createHealthSim({
    slug: 'yoga-daily',
    title: 'What If I Do Yoga Every Morning?',
    desc: 'Evaluate fascial flexibility, vagus nerve activation, and spinal decompression from daily yoga.',
    explanation: 'A daily 20 to 30-minute morning yoga practice stimulates the parasympathetic nervous system, improves synovial fluid circulation in joints, realigns posture, and reduces circulating serum cortisol.',
    scenarioType: 'mindfulness',
    cals: 150,
    healthImp: 20,
    moneySaved: 0,
    unitPerDay: 1,
    unitLabel: 'Session',
    unitPlural: 'Sessions',
    relatedSlugs: ['meditate-daily', 'stretching', 'walk-10000-steps', 'sleep-8-hours'],
    faqs: [
      { question: 'How does yoga stimulate the vagus nerve and downregulate stress?', answer: 'Pranayama (yogic breathing) and inverted postures mechanically stimulate the carotid sinus baroreceptors, increasing vagal tone, slowing heart rate, and shifting autonomic balance from sympathetic fight-or-flight into parasympathetic rest-and-digest.' },
      { question: 'Can morning yoga alleviate chronic lower back pain?', answer: 'Yes. Controlled trials show that gentle spinal extension and flexion (Cat-Cow, Child\'s Pose, Cobra) hydrates lumbar intervertebral discs and strengthens deep stabilizing multifidus musculature.' },
      { question: 'What is the difference between Vinyasa, Hatha, and Yin yoga styles?', answer: 'Vinyasa links breath to continuous athletic movement; Hatha focuses on static posture alignment and isometric strength; Yin involves holding passive floor poses for 3 to 5 minutes to remodel deep connective fascia.' },
      { question: 'Does daily yoga count as legitimate cardiovascular exercise?', answer: 'Vigorous styles like Ashtanga and Power Vinyasa elevate heart rates into Zone 1 and Zone 2 aerobic zones, though pairing yoga with dedicated brisk walking or running provides comprehensive cardiovascular conditioning.' },
      { question: 'How quickly do joint mobility and hamstring flexibility improve?', answer: 'With consistent daily practice, noticeable improvements in thoracic spine rotation and hamstring flexibility manifest within 3 to 4 weeks as nervous system stretch tolerance expands.' },
    ],
  }),

  createHealthSim({
    slug: 'cut-sugar',
    title: 'What If I Cut Out Added Sugar?',
    desc: 'The biological turnaround of eliminating added sucrose and high-fructose corn syrup from your diet.',
    explanation: 'Added dietary sugars overload hepatic fructose metabolism, driving visceral adiposity and systemic low-grade inflammation. Eliminating added sugars normalizes fasting insulin, clears liver steatosis, and prevents energy crashes.',
    scenarioType: 'diet',
    cals: 300,
    healthImp: 35,
    moneySaved: 100,
    unitPerDay: 50,
    unitLabel: 'Gram',
    unitPlural: 'Grams',
    weightLossPerWeek: 0.3,
    relatedSlugs: ['intermittent-fasting', 'eat-more-protein', 'drink-water', 'home-cooked-meals'],
    faqs: [
      { question: 'What happens to liver fat when fructose intake is eliminated?', answer: 'Dietary fructose is metabolized almost exclusively by the liver into triglycerides (de novo lipogenesis). Studies show that eliminating added fructose reduces intrahepatic liver fat by 20% to 30% in as little as 10 days.' },
      { question: 'Does cutting sugar eliminate afternoon energy slumps?', answer: 'Yes. High-sugar meals cause rapid blood glucose spikes followed by reactive hypoglycemia as insulin surges. Removing added sugars keeps blood sugar stable, providing steady, all-day mental focus.' },
      { question: 'What withdrawal symptoms occur during the first week of sugar cessation?', answer: 'Because sugar triggers dopamine release in the nucleus accumbens similar to addictive substances, people frequently experience mild headaches, lethargy, and intense cravings for 3 to 7 days before taste bud sensitivity resets.' },
      { question: 'Are natural sugars in whole fruits harmful like added sugars?', answer: 'No. Whole fruits contain intrinsic cellular fructose packaged with dietary fiber, water, polyphenols, and micronutrients that slow digestive transit and prevent insulin spikes.' },
      { question: 'How does eliminating added sugar benefit skin and collagen integrity?', answer: 'Excess circulating glucose binds to collagen and elastin fibers via Advanced Glycation End-products (AGEs), making skin brittle and prone to premature aging. Quitting sugar preserves cellular skin elasticity.' },
    ],
  }),

  createHealthSim({
    slug: 'eat-more-protein',
    title: 'What If I Eat 150g of Protein Daily?',
    desc: 'Model muscle protein synthesis, metabolic thermogenesis, and appetite satiety with high-protein intake.',
    explanation: 'Protein possesses the highest Thermic Effect of Food (TEF) of all macronutrients (20–30% of calories burned in digestion). Reaching 150g daily sustains muscle protein synthesis, suppresses hunger hormones, and protects lean mass during caloric deficits.',
    scenarioType: 'diet',
    cals: 0,
    healthImp: 20,
    moneySaved: -50,
    unitPerDay: 150,
    unitLabel: 'Gram',
    unitPlural: 'Grams',
    relatedSlugs: ['weight-lifting', 'cut-sugar', 'intermittent-fasting', 'home-cooked-meals'],
    faqs: [
      { question: 'What is the scientifically validated protein requirement for active individuals?', answer: 'While the RDA is a bare minimum of 0.8g/kg to prevent deficiency, the International Society of Sports Nutrition (ISSN) recommends 1.6 to 2.2g of protein per kilogram of body mass (approx. 0.7–1.0g per pound) for optimal body composition.' },
      { question: 'What is the Thermic Effect of Food (TEF) and why does protein burn more calories?', answer: 'TEF represents the metabolic cost of digesting and processing nutrients. Protein requires 20% to 30% of its usable energy just to break peptide bonds, compared to 5%–10% for carbohydrates and 0%–3% for dietary fats.' },
      { question: 'Does a high-protein diet damage healthy kidneys?', answer: 'Decades of clinical research, including systematic reviews by Dr. Stuart Phillips, confirm that high protein intakes up to 2.8g/kg cause zero adverse effects on renal glomerular filtration rates in individuals with healthy kidneys.' },
      { question: 'What is the leucine threshold for triggering Muscle Protein Synthesis (MPS)?', answer: 'Each meal should contain approximately 2.5 to 3.0 grams of the essential branched-chain amino acid leucine (found in ~30–40g of high-quality protein) to fully trigger the mTOR pathway for muscle synthesis.' },
      { question: 'What are the most cost-effective whole food sources to reach 150g daily?', answer: 'Chicken breast, eggs, canned tuna, cottage cheese, Greek yogurt, edamame, lentils, and whey protein isolate provide exceptional protein density at minimal cost per gram.' },
    ],
  }),

  createHealthSim({
    slug: 'meditate-daily',
    title: 'What If I Meditate for 20 Minutes Daily?',
    desc: 'The neuroplastic structural alterations and cortisol reduction of daily mindfulness practice.',
    explanation: 'Consistent daily meditation alters physical brain architecture: MRI neuroimaging demonstrates increased gray matter density in the hippocampus (learning and memory) and reduced volumetric size and reactivity in the amygdala (fear and stress response).',
    scenarioType: 'mindfulness',
    cals: 0,
    healthImp: 25,
    moneySaved: 0,
    unitPerDay: 20,
    unitLabel: 'Minute',
    unitPlural: 'Minutes',
    relatedSlugs: ['sleep-8-hours', 'yoga-daily', 'no-screens-before-bed', 'walk-10000-steps'],
    faqs: [
      { question: 'What structural brain changes were documented in Harvard neuroimaging studies?', answer: 'In Dr. Sara Lazar\'s landmark Harvard neuroimaging trial, participants engaging in 8 weeks of daily mindfulness showed measurable cortical thickening in the hippocampus and temporoparietal junction, with concurrent shrinkage of the amygdala.' },
      { question: 'How does daily meditation reduce systemic inflammation and cortisol?', answer: 'Mindfulness practice downregulates NF-kB (the master genetic transcription factor for inflammatory cytokines) and suppresses the hypothalamic-pituitary-adrenal (HPA) axis, lowering serum cortisol levels.' },
      { question: 'What is the Default Mode Network (DMN) and how does meditation quiet it?', answer: 'The DMN is the neural network responsible for mind-wandering, rumination, and anxiety about the past or future. Meditation trains the anterior cingulate cortex to rapidly disengage the DMN, cultivating sustained present-moment focus.' },
      { question: 'What is the difference between Vipassana, Samatha, and Non-Sleep Deep Rest (NSDR)?', answer: 'Samatha develops single-pointed concentration on breath; Vipassana cultivates open awareness and non-judgmental observation of sensations; NSDR (Yoga Nidra) deliberately restores cognitive dopamine baselines through guided somatic relaxation.' },
      { question: 'What should someone do when their mind refuses to stop thinking during meditation?', answer: 'Mind-wandering is not a failure—it is the exercise itself. The moment you notice your mind has wandered and gently return attention to the breath represents a "rep" of cognitive neuroplastic training.' },
    ],
  }),

  createHealthSim({
    slug: 'home-cooked-meals',
    title: 'What If I Stop Eating Out and Cook at Home?',
    desc: 'The combined nutritional optimization and financial compounding of cooking at home.',
    explanation: 'Restaurant and takeout meals contain on average 60% more sodium, excessive refined seed oils, and 200–400 hidden calories per meal compared to home-prepared food. Cooking at home provides total nutritional mastery while saving thousands of dollars annually.',
    scenarioType: 'habit_cessation',
    cals: 500,
    healthImp: 25,
    moneySaved: 500,
    unitPerDay: 1,
    unitLabel: 'Meal',
    unitPlural: 'Meals',
    weightLossPerWeek: 0.25,
    relatedSlugs: ['cut-sugar', 'eat-more-protein', 'quit-alcohol', 'delay-gratification'],
    faqs: [
      { question: 'How many hidden calories are typically in restaurant meals?', answer: 'A Tufts University study analyzing restaurant menu items found that 92% of sit-down meals exceed the recommended calorie intake for an entire meal, often adding 300 to 500 calories through cooking butter, heavy cream, and refined dressings.' },
      { question: 'How much money does a typical household save by preparing meals at home?', answer: 'Eating out costs on average $15 to $35 per meal, whereas preparing a nutrient-dense home-cooked meal costs $3 to $6. Replacing 15 restaurant meals per month saves $2,000 to $5,000 annually per person.' },
      { question: 'What are the health risks of industrial cooking oils used in commercial fryers?', answer: 'Commercial kitchens repeatedly reheat refined polyunsaturated vegetable oils (soybean, corn, canola), generating toxic lipid oxidation products such as cyclic hydrocarbons and aldehydes that drive endothelial dysfunction.' },
      { question: 'How can meal prepping save time during demanding workweeks?', answer: 'Batch cooking whole grains, lean proteins, and roasted vegetables in two 90-minute Sunday/Wednesday sessions provides ready-to-eat balanced meals all week with minimal daily clean-up.' },
      { question: 'Does home cooking result in sustainable long-term fat loss?', answer: 'Yes. Epidemiological studies from Cambridge University found that individuals who consume home-cooked meals 5+ times weekly have a 28% lower risk of overweight and 24% lower risk of excess body fat compared to frequent restaurant diners.' },
    ],
  }),

  createHealthSim({
    slug: 'quit-alcohol',
    title: 'What If I Quit Drinking Alcohol?',
    desc: 'The profound physiological reversal of eliminating alcohol on liver function, deep sleep, and wallet.',
    explanation: 'Alcohol is a systemic neurotoxin and hepatic carcinogen. Abstaining from alcohol restores natural deep REM sleep cycles, reverses fatty liver steatosis, lowers blood pressure, and saves substantial disposable income.',
    scenarioType: 'habit_cessation',
    cals: 300,
    healthImp: 35,
    moneySaved: 300,
    unitPerDay: 2,
    unitLabel: 'Drink',
    unitPlural: 'Drinks',
    weightLossPerWeek: 0.15,
    relatedSlugs: ['quit-smoking', 'sleep-8-hours', 'delay-gratification', 'cut-sugar'],
    faqs: [
      { question: 'How quickly does the liver reverse steatosis (fatty liver) after quitting?', answer: 'Remarkably, within 2 to 4 weeks of complete sobriety, elevated liver enzymes (ALT and AST) plummet, hepatic oxidative stress diminishes, and fatty deposits inside liver tissue begin clearing.' },
      { question: 'Why does alcohol destroy sleep architecture even if it helps you fall asleep?', answer: 'While ethanol acts as a GABA agonist helping you pass out, its subsequent hepatic breakdown into acetaldehyde causes midnight sympathetic arousal, fragmenting sleep and suppressing up to 80% of critical REM sleep.' },
      { question: 'How many calories are eliminated by quitting alcohol?', answer: 'Each gram of pure alcohol contains 7 empty calories. A regular weekend drinking routine (4–6 drinks plus associated late-night junk food) easily contributes 1,500 to 2,500 surplus calories per week.' },
      { question: 'How does alcohol impact testosterone and estrogen balance?', answer: 'Alcohol impairs Leydig cell function in the testes, inhibits luteinizing hormone, and upregulates the aromatase enzyme that converts testosterone into estrogen, blunting muscle recovery and metabolic rate.' },
      { question: 'How much money does giving up social drinking save over 5 years?', answer: 'Spending $50 to $100 weekly on craft beer, cocktails, and dining markups totals $2,600 to $5,200 annually. Over 5 years invested into an equity index fund at 10%, quitting alcohol generates over $20,000 in wealth.' },
    ],
  }),

  createHealthSim({
    slug: 'cycle-to-work',
    title: 'What If I Cycle to Work?',
    desc: 'Evaluate the dual cardiovascular benefits, calorie burn, and fuel savings of an active bike commute.',
    explanation: 'Swapping an automobile commute for a bicycle integrates structured aerobic conditioning into daily travel. Daily cycling lowers cardiovascular disease risk by 46%, burns 300–600 calories, and eliminates gasoline, parking, and transit fares.',
    scenarioType: 'exercise',
    cals: 400,
    healthImp: 25,
    moneySaved: 150,
    unitPerDay: 10,
    unitLabel: 'km',
    unitPlural: 'km',
    weightLossPerWeek: 0.2,
    relatedSlugs: ['walk-10000-steps', 'stand-at-work', 'run-5k-daily', 'quit-smoking'],
    faqs: [
      { question: 'What did the landmark BMJ 5-year commuter study find about cycling to work?', answer: 'A 5-year British Medical Journal study of 263,000 commuters revealed that cycling to work was associated with a 45% lower risk of developing cancer and a 46% lower risk of cardiovascular disease compared to passive driving.' },
      { question: 'How much money is saved on vehicle wear, fuel, and parking by commuting by bike?', answer: 'According to AAA, operating an average passenger vehicle costs roughly $0.65 to $0.75 per mile. A 10-mile round-trip bike commute saves $1,500 to $2,500 annually in fuel, maintenance, and parking expenses.' },
      { question: 'Is cycling easier on joints than running?', answer: 'Yes. Cycling is a non-weight-bearing, closed-kinetic-chain movement that provides intense cardiovascular stimulation without the high ground reaction impact forces that stress knees, ankles, and spinal discs during running.' },
      { question: 'How does daily commuting impact mental well-being compared to driving in traffic?', answer: 'Commuter surveys show that active cyclists report the highest commute satisfaction and lowest perceived stress levels compared to public transit riders and drivers trapped in gridlock.' },
      { question: 'What essential safety equipment is needed for year-round urban cycling?', answer: 'A high-visibility MIPS-certified helmet, high-lumen front and rear flashing LED lights, fenders for wet weather, puncture-resistant tires, and a hardened U-lock.' },
    ],
  }),

  createHealthSim({
    slug: 'stand-at-work',
    title: 'What If I Use a Standing Desk at Work?',
    desc: 'The metabolic, postural, and energy benefits of alternating sitting with standing.',
    explanation: 'Prolonged sitting downregulates lipoprotein lipase (LPL), an essential enzyme that clears blood lipids and burns fats. Using a standing desk for 3 to 4 hours daily engages postural stabilizers, increases energy expenditure, and relieves lumbar spinal compression.',
    scenarioType: 'exercise',
    cals: 120,
    healthImp: 15,
    moneySaved: 0,
    unitPerDay: 4,
    unitLabel: 'Hour',
    unitPlural: 'Hours',
    weightLossPerWeek: 0.05,
    relatedSlugs: ['walk-10000-steps', 'stretching', 'sleep-8-hours', 'cycle-to-work'],
    faqs: [
      { question: 'How many extra calories does standing burn compared to sitting?', answer: 'Standing burns approximately 30% to 50% more calories than sitting (roughly 100 to 130 extra calories per 4-hour work session). Over a work year, this equals roughly 25,000 additional calories expended.' },
      { question: 'What is the ideal ratio of sitting to standing during an 8-hour workday?', answer: 'Ergonomists recommend the 20-8-2 formula developed by Cornell University: for every 30 minutes, sit for 20 minutes, stand for 8 minutes, and move or stretch for 2 minutes.' },
      { question: 'Can standing all day cause foot fatigue or varicose veins?', answer: 'Yes. Static prolonged standing without movement can lead to venous pooling in lower extremities. Using an anti-fatigue balance mat and shifting weight dynamically prevents discomfort.' },
      { question: 'How does standing after lunch impact blood sugar levels?', answer: 'A study published in the European Journal of Preventive Cardiology demonstrated that standing for 180 minutes after lunch reduced the blood glucose excursion by 43% compared to sitting for the same period.' },
      { question: 'What is the correct ergonomic height for a standing desk and monitors?', answer: 'Your elbows should form a 90-degree angle when resting on the keyboard, and the top third of your computer screen should be positioned directly at eye level to prevent cervical neck flexion.' },
    ],
  }),

  createHealthSim({
    slug: 'cold-showers',
    title: 'What If I Take Cold Showers Daily?',
    desc: 'Explore norepinephrine surges, brown fat thermogenesis, and mental grit from cold water exposure.',
    explanation: 'Immersing in cold water (below 60°F / 15°C) stimulates peripheral cold thermoreceptors, triggering a rapid 250% increase in circulating norepinephrine and activating metabolically active Brown Adipose Tissue (BAT).',
    scenarioType: 'habit_cessation',
    cals: 50,
    healthImp: 15,
    moneySaved: 0,
    unitPerDay: 1,
    unitLabel: 'Shower',
    unitPlural: 'Showers',
    relatedSlugs: ['walk-10000-steps', 'meditate-daily', 'sleep-8-hours', 'intermittent-fasting'],
    faqs: [
      { question: 'What neurochemical release occurs during cold exposure?', answer: 'Research from Dr. Rhonda Patrick and the European Journal of Applied Physiology reveals that cold exposure triggers an immediate and sustained 200% to 300% surge in norepinephrine, boosting focus, mood, and perceived energy for hours.' },
      { question: 'What is Brown Adipose Tissue (BAT) and how does cold activate it?', answer: 'Unlike white fat which stores excess energy, brown fat is packed with mitochondria expressing UCP1 (thermogenin). Cold exposure stimulates BAT to burn glucose and fatty acids to produce body heat.' },
      { question: 'How long should a cold shower last to obtain biological benefits?', answer: 'Clinical studies show that 2 to 3 minutes of cold water exposure at the conclusion of a shower provides the bulk of neuroendocrine and dopamine stimulation without hypothermic distress.' },
      { question: 'Does cold water immersion blunt muscle hypertrophy after weight lifting?', answer: 'Yes, if done via full ice baths immediately post-workout. Cold water baths blunt the inflammatory signaling cascade required for muscle protein synthesis. Cold showers are best separated by 4+ hours from lifting.' },
      { question: 'Can daily cold showers boost immune system resilience?', answer: 'A Dutch clinical study of over 3,000 workers revealed that ending daily showers with 30–90 seconds of cold water resulted in a 29% reduction in self-reported sickness absence from work.' },
    ],
  }),

  createHealthSim({
    slug: 'plant-based-diet',
    title: 'What If I Eat a Whole Food Plant-Based Diet?',
    desc: 'The cardiovascular, microbiome, and longevity advantages of plant-centric nutrition.',
    explanation: 'A whole-food, plant-predominant dietary pattern provides abundant prebiotic soluble fibers, polyphenols, and zero dietary cholesterol. This shifts the gut microbiome toward short-chain fatty acid (SCFA) production and lowers atherogenic ApoB lipoproteins.',
    scenarioType: 'diet',
    cals: 150,
    healthImp: 25,
    moneySaved: 50,
    unitPerDay: 1,
    unitLabel: 'Day',
    unitPlural: 'Days',
    weightLossPerWeek: 0.15,
    relatedSlugs: ['cut-sugar', 'eat-more-protein', 'intermittent-fasting', 'home-cooked-meals'],
    faqs: [
      { question: 'How does a whole-food plant-based diet lower LDL cholesterol?', answer: 'Soluble dietary fibers (such as beta-glucan from oats and legumes) bind to bile acids in the intestine, forcing the liver to clear circulating LDL particles to synthesize new bile, lowering LDL-C by 15% to 30%.' },
      { question: 'What essential nutrients must be supplemented on a 100% plant-based diet?', answer: 'Vitamin B12 is mandatory because it is synthesized solely by soil microorganisms. In addition, checking Vitamin D3, Omega-3 fatty acids (algal EPA/DHA), and iodine levels is clinically advised.' },
      { question: 'How does plant variety influence gut microbiome diversity?', answer: 'The American Gut Project showed that individuals consuming 30 or more distinct plant species weekly possess significantly more diverse gut microbiomes and lower antimicrobial resistance markers.' },
      { question: 'Can athletes build elite muscle mass and strength on a plant-based diet?', answer: 'Yes. Controlled trials show that when total daily protein (1.6–2.0g/kg) and leucine thresholds are met via soy, pea, and whole grain combinations, muscle hypertrophy matches omnivorous diets.' },
      { question: 'What is the environmental footprint reduction of switching to plant-based meals?', answer: 'An Oxford University comprehensive study found that adopting a plant-rich diet reduces dietary greenhouse gas emissions and agricultural land use by up to 73%.' },
    ],
  }),

  createHealthSim({
    slug: 'stretching',
    title: 'What If I Stretch for 10 Minutes Daily?',
    desc: 'The fascial remodeling, mobility expansion, and injury prevention of daily stretching.',
    explanation: 'Daily mobility and stretching expands nervous system stretch tolerance, lengthens hypertonic postural muscles (hip flexors, pectoral muscles), and enhances joint capsule range of motion.',
    scenarioType: 'exercise',
    cals: 50,
    healthImp: 15,
    moneySaved: 0,
    unitPerDay: 10,
    unitLabel: 'Minute',
    unitPlural: 'Minutes',
    relatedSlugs: ['yoga-daily', 'stand-at-work', 'walk-10000-steps', 'sleep-8-hours'],
    faqs: [
      { question: 'When is dynamic stretching preferred over static stretching?', answer: 'Dynamic stretching (controlled swings, lunges) is best pre-workout to lubricate joints and raise core temperature without diminishing peak muscle force. Static stretching (holding 30s+) is ideal post-workout.' },
      { question: 'How does stretching counteract prolonged desk sitting?', answer: 'Sitting shortens the psoas and iliacus hip flexors while inactivating gluteal stabilizers. Daily hip flexor and hamstring stretches realign the pelvis and relieve anterior pelvic tilt.' },
      { question: 'How long should a static stretch be held to remodel connective tissue?', answer: 'Biomechanics research indicates holding a static stretch between 30 and 60 seconds allows the protective Golgi Tendon Organ (GTO) reflex to trigger, relaxing muscle spindles safely.' },
      { question: 'Does daily stretching prevent tendon and muscle strain injuries?', answer: 'Yes. Maintaining adequate compliance across muscular-tendon units improves load dispersion during abrupt movements, significantly reducing hamstring and calf tear incidence.' },
      { question: 'Can stretching improve blood circulation and vascular endothelial function?', answer: 'Yes. Research published in the Journal of Physiology demonstrated that 12 weeks of passive stretching improved arterial stiffness, vascular dilation, and lowered resting blood pressure.' },
    ],
  }),

  createHealthSim({
    slug: 'no-screens-before-bed',
    title: 'What If I Stop Looking at Screens 1 Hour Before Bed?',
    desc: 'Restore natural melatonin synthesis, sleep latency, and REM architecture by unplugging at night.',
    explanation: 'Digital screens emit concentrated 460–480nm blue photons that stimulate melanopsin-expressing retinal ganglion cells. Removing screens 60 minutes prior to sleep allows natural pineal melatonin secretion and cuts sleep onset latency.',
    scenarioType: 'sleep',
    cals: 0,
    healthImp: 25,
    moneySaved: 0,
    unitPerDay: 1,
    unitLabel: 'Hour',
    unitPlural: 'Hours',
    relatedSlugs: ['sleep-8-hours', 'meditate-daily', 'drink-water', 'yoga-daily'],
    faqs: [
      { question: 'How does blue light specifically suppress pineal melatonin synthesis?', answer: 'Short-wavelength blue light directly signals the suprachiasmatic nucleus (SCN) that it is daytime, delaying pineal gland melatonin secretion by up to 90 minutes and shifting the circadian phase.' },
      { question: 'What is Sleep Onset Latency and how does eliminating screens reduce it?', answer: 'Sleep Onset Latency is the time it takes to transition from full wakefulness to light sleep. Eliminating screens reduces latency from 45+ restless minutes down to 10–15 restorative minutes.' },
      { question: 'Do "Night Mode" filters or blue-light blocking glasses solve the issue completely?', answer: 'While amber blue-blocking lenses attenuate melanopic lux, digital content still generates psychological dopamine arousal and cognitive stimulation. Behavioral disconnection remains superior.' },
      { question: 'What alternative wind-down routines are clinically recommended for the final hour?', answer: 'Reading physical fiction books under dim warm incandescent light, journaling, light stretching, or listening to calm audiobooks in a darkened room.' },
      { question: 'How does improved sleep onset impact next-day cognitive performance?', answer: 'Consistent circadian sleep onset delivers uninterrupted Stage 3 slow-wave sleep and REM cycles, boosting executive function, emotional regulation, and working memory speed by 20% to 30%.' },
    ],
  }),

  createHealthSim({
    slug: 'take-vitamins',
    title: 'What If I Take Targeted Daily Supplements?',
    desc: 'The cellular optimization and biomarker improvements of evidence-based daily supplementation.',
    explanation: 'While whole foods provide the baseline, targeted micronutrient supplementation (Vitamin D3/K2, Magnesium glycinate, Omega-3 EPA/DHA) corrects widespread clinical deficiencies and supports enzymatic cellular machinery.',
    scenarioType: 'diet',
    cals: 0,
    healthImp: 15,
    moneySaved: -20,
    unitPerDay: 1,
    unitLabel: 'Dose',
    unitPlural: 'Doses',
    relatedSlugs: ['drink-water', 'sleep-8-hours', 'eat-more-protein', 'intermittent-fasting'],
    faqs: [
      { question: 'Why is Vitamin D3 deficiency widespread even in sunny climates?', answer: 'Modern indoor work environments, sunscreen usage, and higher latitude living prevent adequate solar UV-B radiation from synthesizing cholecalciferol in skin. Over 40% of global adults test clinically deficient.' },
      { question: 'Why should Vitamin D3 always be taken alongside Vitamin K2?', answer: 'Vitamin D3 enhances intestinal calcium absorption, while Vitamin K2 (menaquinone-7) activates osteocalcin and Matrix Gla Protein (MGP) to ensure calcium deposits in bones rather than arterial walls.' },
      { question: 'What form of magnesium is best for sleep, recovery, and anxiety?', answer: 'Magnesium glycinate is chelated with the inhibitory neurotransmitter glycine, providing superior gastrointestinal absorption without laxative side effects while promoting nervous system relaxation.' },
      { question: 'What is the optimal dietary ratio of Omega-3 to Omega-6 fatty acids?', answer: 'Modern diets often reach an inflammatory 1:20 ratio of Omega-3 to Omega-6. Supplementing with high-potency molecularly distilled EPA/DHA helps shift the ratio toward an anti-inflammatory 1:4 benchmark.' },
      { question: 'Are multivitamins effective or is targeted supplementation better?', answer: 'Targeted supplementation guided by annual serum blood panels (testing 25-OH Vitamin D, Ferritin, B12, and RBC Magnesium) is vastly superior to generic, underdosed multivitamins.' },
    ],
  }),
];
