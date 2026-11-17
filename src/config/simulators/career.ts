import { SimulatorConfig, InputField } from '@/types/simulator';

interface CareerSimOptions {
  slug: string;
  title: string;
  description: string;
  explanation: string;
  inputs: InputField[];
  taxRateNew: number;
  taxRateCurrent?: number;
  faqs: { question: string; answer: string }[];
  defaultCurrencyCode?: string;
  notice?: string;
  relatedSlugs?: string[];
}

const createCareerSim = (options: CareerSimOptions): SimulatorConfig => {
  const {
    slug,
    title,
    description,
    explanation,
    inputs,
    taxRateNew,
    taxRateCurrent = 25,
    faqs,
    defaultCurrencyCode,
    notice,
    relatedSlugs = [],
  } = options;

  return {
    slug,
    title,
    category: 'career',
    description,
    explanation,
    inputs,
    engine: 'salary-comparison',
    engineConfig: { taxRateCurrent, taxRateNew },
    defaultCurrencyCode,
    notice,
    chartType: 'area',
    chartKeys: {
      xAxis: 'year',
      lines: [
        { key: 'currentSavings', label: 'Current Path Savings', color: '#9CA3AF' },
        { key: 'newSavings', label: 'New Path Savings', color: '#2563EB' },
      ],
    },
    insights: [],
    faqs,
    relatedSlugs,
  };
};

const defaultCurrentSalary: InputField = {
  name: 'currentSalary',
  label: 'Current Monthly Salary',
  type: 'number',
  defaultValue: 5000,
  min: 1000,
  max: 100000,
  step: 500,
  prefix: '$',
  validation: [],
};

const defaultCurrentExpenses: InputField = {
  name: 'currentExpenses',
  label: 'Current Monthly Living Costs',
  type: 'number',
  defaultValue: 2500,
  min: 500,
  max: 50000,
  step: 250,
  prefix: '$',
  validation: [],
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
  validation: [],
};

