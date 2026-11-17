import { SimulatorConfig, InputField } from '@/types/simulator';

interface LifestyleSimOptions {
  slug: string;
  title: string;
  desc: string;
  explanation: string;
  inputs: InputField[];
  relatedSlugs?: string[];
  faqs: { question: string; answer: string }[];
}

const createLifestyleSim = (options: LifestyleSimOptions): SimulatorConfig => {
  const {
    slug,
    title,
    desc,
    explanation,
    inputs,
    relatedSlugs = [],
    faqs,
  } = options;

  return {
    slug,
    title,
    category: 'lifestyle',
    description: desc,
    explanation,
    inputs,
    engine: 'linear-projection',
    engineConfig: { type: 'time' },
    chartType: 'bar',
    chartKeys: {
      xAxis: 'year',
      lines: [
        { key: 'metric', label: 'Extra Productive Hours', color: '#0891B2' },
      ],
    },
    insights: [],
    faqs,
    relatedSlugs,
  };
};

const defaultProductivePercent: InputField = { 
  name: 'productivePercent', 
  label: '% of Reclaimed Time Used Productively', 
  type: 'slider', 
  defaultValue: 80, 
  min: 10, 
  max: 100, 
  step: 10, 
  suffixStr: '%', 
  validation: [] 
};

const defaultYears: InputField = { 
  name: 'years', 
  label: 'Years to Project', 
  type: 'slider', 
  defaultValue: 5, 
  min: 1, 
  max: 20, 
  step: 1, 
  suffixStr: ' years', 
  validation: [] 
};