export const careerSimulators: SimulatorConfig[] = [
  createCareerSim({
    slug: 'move-to-dubai',
    title: 'What If I Move to Dubai? (Zero-Tax Relocation Calculator)',
    description: 'Compare your take-home pay, 0% UAE tax, and living expenses against your home country.',
    explanation: 'Dubai offers 0% personal income tax, but rental housing and schooling carry premium costs. Calculate your true 5-year net savings delta.',
    taxRateNew: 0,
    defaultCurrencyCode: 'AED',
    notice: 'Calculations convert AED to USD at official peg (1 USD = 3.67 AED). UAE personal income tax is legally 0%.',
    relatedSlugs: ['move-to-usa', 'remote-work', 'digital-nomad', 'freelance-fulltime'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Expected Dubai Monthly Salary', type: 'number', defaultValue: 25000, min: 5000, max: 150000, step: 1000, prefix: 'AED ', validation: [] },
      { name: 'newExpenses', label: 'Estimated Dubai Monthly Living Costs', type: 'number', defaultValue: 10000, min: 2000, max: 70000, step: 1000, prefix: 'AED ', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'Is salary in Dubai really 100% tax-free?', answer: 'Yes. The United Arab Emirates levies zero personal income tax, zero capital gains tax, and zero withholding tax on employment wages for expatriates.' },
      { question: 'What are the largest living expenses in Dubai?', answer: 'Housing rent is the largest expenditure (typically paid in 1 to 4 cheques annually), followed by private international schooling for children ($10,000 to $25,000/year per child).' },
      { question: 'What is the End of Service Gratuity in the UAE?', answer: 'Under UAE labor law, expatriate employees who complete at least one year of continuous service receive a statutory severance payout: 21 days of basic pay per year for the first 5 years, and 30 days per year thereafter.' },
      { question: 'How long do most professionals stay in Dubai?', answer: 'The average expatriate tenure is 3 to 7 years. Many professionals follow a "Capital Accumulation Protocol"—saving aggressively for 5 years before returning home or moving to a permanent residency country.' },
      { question: 'How do remittances and banking work in Dubai?', answer: 'The UAE Dirham (AED) is officially pegged to the US Dollar at 3.6725. Sending money internationally is seamless via digital exchange houses and global wire networks with zero currency volatility against USD.' },
    ],
  }),

  createCareerSim({
    slug: 'move-to-usa',
    title: 'What If I Move to the USA? (High Tech Compensation vs. Taxes)',
    description: 'Model the net financial trade-off of high US compensation, progressive tax brackets, and cost of living.',
    explanation: 'The US offers the world\'s highest compensation ceilings, but high federal/state taxes, expensive rent, and healthcare copays consume substantial cash flow. Model your true net savings.',
    taxRateNew: 32,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['move-to-dubai', 'switch-to-tech', 'join-early-startup', 'masters-in-usa'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Expected US Monthly Salary', type: 'number', defaultValue: 12000, min: 3000, max: 50000, step: 500, prefix: '$', validation: [] },
      { name: 'newExpenses', label: 'Estimated US Monthly Living Costs', type: 'number', defaultValue: 5500, min: 1500, max: 25000, step: 500, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What is the effective tax rate on a $150,000 salary in California or New York?', answer: 'A single filer earning $150,000 in San Francisco or NYC pays approximately 28% to 32% in combined federal, state, and FICA payroll taxes, leaving roughly $8,500 to $9,000/month net.' },
      { question: 'What role does equity compensation (RSUs) play in US tech offers?', answer: 'At mid-to-senior levels in US tech companies, Restricted Stock Units (RSUs) frequently make up 30% to 60% of total compensation, offering massive upside if the company performs well.' },
      { question: 'What are the visa risks associated with moving to the US for work?', answer: 'Foreign workers typically rely on the H-1B visa (subject to an annual lottery with a ~25% selection rate) or L-1 intra-company transfers. Green card backlogs for Indian and Chinese nationals can extend across decades.' },
      { question: 'How much should I budget for US health insurance and healthcare?', answer: 'Even with employer-sponsored health insurance, out-of-pocket maximums for individuals average $3,000 to $6,000 annually for doctor copays, prescriptions, and deductibles.' },
      { question: 'Is the 401(k) retirement plan beneficial for international workers?', answer: 'Yes. Contributing up to the IRS limit shelters current income from taxes, and employers often match 50% to 100% of contributions up to 4%–6% of your base salary, representing instant free capital.' },
    ],
  }),

  createCareerSim({
    slug: 'switch-to-tech',
    title: 'What If I Switch to Tech? (Bootcamp & Transition ROI)',
    description: 'Calculate the multi-year break-even timeline of transitioning into a software engineering career.',
    explanation: 'Evaluate the financial ROI of leaving your current career, paying for a coding bootcamp or self-study, and starting as a software engineer.',
    taxRateNew: 24,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['move-to-usa', 'negotiate-salary', 'freelance-fulltime', 'remote-work'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'bootcampCost', label: 'Upskilling / Bootcamp Tuition Cost', type: 'number', defaultValue: 12000, min: 0, max: 50000, step: 1000, prefix: '$', validation: [] },
      { name: 'newSalary', label: 'Expected Starting Tech Monthly Salary', type: 'number', defaultValue: 7500, min: 3000, max: 30000, step: 500, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'Are coding bootcamps still worth it in the era of AI and tech layoffs?', answer: 'Bootcamps no longer guarantee entry-level jobs. Employers prioritize verified portfolio projects, open-source contributions, and strong software design fundamentals over bootcamp certificates alone.' },
      { question: 'What is the typical starting salary for a career switcher in tech?', answer: 'In North America, entry-level software developers transition between $70,000 and $95,000 base salary. In India, starting salaries range from ₹6 Lakhs to ₹14 Lakhs depending on the company tier.' },
      { question: 'How long does it take to break even on the tuition and lost wages?', answer: 'If your transition costs $15,000 and increases your annual take-home pay by $20,000, your break-even timeline is under one year. However, finding the first role can take 4 to 9 months.' },
      { question: 'Which tech specializations offer the highest hiring demand?', answer: 'Cloud infrastructure (AWS/Kubernetes), backend distributed systems, cybersecurity, and data engineering currently exhibit higher structural hiring stability than pure frontend development.' },
      { question: 'Can I switch to tech without quitting my current job?', answer: 'Yes. Part-time night programs and self-paced curricula eliminate opportunity cost (lost salary), dramatically reducing your total financial risk.' },
    ],
  }),

  createCareerSim({
    slug: 'negotiate-salary',
    title: 'What If I Negotiate a Raise? (The Lifetime Compounding Effect)',
    description: 'See how a 10% or 20% salary negotiation compounds into hundreds of thousands of dollars.',
    explanation: 'A 15-minute compensation negotiation permanently resets your career baseline. Calculate the cumulative 5 to 20-year wealth impact of asking for more.',
    taxRateNew: 25,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['switch-to-tech', 'move-to-usa', 'freelance-fulltime', 'start-sip-at-20'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'raisePercent', label: 'Negotiated Raise Percentage', type: 'slider', defaultValue: 15, min: 5, max: 50, step: 5, suffixStr: '%', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'How much does a $5,000 raise compound to over a 30-year career?', answer: 'Because future raises, bonuses, and 401(k) matches are calculated as percentages of your base salary, a single $5,000 raise at age 25 compounds into over $350,000 in cumulative extra lifetime earnings.' },
      { question: 'What is the best leverage for salary negotiation?', answer: 'A competing written job offer is the strongest leverage. In internal reviews, present a quantifiable portfolio of business value: revenue generated, costs reduced, and systems delivered.' },
      { question: 'Will an employer withdraw a job offer if I try to negotiate?', answer: 'Legitimate employers expect candidates to negotiate professionally. Offers are almost never rescinded as long as negotiations are polite, data-backed, and within reasonable market ranges.' },
      { question: 'What should I negotiate if the company has a strict base salary ceiling?', answer: 'Negotiate variable compensation: signing bonuses, performance equity grants (RSUs/options), accelerated review timelines (6 months instead of 12), extra paid vacation, or flexible remote work.' },
      { question: 'When is the optimal time during the hiring process to discuss numbers?', answer: 'Defer salary discussions until the employer has formally decided you are their top candidate and extended an offer. Discussing numbers too early anchors your compensation prematurely.' },
    ],
  }),

  createCareerSim({
    slug: 'freelance-fulltime',
    title: 'What If I Go Freelance? (The 1.45x Multiplier Calculator)',
    description: 'Compare salaried employment against independent consulting and calculate your target hourly rate.',
    explanation: 'Freelancers must pay full 15.3% self-employment tax and fund their own health insurance and unpaid time off. Calculate your true equivalent hourly billing rate.',
    taxRateNew: 28,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['digital-nomad', 'remote-work', 'saas-startup', 'move-to-dubai'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Expected Monthly Gross Freelance Billing', type: 'number', defaultValue: 9000, min: 2000, max: 50000, step: 500, prefix: '$', validation: [] },
      { name: 'newExpenses', label: 'Monthly Business Overhead & Health Insurance', type: 'number', defaultValue: 1500, min: 200, max: 10000, step: 100, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'Why do freelancers need to charge at least 1.45x their salaried rate?', answer: 'Freelancers pay an extra 7.65% self-employment tax, receive no paid vacation or sick leave, fund their own private health insurance, and lose roughly 25% of their working hours to unpaid administrative tasks.' },
      { question: 'How many billable hours per week does a typical freelancer average?', answer: 'Experienced freelancers bill between 22 and 28 hours per 40-hour work week. The remaining 12 to 18 hours are consumed by client proposals, invoicing, marketing, and accounting.' },
      { question: 'What is the best retirement account for a solo freelancer?', answer: 'A Solo 401(k) allows you to contribute both as an employee (up to IRS limits) and as an employer (up to 20% to 25% of net adjusted business profits), sheltering substantial income from taxation.' },
      { question: 'How large should a freelance emergency fund be?', answer: 'Because freelance cash flow fluctuates through feast-and-famine cycles, maintain at least 6 months of living expenses in liquid savings before quitting full-time employment.' },
      { question: 'How can freelancers legally minimize their tax burden?', answer: 'Structure as an S-Corporation once net annual profits exceed $80,000 to split earnings between a reasonable W-2 wage and tax-exempt dividend distributions, saving thousands on self-employment taxes.' },
    ],
  }),

  createCareerSim({
    slug: 'join-early-startup',
    title: 'What If I Join an Early-Stage Startup? (Equity vs. Base Pay)',
    description: 'Evaluate taking a lower base salary in exchange for startup stock options.',
    explanation: 'Joining a seed or Series A startup often means taking a 20% to 40% salary cut in exchange for equity. Model your wealth delta and evaluate the risk-adjusted return.',
    taxRateNew: 22,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['switch-to-tech', 'move-to-usa', 'negotiate-salary', 'saas-startup'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Startup Base Monthly Salary', type: 'number', defaultValue: 4000, min: 1000, max: 30000, step: 500, prefix: '$', validation: [] },
      { name: 'newExpenses', label: 'Monthly Startup Living Costs', type: 'number', defaultValue: 2500, min: 500, max: 20000, step: 250, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What percentage of venture-backed startups exit successfully?', answer: 'Statistically, roughly 75% of venture-backed startups fail to return investor capital, and less than 5% generate massive liquidity events. Treat startup equity as a lottery ticket, not guaranteed compensation.' },
      { question: 'What is a standard 4-year vesting schedule with a 1-year cliff?', answer: 'You earn zero equity if you leave before 12 months (the cliff). At month 12, exactly 25% of your options vest, followed by 1/48th vesting monthly for the remaining 36 months.' },
      { question: 'What is the difference between ISOs and NSOs?', answer: 'Incentive Stock Options (ISOs) are reserved for employees and offer potential tax advantages if held. Non-Qualified Stock Options (NSOs) trigger ordinary income tax upon exercise.' },
      { question: 'What should I ask founders before accepting an equity offer?', answer: 'Ask for the company\'s latest post-money valuation, total fully diluted share count, 409A strike price, current cash runway in months, and preferences of prior investor shares.' },
      { question: 'When does joining an early startup make strategic career sense?', answer: 'When you want accelerated ownership, rapid skill acquisition across multiple business functions, direct founder mentorship, and network access you cannot obtain at large corporations.' },
    ],
  }),

  createCareerSim({
    slug: 'remote-work',
    title: 'What If I Transition to Remote Work? (Geo-Arbitrage Calculator)',
    description: 'Calculate the wealth impact of keeping a metropolitan salary while relocating to a lower-cost city.',
    explanation: 'Geographic arbitrage is the superpower of modern remote workers: earn in a high-salary currency or metropolitan band, but live in a city where housing and living costs are 40% cheaper.',
    taxRateNew: 20,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['digital-nomad', 'move-to-dubai', 'freelance-fulltime', 'save-50-percent'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Remote Monthly Salary', type: 'number', defaultValue: 5000, min: 1000, max: 50000, step: 500, prefix: '$', validation: [] },
      { name: 'newExpenses', label: 'Relocated Lower-Cost Monthly Living Costs', type: 'number', defaultValue: 1400, min: 400, max: 20000, step: 100, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What is geographic arbitrage?', answer: 'Geographic arbitrage is earning revenue or wages in a strong currency or high-paying economic market while living in an area with dramatically lower non-discretionary living costs.' },
      { question: 'Do remote companies adjust salaries based on employee location?', answer: 'Some companies (e.g., Google, Meta) apply geographic cost-of-living salary bands. However, many remote-first companies pay standard national or global market rates regardless of where you reside.' },
      { question: 'How does remote work impact daily commuting costs and time?', answer: 'Eliminating a 45-minute daily commute reclaims roughly 375 hours of personal time annually and saves $3,000 to $6,000 in fuel, vehicle depreciation, transit passes, and eating lunch out.' },
      { question: 'What tax implications arise when moving to a different state or province?', answer: 'Income tax liability is determined by your physical state of residency. Relocating from California or New York to a zero-income-tax state (Texas, Florida, Washington) saves 5% to 13% in state tax immediately.' },
      { question: 'What are the main drawbacks of long-term remote work?', answer: 'Reduced in-person social interaction, potential communication friction with leadership, and blurry boundaries between work and personal life. Create a dedicated home office to maintain work-life separation.' },
    ],
  }),

  createCareerSim({
    slug: 'digital-nomad',
    title: 'What If I Become a Digital Nomad? (Global Lifestyle Economics)',
    description: 'Model earning in strong currencies (USD/EUR) while living across low-cost global destinations.',
    explanation: 'Working remotely from Southeast Asia, Latin America, or Southern Europe allows you to live luxuriously for under $2,000/month while investing 60%+ of your income.',
    taxRateNew: 15,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['remote-work', 'move-to-dubai', 'freelance-fulltime', 'save-50-percent'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Monthly Remote Nomad Income', type: 'number', defaultValue: 4500, min: 1000, max: 40000, step: 500, prefix: '$', validation: [] },
      { name: 'newExpenses', label: 'Monthly Nomad Living Costs (Housing, Co-working)', type: 'number', defaultValue: 1600, min: 500, max: 15000, step: 100, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'Which global destinations are most popular for digital nomads?', answer: 'Top global hubs include Bali (Canggu), Portugal (Lisbon/Madeira), Thailand (Chiang Mai/Bangkok), Colombia (Medellin), Mexico (Mexico City/Playa del Carmen), and Spain (Valencia).' },
      { question: 'How does the US Foreign Earned Income Exclusion (FEIE) work?', answer: 'Under IRS Section 911, qualifying US expats and nomads residing abroad for at least 330 full days in a 12-month period can exclude over $120,000 of foreign earned income from federal income taxation.' },
      { question: 'How do digital nomads handle travel health insurance?', answer: 'Nomads utilize international expat health policies (such as SafetyWing, Genki, or Cigna Global) that provide worldwide emergency medical coverage and hospitalization.' },
      { question: 'What are digital nomad visas and which countries offer them?', answer: 'Over 50 countries (including Spain, Portugal, Costa Rica, Dubai, and Greece) now offer formal Digital Nomad Visas allowing remote professionals to live legally for 1 to 3 years without local work permits.' },
      { question: 'How do you maintain banking and currency conversions on the road?', answer: 'Multi-currency digital accounts (like Wise or Revolut) combined with zero foreign transaction fee credit cards (like Charles Schwab or Chase Sapphire) eliminate exorbitant bank foreign exchange markups.' },
    ],
  }),

  createCareerSim({
    slug: 'moonlighting',
    title: 'What If I Take a Second Job or Side Hustle?',
    description: 'Calculate the wealth acceleration of moonlight income vs. energy and tax drag.',
    explanation: 'Earning an additional $1,500/month from evening consulting or freelance contracts directly funds compounding investments. Model the 5-year wealth acceleration of dual-income freelancing.',
    taxRateNew: 30,
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['freelance-fulltime', 'remote-work', 'start-sip-at-20', 'save-50-percent'],
    inputs: [
      defaultCurrentSalary,
      defaultCurrentExpenses,
      { name: 'newSalary', label: 'Combined Monthly Salary + Moonlighting Income', type: 'number', defaultValue: 7500, min: 1500, max: 50000, step: 500, prefix: '$', validation: [] },
      { name: 'newExpenses', label: 'Current Monthly Living Expenses', type: 'number', defaultValue: 2500, min: 500, max: 20000, step: 250, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'Why is moonlighting income taxed at your highest marginal rate?', answer: 'Because your primary job already exhausts lower tax brackets, every additional dollar earned from a secondary side hustle is taxed at your highest marginal federal and state tax tier plus self-employment tax.' },
      { question: 'Is moonlighting legally permitted by corporate employment contracts?', answer: 'Review your employment agreement for non-compete clauses, intellectual property assignment clauses, and conflict-of-interest policies. Never use company-issued hardware or company time for secondary client work.' },
      { question: 'How much faster can moonlighting help me pay off debt?', answer: 'Directing 100% of moonlight earnings toward debt payoff prevents lifestyle inflation and accelerates debt freedom by 3x to 5x compared to standard salary alone.' },
      { question: 'How do you prevent chronic burnout when working two jobs?', answer: 'Cap weekly secondary work hours at 10 to 15 hours, prioritize sleep, automate repetitive tasks, and select high-hourly-rate consulting rather than low-pay hourly gigs.' },
      { question: 'When should moonlighting transition into a full-time business?', answer: 'When monthly side hustle net profits consistently match 75% of your salaried pay for six consecutive months and you have built a 6-month living cash reserve.' },
    ],
  }),
];