export const lifestyleSimulators: SimulatorConfig[] = [
  createLifestyleSim({
    slug: 'wake-up-early',
    title: 'What If I Wake Up at 5 AM Every Day?',
    desc: 'The cumulative productivity, deep work capacity, and psychological edge of waking up early.',
    explanation: 'Waking up before standard business hours provides a 2 to 3-hour distraction-free cognitive sanctuary. Cortisol awakens the brain naturally, allowing uninterrupted focus before emails, Slack messages, and family demands begin.',
    relatedSlugs: ['sleep-8-hours', 'digital-detox', 'meditate-daily', 'no-screens-before-bed'],
    inputs: [
      { name: 'currentWakeTime', label: 'Current Wake Up Time (24h)', type: 'slider', defaultValue: 8, min: 4, max: 12, step: 0.5, suffixStr: ':00', validation: [] },
      { name: 'targetWakeTime', label: 'Target Wake Up Time (24h)', type: 'slider', defaultValue: 5, min: 4, max: 12, step: 0.5, suffixStr: ':00', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'What is the "Cortisol Awakening Response" (CAR) and how does it benefit productivity?', answer: 'Within 30 to 45 minutes of waking, the body produces a natural 50% surge in cortisol. When channeled into high-leverage intellectual work rather than scrolling phones, it powers peak analytical acuity.' },
      { question: 'Does waking up early work if bedtime is not adjusted earlier?', answer: 'No. Shifting wake time without moving bedtime induces chronic sleep restriction, elevating inflammation and degrading cognitive executive function. A 5:00 AM wake time mandates a 9:30–10:00 PM lights-out routine.' },
      { question: 'What is the "Willpower Battery" theory of morning productivity?', answer: 'Decision fatigue accumulates with every decision made throughout the day. Early morning hours offer a fully charged prefrontal cortex with zero cognitive depletion from daily friction.' },
      { question: 'How can night owls transition to early morning waking without burnout?', answer: 'Shift your wake-up time incrementally by 15 minutes every 3 days, and view bright outdoor sunlight for 10 to 15 minutes immediately upon waking to advance your master circadian pacemaker.' },
      { question: 'How many extra working weeks does 2 hours of daily morning focus provide per year?', answer: 'Two uninterrupted hours daily equals 730 hours annually—the equivalent of 18 full 40-hour work weeks of distraction-free productivity.' },
    ],
  }),

  createLifestyleSim({
    slug: 'digital-detox',
    title: 'What If I Delete Social Media Apps?',
    desc: 'Model reclaimed focus, dopamine baseline restoration, and thousands of hours saved from endless scrolling.',
    explanation: 'Social media platforms employ variable-ratio intermittent reward schedules that fragment attention spans. Deleting algorithms restores cognitive bandwidth, deep reading capacity, and frees up 2 to 4 hours of daily life.',
    relatedSlugs: ['stop-watching-tv', 'wake-up-early', 'no-screens-before-bed', 'audiobooks-on-commute'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Social Media Screen Time Saved', type: 'slider', defaultValue: 2.5, min: 0.5, max: 8, step: 0.5, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'What is "Attention Residue" and how does checking social media trigger it?', answer: 'Professor Sophie Leroy discovered that when switching tasks from work to social feeds and back, attention does not immediately follow. A cognitive "residue" impairs performance on the primary task for up to 20 minutes.' },
      { question: 'How much of an adult lifespan is spent on social media at 2.5 hours per day?', answer: 'At 2.5 hours per day, a person spends roughly 38 full days per year—or approximately 6.5 entire years of their waking adult life—staring at algorithmic smartphone feeds.' },
      { question: 'What physiological dopamine changes occur during a 30-day digital detox?', answer: 'Stanford psychiatrist Dr. Anna Lembke shows that abstaining from hyper-rewarding digital stimuli allows downregulated D2 dopamine receptors to reset, restoring pleasure in simpler offline pursuits like reading, exercise, and conversations.' },
      { question: 'How do you prevent relapsing into phone scrolling out of boredom?', answer: 'Replace digital habits with friction-free physical alternatives: keep paper books on bedside tables, buy an analog alarm clock, and charge your phone overnight outside the bedroom.' },
      { question: 'Can social media be used for business networking without getting trapped by algorithms?', answer: 'Yes. Use desktop web browsers with feed-eradicating browser extensions, schedule posts via third-party automation tools, and set strict 15-minute timers for direct messaging.' },
    ],
  }),

  createLifestyleSim({
    slug: 'commute-by-train',
    title: 'What If I Take the Train Instead of Driving?',
    desc: 'Transform stressful stop-and-go highway driving into high-value reading, writing, and work hours.',
    explanation: 'Driving in traffic demands continuous motor vigilance that drains mental reserves. Shifting to passenger commuter rail converts lost travel time into mobile office hours or uninterrupted reading.',
    relatedSlugs: ['audiobooks-on-commute', 'live-close-to-work', 'cycle-to-work', 'digital-detox'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Commute Time Reclaimed for Work/Reading', type: 'slider', defaultValue: 1.5, min: 0.5, max: 4, step: 0.5, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'How does driving in gridlock elevate blood pressure and cortisol?', answer: 'Commuter stress studies show that unpredictable highway delays trigger acute autonomic arousal, elevating heart rate, arterial stiffness, and salivary cortisol far above baseline.' },
      { question: 'What portable activities generate the highest value during a train commute?', answer: 'Clearing email inboxes before reaching the office, drafting article outlines, studying for professional certifications (CFA, coding, languages), and deep reading nonfiction books.' },
      { question: 'How do monthly train passes compare financially to total automobile ownership costs?', answer: 'According to the American Public Transportation Association (APTA), an average commuter saves over $10,000 annually by riding public transit rather than paying for auto fuel, maintenance, insurance, and parking.' },
      { question: 'How does transit commuting contribute to daily physical step targets?', answer: 'Commuters who take trains or subways walk on average 15 to 25 minutes more per day walking to and from transit hubs, contributing 2,000 to 3,500 effortless daily steps toward cardiovascular fitness.' },
      { question: 'What noise-canceling technology is recommended for working on commuter rail?', answer: 'Active Noise Cancelling (ANC) over-ear headphones attenuate low-frequency locomotive rumble by 20 to 30 decibels, protecting hearing while creating a distraction-free audio bubble.' },
    ],
  }),

  createLifestyleSim({
    slug: 'stop-watching-tv',
    title: 'What If I Stop Watching Streaming TV & Netflix?',
    desc: 'The compounding mathematical reality of trading 3 hours of nightly binge-watching for skill mastery.',
    explanation: 'Passive television and video streaming consume the largest single block of free adult leisure time. Reclaiming 3 nightly hours provides over 1,000 hours annually to build businesses, write books, or master languages.',
    relatedSlugs: ['digital-detox', 'wake-up-early', 'stop-gaming', 'audiobooks-on-commute'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily TV / Streaming Hours Reclaimed', type: 'slider', defaultValue: 2.5, min: 0.5, max: 6, step: 0.5, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'How many hours of television does the average adult consume annually?', answer: 'Nielsen audience reports reveal the average American adult watches roughly 3.5 to 4 hours of live and streaming television per day, totaling over 1,400 hours per year—the equivalent of 35 standard full-time work weeks.' },
      { question: 'How does evening television consumption disrupt sleep architecture?', answer: 'High-contrast bright light from TV screens late at night suppresses melatonin, while emotionally intense narratives (cliffhangers, thrillers) trigger autonomic hyper-arousal that impairs deep slow-wave sleep.' },
      { question: 'What high-leverage skills can be mastered in 1,000 reclaimed annual hours?', answer: 'Learning modern software development (Python, React), reaching conversational fluency in a foreign language (B2 level), or building an initial side-hustle prototype requires roughly 500 to 1,000 dedicated practice hours.' },
      { question: 'How can someone unwind after a stressful workday without television?', answer: 'Cultivate active relaxation rituals: culinary cooking, strength training, walking outdoors, playing musical instruments, or reading fiction, which lower heart rate without passive screen lethargy.' },
      { question: 'Does canceling video streaming subscriptions save significant money?', answer: 'Bundled streaming subscriptions (Netflix, Disney+, Max, Hulu, Apple TV) often total $60 to $100 monthly. Investing that cash into an index fund compounds to over $12,000 in 7 years.' },
    ],
  }),

  createLifestyleSim({
    slug: 'meal-prep',
    title: 'What If I Meal Prep on Sundays?',
    desc: 'Calculate weekly hours saved, grocery bill reductions, and nutritional consistency from batch cooking.',
    explanation: 'Daily cooking, chopping, and cleaning consumes 1.5 to 2 hours every evening. Spending 2 hours on Sunday batch-cooking nutritious meals automates weekday nutrition and eliminates decision fatigue.',
    relatedSlugs: ['home-cooked-meals', 'hire-a-cleaner', 'cut-sugar', 'eat-more-protein'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Cooking & Dishwashing Time Saved', type: 'slider', defaultValue: 1.25, min: 0.5, max: 3, step: 0.25, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'How does meal prepping eliminate weekday decision fatigue?', answer: 'Decision fatigue peaks at the end of a long workday. Having a pre-portioned, balanced meal ready in the refrigerator eliminates the cognitive friction of deciding what to eat, preventing last-minute impulsive takeout orders.' },
      { question: 'How long can cooked proteins and roasted vegetables be safely stored?', answer: 'According to USDA food safety guidelines, cooked meats, poultry, and grains remain fresh in airtight glass containers in a refrigerator at 40°F (4°C) for 3 to 4 days, or up to 3 months when frozen.' },
      { question: 'What are the best food-storage containers for long-term meal prep?', answer: 'BPA-free borosilicate glass containers with snap-lock airtight lids are the gold standard. They can transition seamlessly from freezer to microwave without chemical leaching or staining.' },
      { question: 'How much money does batch grocery shopping save on food waste?', answer: 'The average household throws away 30% to 40% of fresh produce purchased without a plan. Pre-planning meals with precise ingredient lists eliminates food spoilage, saving $1,500 to $2,500 annually.' },
      { question: 'How can meal prep prevent monotonous food boredom?', answer: 'Cook neutral base proteins (chicken, beans, ground beef) and complex carbohydrates (rice, quinoa) in bulk, then apply distinct fresh sauces (chimichurri, peanut satay, tzatziki) daily for culinary variety.' },
    ],
  }),

  createLifestyleSim({
    slug: 'hire-a-cleaner',
    title: 'What If I Hire a Professional Home Cleaner?',
    desc: 'The mathematical equation of trading money for time: buying back weekend hours for high-value pursuits.',
    explanation: 'Domestic chores (vacuuming, scrubbing bathrooms, mopping) consume 4 to 6 hours every weekend. If your effective hourly earning power exceeds the hourly cost of professional cleaning, outsourcing is a wealth-positive decision.',
    relatedSlugs: ['meal-prep', 'live-close-to-work', 'wake-up-early', 'saas-startup'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Average Daily Chores Time Reclaimed', type: 'slider', defaultValue: 1.0, min: 0.25, max: 3, step: 0.25, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'What is the "Economic Value of Time" formula for outsourcing household tasks?', answer: 'Calculate your hourly earning power (Annual Net Income / 2,000 working hours). If your time is worth $45/hour and professional cleaning costs $25/hour, every outsourced hour creates $20 of net economic surplus if redirected into productive or restful pursuits.' },
      { question: 'How does buying back time impact marital and relationship satisfaction?', answer: 'Harvard Business School research conducted by Dr. Ashley Whillans found that couples who invest in time-saving services report significantly higher relationship satisfaction and fewer arguments regarding domestic division of labor.' },
      { question: 'How frequently should a professional cleaning service visit?', answer: 'Bi-weekly (every two weeks) visits provide the optimal balance for most households: deep sanitation of bathrooms, kitchen surfaces, and floors is handled professionally, requiring only light maintenance in between.' },
      { question: 'What is "Time Affluence" and why does it predict happiness better than material goods?', answer: 'Time affluence is the subjective feeling of having sufficient time to pursue meaningful hobbies and relationships. Studies confirm that prioritizing time over money correlates directly with higher subjective life satisfaction.' },
      { question: 'What should someone do with reclaimed cleaning hours to maximize returns?', answer: 'Dedicate the time to high-value activities that compound: client outreach, studying for career credentials, exercise, or restorative family engagement rather than passive television watching.' },
    ],
  }),

  createLifestyleSim({
    slug: 'no-meetings',
    title: 'What If I Decline Low-Value Corporate Meetings?',
    desc: 'Calculate the exponential value of deep work blocks by eliminating fragmented calendar schedules.',
    explanation: 'Fragmented corporate calendars destroy cognitive flow states. Consolidating or declining low-value status meetings reclaims 2 hours of daily uninterrupted deep work for high-leverage execution.',
    relatedSlugs: ['wake-up-early', 'digital-detox', 'saas-startup', 'freelance-fulltime'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Pointless Meeting Time Reclaimed', type: 'slider', defaultValue: 1.5, min: 0.5, max: 4, step: 0.5, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'What did MIT Sloan research discover about instituting meeting-free days?', answer: 'An MIT study of 76 companies revealed that introducing three meeting-free days per week increased employee productivity by 73%, reduced stress by 57%, and improved job satisfaction by 65%.' },
      { question: 'How does asynchronous documentation replace status meetings effectively?', answer: 'Replace verbal status updates with concise written documents, Loom video walkthroughs, and weekly dashboard summaries. Written communication allows teammates to process information faster without scheduling conflicts.' },
      { question: 'What is the Maker vs. Manager schedule dilemma identified by Paul Graham?', answer: 'Managers operate in 60-minute meeting intervals. Makers (engineers, writers, designers) require 3 to 4-hour uninterrupted blocks to reach cognitive flow. A single mid-day meeting destroys a maker\'s entire half-day output.' },
      { question: 'How can employees decline unnecessary meeting invitations professionally?', answer: '"Thanks for the invite. To ensure I hit our delivery deadlines for [Project X], I need to protect focus time today. Please share the meeting notes and any specific action items assigned to me."' },
      { question: 'What is the "Two-Pizza Rule" for maximizing meeting efficiency?', answer: 'Coined by Jeff Bezos at Amazon: never hold a meeting where the attendees cannot be fed with two pizzas (typically 5 to 7 people). Small groups ensure accountability and eliminate passive bystanders.' },
    ],
  }),

  createLifestyleSim({
    slug: 'live-close-to-work',
    title: 'What If I Move Next to My Workplace?',
    desc: 'The life-altering trade-off of paying slightly higher rent to eliminate a 2-hour daily commute.',
    explanation: 'Long automobile commutes represent the single activity most negatively correlated with subjective daily happiness. Moving within walking or cycling distance eliminates commute stress and adds years of free living.',
    relatedSlugs: ['commute-by-train', 'cycle-to-work', 'rent-vs-buy', 'hire-a-cleaner'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Commute Time Reclaimed', type: 'slider', defaultValue: 2.0, min: 0.5, max: 4, step: 0.5, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'What is the "Commuter\'s Paradox" in behavioral economics?', answer: 'People frequently move to distant suburbs to buy larger houses, believing square footage will compensate for a long commute. Psychological adaptation makes the big house feel normal within months, while traffic stress never adapts.' },
      { question: 'How much does eliminating a commute improve life satisfaction?', answer: 'Nobel laureate Daniel Kahneman found that commuting ranks as the least enjoyable daily human activity. Economists estimate that eliminating an hour-long commute produces the psychological happiness equivalent of a $40,000 raise.' },
      { question: 'Does paying $400 more in rent make financial sense if it saves 40 commute hours?', answer: 'Yes. If you save 40 hours monthly and your hourly time value is $30/hour, you buy back $1,200 of time plus $150–$250 in avoided gasoline and vehicle wear for only $400 in extra rent.' },
      { question: 'How does living near work impact cardiovascular and mental health?', answer: 'Commuters with daily drives over 45 minutes show higher rates of obesity, elevated blood pressure, back pain, and sleep disruption. Living nearby enables active walking or cycling commutes.' },
      { question: 'How can workers maximize productivity when they live within 5 minutes of the office?', answer: 'Establish clear psychological boundaries between home and office, and take an intentional 10-minute walk before and after work to serve as a mental "fake commute" transition.' },
    ],
  }),

  createLifestyleSim({
    slug: 'stop-gaming',
    title: 'What If I Stop Playing Video Games?',
    desc: 'Redirect hundreds of annual gaming hours into building real-world skills, physique, and wealth.',
    explanation: 'Modern video games are designed with hyper-engineered reward loops that satisfy evolutionary desires for competence and status in virtual worlds. Redirecting that drive into real life builds tangible career and fitness achievements.',
    relatedSlugs: ['digital-detox', 'stop-watching-tv', 'wake-up-early', 'saas-startup'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Video Gaming Hours Reclaimed', type: 'slider', defaultValue: 2.5, min: 0.5, max: 8, step: 0.5, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'Why are modern video games psychologically compelling to high-agency minds?', answer: 'Games provide clear rule sets, instantaneous feedback loops, visual progression bars, and achievable status tiers—mechanisms that mimic real-world ambition without the messiness, risk of failure, or delay of real life.' },
      { question: 'How many hours does an average gamer log between ages 18 and 30?', answer: 'Gaming 2.5 hours per day totals over 900 hours annually, or nearly 11,000 cumulative hours over a 12-year span—sufficient time to achieve mastery in two distinct career domains.' },
      { question: 'What is "Gamification" and how can it be applied to real-world career growth?', answer: 'Treat real life as the ultimate RPG: track daily workout volume as strength stats, treat salary increases as leveling up, and frame difficult client pitches as boss battles with real-world financial rewards.' },
      { question: 'How does prolonged sedentary gaming affect posture and physical conditioning?', answer: 'Extended gaming sessions in forward head posture cause cervical spine compression, rounded shoulders, tight hip flexors, and diminished aerobic capacity from hours of stillness.' },
      { question: 'Can casual gaming be retained responsibly without compulsive bingeing?', answer: 'Yes, by decoupling single-player open-world endless RPGs and competitive ranked multiplayer (which encourage endless grinding) in favor of short, self-contained party games played socially with friends.' },
    ],
  }),

  createLifestyleSim({
    slug: 'audiobooks-on-commute',
    title: 'What If I Listen to Audiobooks on My Commute?',
    desc: 'Turn "dead windshield time" into an elite mobile university: read 20 to 40 books every year.',
    explanation: 'An average 45-minute one-way commute provides 7.5 hours of listening time per week. At standard reading speeds, this allows you to complete 25 to 40 comprehensive non-fiction books every single year.',
    relatedSlugs: ['commute-by-train', 'live-close-to-work', 'digital-detox', 'wake-up-early'],
    inputs: [
      { name: 'dailyHoursSaved', label: 'Daily Commute Time Spent Listening to Books', type: 'slider', defaultValue: 1.25, min: 0.5, max: 3, step: 0.25, suffixStr: ' hours', validation: [] },
      defaultProductivePercent,
      defaultYears,
    ],
    faqs: [
      { question: 'What did Brian Tracy coin as the "Automobile University" concept?', answer: 'Renowned leadership author Brian Tracy proved that listening to educational audio during daily commutes delivers the equivalent of a full university semester of graduate-level education every 12 to 18 months.' },
      { question: 'Is auditory comprehension comparable to reading physical printed text?', answer: 'Neuroscience studies published in the Journal of Neuroscience confirm that semantic processing in the brain activates the same cognitive networks whether information is ingested via audio or eyes.' },
      { question: 'How many books can be completed in a year with a 40-minute daily commute?', answer: 'The average nonfiction audiobook is 8 to 10 hours long. A 40-minute daily commute (200 minutes per week) completes one full audiobook every 2.5 to 3 weeks, totaling 18 to 22 books annually.' },
      { question: 'Does listening at 1.25x or 1.5x speed reduce comprehension?', answer: 'Research demonstrates that conversational audio played at 1.25x to 1.5x speed maintains identical retention rates for native speakers while saving 20% to 33% of listening time.' },
      { question: 'How can key insights from audiobooks be remembered without taking notes while driving?', answer: 'Use voice-to-text dictation apps during red lights, or review chapter summary cheat sheets on your phone once safely parked at your destination.' },
    ],
  }),
];
