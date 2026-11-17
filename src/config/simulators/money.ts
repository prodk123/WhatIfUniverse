import { SimulatorConfig, InputField } from '@/types/simulator';

interface MoneySimOptions {
  slug: string;
  title: string;
  description: string;
  explanation: string;
  freq: number;
  inputs: InputField[];
  faqs: { question: string; answer: string }[];
  relatedSlugs?: string[];
  defaultCurrencyCode?: string;
  isCurrencyLocked?: boolean;
  fixedRate?: number;
}

const createMoneySim = (options: MoneySimOptions): SimulatorConfig => {
  const {
    slug,
    title,
    description,
    explanation,
    freq,
    inputs,
    faqs,
    relatedSlugs = [],
    defaultCurrencyCode = 'USD',
    isCurrencyLocked = false,
  } = options;

  return {
    slug,
    title,
    category: 'money',
    description,
    explanation,
    inputs,
    engine: 'compound-growth',
    engineConfig: { frequencyMultiplier: freq, isLumpSum: freq === 1 },
    defaultCurrencyCode,
    isCurrencyLocked,
    chartType: 'area',
    chartKeys: {
      xAxis: 'year',
      lines: [
        { key: 'invested', label: 'Amount Invested', color: '#9CA3AF' },
        { key: 'value', label: 'Total Value', color: '#16A34A' },
      ],
    },
    insights: [],
    faqs,
    relatedSlugs,
  };
};

const defaultRateSlider = (defaultValue: number): InputField => ({
  name: 'rate',
  label: 'Expected Annual Return',
  type: 'slider',
  defaultValue,
  min: 1,
  max: 30,
  step: 1,
  suffixStr: '%',
  validation: [],
});

const defaultYearsSlider = (defaultValue: number): InputField => ({
  name: 'years',
  label: 'Investment Period',
  type: 'slider',
  defaultValue,
  min: 1,
  max: 50,
  step: 1,
  suffixStr: ' years',
  validation: [],
});

export const moneySimulators: SimulatorConfig[] = [
  createMoneySim({
    slug: 'invest-10-daily',
    title: 'What If I Invest Daily? (Daily Micro-Investing Calculator)',
    description: 'Calculate how daily micro-investing ($5, $10, $50, $100 or custom) compounds into significant multi-decade wealth.',
    explanation: 'Model the compounding impact of systematic daily investing. Whether you invest $10, $25, $50, or $100 per day, automating micro-contributions captures daily dollar-cost averaging and transforms spare cash into substantial multi-decade wealth.',
    freq: 365,
    inputs: [
      { name: 'dailyAmount', label: 'Daily Investment Amount', type: 'number', defaultValue: 10, min: 1, max: 1000, step: 5, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(20),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['coffee-money', 'start-sip-at-20', 'invest-in-index', 'step-up-sip-10'],
    faqs: [
      { question: 'Is investing daily better than investing once a month?', answer: 'Mathematically, daily compounding yields slightly higher returns due to continuous market exposure and smoother dollar-cost averaging. Behaviorally, automating daily contributions prevents money from being spent impulsively before month-end.' },
      { question: 'Where can I invest small amounts daily with zero commissions?', answer: 'Most modern brokerages and robo-advisors support fractional shares and automated recurring daily or weekly deposits into low-cost index funds or broad ETFs without transaction fees.' },
      { question: 'What is a realistic annual return rate for a 15 to 20-year horizon?', answer: 'Historically, broad-market equity index funds (such as the S&P 500 or Total Stock Market Index) have averaged 10% to 12% nominal annual returns before inflation over rolling 20-year periods.' },
      { question: 'How much of my final portfolio comes from compound interest vs. deposits?', answer: 'Over a 20-year period at 12% annual return, contributing $10 daily totals $73,000 in your own cash, while compound returns generate over $155,000—meaning more than 68% of your ending balance is pure profit.' },
      { question: 'What happens to daily investments during a market downturn or recession?', answer: 'Continue investing without interruption. When market prices fall, your fixed daily allocation automatically purchases more fund units at discounted valuations, dramatically accelerating wealth during the subsequent recovery.' },
    ],
  }),

  createMoneySim({
    slug: 'save-20-percent',
    title: 'What If I Save 20% of My Income? (50/30/20 Rule)',
    description: 'Test the classic 50/30/20 budgeting rule and model your lifetime net worth trajectory.',
    explanation: 'The 50/30/20 rule allocates 50% of take-home pay to needs, 30% to wants, and 20% directly into investments. See how maintaining this single ratio builds a resilient retirement fund.',
    freq: 12,
    inputs: [
      { name: 'income', label: 'Monthly Income', type: 'number', defaultValue: 5000, min: 1000, max: 100000, step: 500, prefix: '$', validation: [] },
      { name: 'savingsRate', label: 'Savings Rate', type: 'slider', defaultValue: 20, min: 5, max: 80, step: 5, suffixStr: '%', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(25),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['save-50-percent', 'start-sip-at-20', 'fire-number', 'step-up-sip-10'],
    faqs: [
      { question: 'Is saving 20% enough to retire comfortably?', answer: 'Yes. Investing 20% of your net income consistently into broad-market index funds averaging 10% nominal return allows a standard worker to retire in 30 to 35 years with full income replacement.' },
      { question: 'What if living costs in my city make 20% impossible right now?', answer: 'Start at 5% or 10%. The key is establishing automated deductions immediately. Whenever you receive an annual raise or promotion, allocate 50% of the raise toward increasing your savings rate.' },
      { question: 'Should the 20% include my employer 401(k) match?', answer: 'Count employer matches as a bonus, not a replacement. Strive to save 20% of your own net take-home pay; the employer match will accelerate your timeline by several years.' },
      { question: 'How should I split the 20% between cash savings and investments?', answer: 'Direct 100% of savings toward an emergency fund until you have 3 to 6 months of living expenses liquid. Afterward, redirect the entire 20% into long-term compounding investments.' },
      { question: 'How does the 50/30/20 rule protect against lifestyle inflation?', answer: 'By tying savings to a fixed percentage rather than a fixed dollar amount, every time your income grows, your absolute dollar savings increase proportionally.' },
    ],
  }),

  createMoneySim({
    slug: 'save-50-percent',
    title: 'What If I Save 50% of My Income? (Aggressive FIRE Strategy)',
    description: 'Model extreme savings rates and calculate your path to retiring in under 15 years.',
    explanation: 'Saving 50% of net income creates dual-sided financial acceleration: you accumulate wealth twice as fast while proving you can live comfortably on half your income.',
    freq: 12,
    inputs: [
      { name: 'income', label: 'Monthly Income', type: 'number', defaultValue: 8000, min: 2000, max: 200000, step: 1000, prefix: '$', validation: [] },
      { name: 'savingsRate', label: 'Savings Rate', type: 'slider', defaultValue: 50, min: 10, max: 90, step: 5, suffixStr: '%', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(15),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['save-20-percent', 'fire-number', 'invest-10-daily', 'invest-in-index'],
    faqs: [
      { question: 'How many years does it take to retire on a 50% savings rate?', answer: 'Mathematically, an individual saving 50% of net income from a standing start reaches financial independence in approximately 16.6 years, assuming a conservative 5% real return above inflation.' },
      { question: 'How can anyone realistically save 50% of their salary?', answer: 'Practitioners typically target the "Big Three" expenses: housing (roommates, house hacking, or living in lower-cost areas), transportation (buying reliable used cars with cash), and food (cooking at home).' },
      { question: 'What is the 4% Safe Withdrawal Rule in FIRE?', answer: 'The 4% rule states that you can withdraw 4% of your total portfolio balance in Year 1 of retirement (adjusting for inflation annually) with over a 95% historical probability of never running out of money over 30 years.' },
      { question: 'How do early retirees handle health insurance before age 65?', answer: 'Early retirees use Affordable Care Act (ACA) exchange subsidies (based on taxable income rather than total net worth), Health Savings Accounts (HSAs), or part-time consulting.' },
      { question: 'What is the risk of burnout when pursuing extreme savings?', answer: 'Deprivation fatigue is real. Successful FIRE practitioners focus on "value spending"—eliminating spending on things they don\'t care about while deliberately funding experiences that bring genuine fulfillment.' },
    ],
  }),

  createMoneySim({
    slug: 'start-sip-at-20',
    title: 'What If I Start a SIP at Age 20? (The Early Advantage)',
    description: 'Discover why starting an investment plan at 20 yields 3x more wealth than starting at 30.',
    explanation: 'Time dominates capital in compound interest. Explore the mathematical superpower of starting your investment journey at age 20 and giving your dollars four decades of exponential growth.',
    freq: 12,
    inputs: [
      { name: 'monthlySip', label: 'Monthly SIP Amount', type: 'number', defaultValue: 300, min: 50, max: 10000, step: 50, prefix: '$', validation: [] },
      { name: 'currentAge', label: 'Starting Age', type: 'slider', defaultValue: 20, min: 15, max: 35, step: 1, suffixStr: ' years', validation: [] },
      { name: 'retireAge', label: 'Retirement Age', type: 'slider', defaultValue: 60, min: 40, max: 70, step: 1, suffixStr: ' years', validation: [] },
      defaultRateSlider(12),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['15-15-15-rule', 'invest-10-daily', 'step-up-sip-10', 'child-education'],
    faqs: [
      { question: 'Why does starting at 20 make such an enormous difference?', answer: 'In compounding, the final years are where exponential explosion happens. Starting at 20 gives you 40 years of doubling cycles. Starting at 30 cuts your doubling cycles by nearly half, requiring 3x more cash to reach the same final balance.' },
      { question: 'Can an investor who starts at 30 ever catch someone who started at 20?', answer: 'Only if they invest vastly higher sums. If Person A invests $300/month from age 20 to 30 and stops completely, Person B starting at 30 must invest over $800/month continuously until 60 just to catch up.' },
      { question: 'Should a 20-year-old invest in index funds or crypto/stocks?', answer: 'Anchor at least 80% to 90% of your core wealth in broad-market low-cost index funds (like S&P 500 or Nifty 50). Keep speculative assets under 10% to prevent devastating capital destruction early.' },
      { question: 'How should a beginner handle market crashes in their 20s?', answer: 'Market crashes in your twenties are the greatest gift an investor can receive. They allow your monthly SIP contributions to acquire equities at steep valuation discounts for decades to come.' },
      { question: 'What is the best account type to start with at age 20?', answer: 'In the US, open a Roth IRA (tax-free growth and tax-free retirement withdrawals). In India, open a direct mutual fund account via a zero-commission broker or a PPF account.' },
    ],
  }),

  createMoneySim({
    slug: 'invest-lump-sum',
    title: 'What If I Invest a Lump Sum? (Untouched Compounding)',
    description: 'Calculate the long-term future value of investing a single lump sum deposit.',
    explanation: 'Whether from an inheritance, property sale, or severance package, discover how a single lump sum investment compounds untouched across decades without additional deposits.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Initial Lump Sum Deposit', type: 'number', defaultValue: 10000, min: 1000, max: 1000000, step: 1000, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(25),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['bonus-investing', 'dividend-investing', 'invest-in-index', 'start-sip-at-20'],
    faqs: [
      { question: 'Is it better to invest a lump sum all at once or dollar-cost average?', answer: 'Historical research by Vanguard shows that lump sum investing outperforms dollar-cost averaging roughly 68% of the time, because equity markets trend upward over time. However, DCA helps ease emotional hesitation.' },
      { question: 'How much will a $10,000 lump sum grow to in 25 years at 12%?', answer: 'A single $10,000 deposit left untouched at 12% annualized return compounds into approximately $170,000 in 25 years, and over $300,000 in 30 years—without adding another dollar.' },
      { question: 'What are the main risks of lump sum investing?', answer: 'The primary risk is psychological: investing at an all-time market high right before an immediate correction. If concerned, split your lump sum into 3 or 4 equal tranches deployed over 6 months.' },
      { question: 'How should a lump sum be allocated across asset classes?', answer: 'A common rule of thumb is the 70/30 or 80/20 equity-to-debt ratio, adjusting toward higher equity exposure if your investment time horizon exceeds 15 years.' },
      { question: 'What tax rules apply when liquidating a lump sum portfolio years later?', answer: 'Holding investments for more than one year qualifies for preferential Long-Term Capital Gains (LTCG) tax rates, which are significantly lower than standard income tax brackets.' },
    ],
  }),

  createMoneySim({
    slug: 'max-out-ppf',
    title: 'What If I Max Out My PPF Account Yearly? (Tax-Free Sovereign Growth)',
    description: 'Model the 15-year wealth creation of maxing out the Public Provident Fund (PPF).',
    explanation: 'The Public Provident Fund (PPF) is India\'s premier sovereign-guaranteed, tax-free savings instrument. Model how contributing ₹1.5 Lakhs annually compounds under EEE tax exemption.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Annual PPF Contribution', type: 'number', defaultValue: 150000, min: 500, max: 150000, step: 5000, prefix: '₹', validation: [] },
      { name: 'rate', label: 'Government PPF Interest Rate', type: 'slider', defaultValue: 7.1, min: 7.1, max: 7.1, step: 0.1, suffixStr: '%', validation: [] },
      defaultYearsSlider(15),
    ],
    defaultCurrencyCode: 'INR',
    isCurrencyLocked: true,
    fixedRate: 7.1,
    relatedSlugs: ['post-office-mis', 'gold-bonds', 'start-sip-at-20', '15-15-15-rule'],
    faqs: [
      { question: 'What does EEE tax status mean for PPF?', answer: 'EEE stands for Exempt-Exempt-Exempt: your initial contribution qualifies for Section 80C tax deduction, your annual interest accrued is 100% tax-free, and your maturity withdrawal is completely exempt from income tax.' },
      { question: 'What is the maximum amount I can deposit into PPF each financial year?', answer: 'The statutory ceiling is ₹1.5 Lakhs per financial year across all PPF accounts held by an individual. Any deposit exceeding ₹1.5 Lakhs earns zero interest and receives no tax benefits.' },
      { question: 'Can I extend my PPF account after the mandatory 15-year tenure?', answer: 'Yes. You can extend your PPF account in blocks of 5 years indefinitely, either with continued contributions or without contributions while continuing to earn tax-free interest.' },
      { question: 'Is PPF completely risk-free?', answer: 'Yes. PPF is backed by a sovereign guarantee from the Central Government of India, rendering credit and default risk essentially zero.' },
      { question: 'What is the best day of the month to deposit money into PPF?', answer: 'Deposit on or before the 5th of each month. PPF interest is calculated on the lowest balance between the 5th and the end of the month.' },
    ],
  }),

  createMoneySim({
    slug: 'step-up-sip-10',
    title: 'What If I Increase My SIP by 10% Yearly? (Step-Up SIP)',
    description: 'Calculate how stepping up your mutual fund SIP annually beats inflation and doubles your corpus.',
    explanation: 'As your career progresses and salary increases, your investments should scale too. A Step-Up SIP commits to increasing monthly contributions by 10% annually, creating exponential compounding velocity.',
    freq: 12,
    inputs: [
      { name: 'monthlySip', label: 'Initial Monthly SIP', type: 'number', defaultValue: 1000, min: 100, max: 50000, step: 100, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(20),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['start-sip-at-20', '15-15-15-rule', 'invest-in-index', 'save-20-percent'],
    faqs: [
      { question: 'What is the mathematical benefit of a Step-Up SIP over a normal SIP?', answer: 'A static $1,000/month SIP over 20 years at 12% accumulates ~$1.0 Million. A 10% annual Step-Up SIP starting at $1,000 accumulates ~$1.9 Million—nearly doubling your terminal wealth with manageable incremental raises.' },
      { question: 'How does a Step-Up SIP combat inflation?', answer: 'Standard inflation erodes the purchasing power of static investments over time. By stepping up your contribution by 10% annually, your real savings keep pace with and outgrow the rising cost of living.' },
      { question: 'Can I automate a Step-Up SIP through my brokerage or mutual fund?', answer: 'Yes. Most modern mutual fund platforms provide an automatic annual "SIP Top-Up" or "Step-Up" feature that increases your deduction percentage once every 12 months automatically.' },
      { question: 'What if I don\'t receive a salary increment in a particular year?', answer: 'You can pause or modify the step-up parameter at any time without penalty while keeping your baseline monthly SIP active.' },
      { question: 'What is the optimal percentage to step up each year?', answer: 'A 10% step-up matches typical career salary progression. If you receive accelerated promotions, a 15% step-up dramatically shortens your timeline to financial freedom.' },
    ],
  }),

  createMoneySim({
    slug: 'invest-in-index',
    title: 'What If I Only Buy Index Funds? (Passive Wealth Strategy)',
    description: 'Model passive investing in broad-market index funds over 25 years.',
    explanation: 'Over 90% of actively managed mutual funds fail to beat low-cost index benchmarks over 15+ years. Explore the undeniable mathematical power of low-fee passive index investing.',
    freq: 12,
    inputs: [
      { name: 'monthlySip', label: 'Monthly Index Investment', type: 'number', defaultValue: 1500, min: 100, max: 50000, step: 100, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(25),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['start-sip-at-20', 'step-up-sip-10', 'dividend-investing', 'fire-number'],
    faqs: [
      { question: 'Why do index funds outperform active mutual fund managers?', answer: 'Active managers charge high annual management fees (1.5% to 2.5%) and incur heavy trading turnover costs. S&P SPIVA research shows that after fees, over 90% of active funds underperform passive indices over 15 years.' },
      { question: 'What is an expense ratio and why does a 1% difference matter?', answer: 'An expense ratio is the annual fee charged by a fund. A 1.5% fee on an active fund versus a 0.05% fee on an index fund can confiscate over 28% of your total lifetime portfolio gains across a 30-year horizon.' },
      { question: 'Which index funds are considered the gold standard?', answer: 'Broad-market funds like those tracking the S&P 500 (VOO, SPY), Total Stock Market (VTI), or Nifty 50 (Nifty BeES, UTI Nifty 50) provide instant diversification across hundreds of top companies.' },
      { question: 'Do index funds pay dividends?', answer: 'Yes. When underlying companies pay dividends, the index fund distributes those dividends to you or automatically reinvests them into additional fund units if you select growth/accumulation options.' },
      { question: 'Are index funds safe during market crashes?', answer: 'Index funds will fluctuate with the overall economy. However, because they own the entire market, an index fund can never go to zero unless the entire global economic system collapses.' },
    ],
  }),

  createMoneySim({
    slug: 'delay-gratification',
    title: 'What If I Don\'t Buy That Car? (The Opportunity Cost of an EMI)',
    description: 'Calculate the lifetime wealth difference between buying a luxury car vs. investing the EMI.',
    explanation: 'Automobiles are rapidly depreciating assets. Calculate how redirecting a monthly car loan payment (EMI) into an index fund creates multi-hundred-thousand dollar financial freedom.',
    freq: 12,
    inputs: [
      { name: 'emiAmount', label: 'Monthly Car Loan Payment Saved', type: 'number', defaultValue: 600, min: 100, max: 5000, step: 50, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(10),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['coffee-money', 'rent-vs-buy', 'start-sip-at-20', 'invest-10-daily'],
    faqs: [
      { question: 'What is the true cost of financing a new vehicle?', answer: 'A new car loses 20% of its value in Year 1 and roughly 60% over 5 years. When you factor in interest payments, elevated collision insurance, and maintenance, financing a luxury car often costs double its sticker price.' },
      { question: 'How much wealth is created by investing a $600/month car payment for 10 years?', answer: 'Investing $600 monthly into an index fund averaging 12% annual return compounds into approximately $140,000 in 10 years, and over $590,000 in 20 years.' },
      { question: 'What is the 20/4/10 rule for buying a vehicle responsibly?', answer: 'Put at least 20% down, finance for no longer than 4 years, and ensure total transportation costs (loan, insurance, fuel) do not exceed 10% of your gross monthly income.' },
      { question: 'Is buying a reliable used car mathematically superior?', answer: 'Yes. Purchasing a 3 to 4-year-old certified vehicle lets the previous owner absorb the steepest depreciation curve while providing identical daily utility.' },
      { question: 'How can I reward myself without destroying compound growth?', answer: 'Establish a dedicated "Guilt-Free Spending" bucket after automated retirement and investment deductions are funded on payday.' },
    ],
  }),

  createMoneySim({
    slug: 'child-education',
    title: 'What If I Invest for My Child\'s Higher Education?',
    description: 'Plan for college tuition 15 years ahead and beat runaway educational inflation.',
    explanation: 'College tuition historically inflates at 8% to 10% annually—double standard consumer inflation. Model how starting a systematic education fund early guarantees full college funding.',
    freq: 12,
    inputs: [
      { name: 'monthlySip', label: 'Monthly Education Fund Contribution', type: 'number', defaultValue: 500, min: 50, max: 5000, step: 50, prefix: '$', validation: [] },
      { name: 'childAge', label: 'Current Age of Child', type: 'slider', defaultValue: 3, min: 0, max: 15, step: 1, suffixStr: ' years', validation: [] },
      { name: 'collegeAge', label: 'Target College Matriculation Age', type: 'slider', defaultValue: 18, min: 16, max: 22, step: 1, suffixStr: ' years', validation: [] },
      defaultRateSlider(12),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['start-sip-at-20', 'step-up-sip-10', '15-15-15-rule', 'save-20-percent'],
    faqs: [
      { question: 'Why does college education planning require aggressive equity exposure early?', answer: 'Higher education costs inflate at roughly 8% to 10% annually. Fixed deposits or savings accounts yielding 6% to 7% guarantee purchasing power loss. Equity index funds are essential in years 1 through 12.' },
      { question: 'What is the optimal asset rebalancing timeline for college savings?', answer: 'Maintain 80% to 90% equity exposure while the child is between ages 0 and 12. Between ages 13 and 17, systematically glide capital into safe debt instruments and sovereign deposits to lock in the college fund.' },
      { question: 'What tax-advantaged accounts exist for child education?', answer: 'In the US, 529 College Savings Plans provide tax-free growth and tax-free withdrawals for qualified educational expenses. In India, Sukanya Samriddhi Yojana (for daughters) provides sovereign EEE tax exemption.' },
      { question: 'How much should I target for a 4-year degree 15 years from now?', answer: 'A 4-year private university program in the US currently costing $200,000 will cost approximately $450,000 to $500,000 in 15 years at 8% educational inflation.' },
      { question: 'Should parents prioritize retirement savings or college funds?', answer: 'Always prioritize your own retirement. Your child can access scholarships, grants, and student loans for college, but nobody offers a loan for your retirement.' },
    ],
  }),

  createMoneySim({
    slug: 'fire-number',
    title: 'What If I Want to Retire in 10 Years? (The Fast-Track FIRE Calculator)',
    description: 'Calculate the exact monthly investment and corpus needed to achieve complete financial freedom in a decade.',
    explanation: 'Retiring in 10 years demands an aggressive, mathematically calculated savings strategy. Model your target corpus and verify whether your monthly savings match your early retirement ambition.',
    freq: 12,
    inputs: [
      { name: 'monthlySip', label: 'Aggressive Monthly Investment', type: 'number', defaultValue: 3500, min: 500, max: 50000, step: 250, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(10),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['save-50-percent', '15-15-15-rule', 'invest-10-daily', 'invest-in-index'],
    faqs: [
      { question: 'Is retiring in 10 years mathematically realistic on an average salary?', answer: 'Retiring in 10 years typically requires a 60% to 70% savings rate. Unless your household income is in the top 15%, this requires extreme frugality, house-hacking, or building a high-margin side business.' },
      { question: 'How do I calculate my exact FIRE target number?', answer: 'Multiply your expected annual living expenses in retirement by 25 (the 4% rule). If you anticipate spending $60,000 annually, your target portfolio is $1,500,000.' },
      { question: 'What is Sequence of Returns Risk for early retirees?', answer: 'If the market crashes during the first 3 years of your early retirement, selling shares to fund daily expenses permanently destroys capital. Maintain a 2 to 3-year cash and short-term bond cushion.' },
      { question: 'What is the difference between Lean FIRE and Fat FIRE?', answer: 'Lean FIRE involves living on under $40,000/year through minimalist living. Fat FIRE targets $100,000 to $250,000+ per year for travel, luxury, and family abundance.' },
      { question: 'Can I withdraw from retirement accounts before age 59½ without penalty?', answer: 'Yes. In the US, strategies like Roth Conversion Ladders and SEPP (Substantially Equal Periodic Payments under IRS Rule 72t) allow penalty-free early access to retirement accounts.' },
    ],
  }),

  createMoneySim({
    slug: 'coffee-money',
    title: 'What If I Invest My Daily Coffee Money? (The Latte Factor)',
    description: 'Model the compounding impact of redirecting small daily consumer habits into index funds.',
    explanation: 'The famous "Latte Factor" demonstrates how small daily micro-expenses leak thousands of dollars in compound wealth. Explore what skipping one commercial coffee a day yields over 20 years.',
    freq: 365,
    inputs: [
      { name: 'dailyAmount', label: 'Daily Coffee / Snack Cost', type: 'number', defaultValue: 6, min: 1, max: 50, step: 1, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(20),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['invest-10-daily', 'delay-gratification', 'start-sip-at-20', 'invest-in-index'],
    faqs: [
      { question: 'Is skipping coffee really going to make someone rich?', answer: 'A single coffee won\'t make you rich, but the behavioral mindset will. The Latte Factor illustrates that small daily unconscious leakages across coffee, subscriptions, and impulse buys often total $15 to $20/day.' },
      { question: 'How much does a $6 daily coffee habit cost over 20 years if invested?', answer: 'Investing $6 daily ($180/month) at a 12% average annual return compounds into approximately $145,000 in 20 years, with over $100,000 generated purely from compound growth.' },
      { question: 'Isn\'t it better to focus on increasing income rather than cutting small pleasures?', answer: 'Both matter. Increasing income expands your investable capacity, but controlling daily spending ensures higher earnings aren\'t immediately consumed by lifestyle creep.' },
      { question: 'How can I replace commercial coffee without sacrificing my morning routine?', answer: 'A home espresso machine or French press provides premium coffee for roughly $0.50 per cup, saving over 90% of daily costs while preserving your morning habit.' },
      { question: 'How can I automate investing my daily coffee savings?', answer: 'Set up an automated recurring bank transfer of $180 on the 1st of every month into a low-cost index ETF to ensure the savings are locked into compounding immediately.' },
    ],
  }),

  createMoneySim({
    slug: 'bonus-investing',
    title: 'What If I Invest My Annual Bonus? (Lump-Sum Compounding)',
    description: 'Calculate the lifetime net worth of investing year-end bonuses instead of spending them.',
    explanation: 'Year-end bonuses and annual performance incentives provide significant capital injections. Discover how investing your bonus every year accelerates your financial independence timeline.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Annual Bonus Invested', type: 'number', defaultValue: 5000, min: 500, max: 100000, step: 500, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(15),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['invest-lump-sum', 'fire-number', 'step-up-sip-10', 'dividend-investing'],
    faqs: [
      { question: 'What is the "Bonus Trap" and how do I avoid it?', answer: 'The bonus trap occurs when workers mentally allocate unearned bonuses to lifestyle upgrades before receiving them. Avoid this by committing to invest at least 70% of every bonus into compounding assets.' },
      { question: 'How are bonuses taxed compared to regular salary?', answer: 'In many jurisdictions, bonuses are withheld at higher supplemental tax rates (e.g., 22% federal in the US). However, your true tax liability is reconciled on your annual tax return based on your overall bracket.' },
      { question: 'Should I use my annual bonus to pay down debt or invest?', answer: 'If you carry high-interest credit card debt (>10%), use 100% of the bonus to pay it off. If your debt is low-interest (<5% mortgage or student loan), investing in index funds yields higher expected returns.' },
      { question: 'How much does investing a $5,000 annual bonus yield in 15 years?', answer: 'Investing $5,000 annually at a 12% return accumulates approximately $186,000 in 15 years, with your out-of-pocket deposits totalling $75,000.' },
      { question: 'Can I invest my bonus pre-tax into retirement accounts?', answer: 'Yes. You can instruct your payroll department to direct up to statutory limits of your bonus directly into your 401(k) or traditional retirement account pre-tax.' },
    ],
  }),

  createMoneySim({
    slug: '15-15-15-rule',
    title: 'What If I Use the 15x15x15 Rule? (The $1 Crore Benchmark)',
    description: 'Explore the famous 15x15x15 mutual fund wealth formula.',
    explanation: 'The 15x15x15 rule states that investing $15,000 monthly for 15 years at a 15% annual return generates exactly $10,000,000 (1 Crore). Explore the math and test realistic market assumptions.',
    freq: 12,
    inputs: [
      { name: 'monthlySip', label: 'Monthly SIP Amount', type: 'number', defaultValue: 1500, min: 100, max: 20000, step: 100, prefix: '$', validation: [] },
      defaultRateSlider(15),
      defaultYearsSlider(15),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['start-sip-at-20', 'step-up-sip-10', 'invest-in-index', 'fire-number'],
    faqs: [
      { question: 'Is a 15% annual return realistic over 15 years?', answer: 'In developing equity markets (like India\'s Nifty 50 or BSE Sensex), historical long-term returns have averaged 12% to 14%. In the US S&P 500, nominal returns have averaged 10% to 11%. A 15% target is aggressive but achievable in high-growth equity blends.' },
      { question: 'What happens if the actual return is 12% instead of 15%?', answer: 'At 12% annualized return, investing $1,500 monthly for 15 years accumulates ~$750,000. To reach $1,000,000 at 12%, you simply extend the duration by 3 years to year 18.' },
      { question: 'What is the 15x15x30 extension rule?', answer: 'If you maintain the exact same $1,500 monthly investment for 30 years (instead of 15) at 15%, your corpus explodes from $1 Million to over $10 Million due to the compounding hockey stick.' },
      { question: 'How should taxes be accounted for under the 15x15x15 rule?', answer: 'In India, equity mutual fund capital gains exceeding ₹1.25 Lakhs per year are taxed at 12.5% Long-Term Capital Gains (LTCG) tax. In the US, federal LTCG rates range from 0% to 20% depending on income.' },
      { question: 'Which fund categories are best suited for pursuing 15% returns?', answer: 'A blend of broad-market index funds, large-and-mid-cap funds, and flexi-cap funds provides broad diversification while maintaining high economic growth participation.' },
    ],
  }),

  createMoneySim({
    slug: 'post-office-mis',
    title: 'What If I Use Post Office Monthly Income Scheme (POMIS)?',
    description: 'Calculate guaranteed monthly income from sovereign government post office deposits.',
    explanation: 'The Post Office Monthly Income Scheme (POMIS) provides 100% sovereign-guaranteed monthly cash payouts on lump sum deposits. Model reliable fixed cash flow for retirees and conservative planners.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Lump Sum Deposit', type: 'number', defaultValue: 900000, min: 10000, max: 900000, step: 10000, prefix: '₹', validation: [] },
      { name: 'rate', label: 'Government POMIS Rate', type: 'slider', defaultValue: 7.4, min: 7.4, max: 7.4, step: 0.1, suffixStr: '%', validation: [] },
      defaultYearsSlider(5),
    ],
    defaultCurrencyCode: 'INR',
    isCurrencyLocked: true,
    fixedRate: 7.4,
    relatedSlugs: ['max-out-ppf', 'gold-bonds', 'invest-lump-sum', 'dividend-investing'],
    faqs: [
      { question: 'What is the maximum investment limit in POMIS?', answer: 'In India, the statutory deposit ceiling for POMIS is ₹9 Lakhs for a single account and ₹15 Lakhs for a joint account held by two individuals.' },
      { question: 'How is the monthly interest paid out?', answer: 'Interest is calculated annually at the government rate (currently 7.4%) and credited directly into your linked Post Office savings bank account on a monthly basis.' },
      { question: 'Is POMIS interest taxable?', answer: 'Yes. The monthly interest earned from POMIS is added to your total income and taxed at your applicable income tax slab rates. There is no TDS deduction at source by the Post Office.' },
      { question: 'What is the lock-in period for POMIS?', answer: 'The scheme has a statutory 5-year tenure. Premature closure is permitted after 1 year with a 2% deduction between years 1 and 3, and a 1% deduction between years 3 and 5.' },
      { question: 'How does POMIS compare to Senior Citizens Savings Scheme (SCSS)?', answer: 'SCSS offers higher interest rates (typically ~8.2%) but is restricted to individuals aged 60 and older. POMIS is open to all adult citizens regardless of age.' },
    ],
  }),

  createMoneySim({
    slug: 'gold-bonds',
    title: 'What If I Buy Sovereign Gold Bonds (SGB)? (Gold + 2.5% Interest)',
    description: 'Compare Sovereign Gold Bonds with physical gold and calculate your sovereign return.',
    explanation: 'Sovereign Gold Bonds (SGBs) represent government-backed debt securities denominated in grams of gold. Earn a fixed 2.5% annual coupon on top of pure bullion price appreciation.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Initial Investment in SGBs', type: 'number', defaultValue: 50000, min: 10000, max: 5000000, step: 10000, prefix: '₹', validation: [] },
      { name: 'rate', label: 'Gold Appreciation Rate + 2.5%', type: 'slider', defaultValue: 10.5, min: 2.5, max: 25, step: 0.5, suffixStr: '%', validation: [] },
      defaultYearsSlider(8),
    ],
    defaultCurrencyCode: 'INR',
    relatedSlugs: ['max-out-ppf', 'post-office-mis', 'invest-lump-sum', 'rent-vs-buy'],
    faqs: [
      { question: 'Why are Sovereign Gold Bonds superior to physical jewelry or gold coins?', answer: 'SGBs eliminate making charges (10% to 18%), purity deductions, and locker fees. Furthermore, SGBs pay a guaranteed 2.5% annual interest on the initial nominal price, which physical gold cannot provide.' },
      { question: 'Is capital gains tax exempted on Sovereign Gold Bonds?', answer: 'Yes. If held until full maturity (8-year statutory tenure), the entire capital appreciation on SGBs is 100% exempt from Long-Term Capital Gains (LTCG) tax for individual investors.' },
      { question: 'Can SGBs be sold before the 8-year maturity?', answer: 'Yes. Early redemption with the Reserve Bank of India (RBI) is permitted after the 5th year on coupon payment dates. SGBs are also listed on stock exchanges (NSE/BSE) for secondary market trading.' },
      { question: 'How is the annual 2.5% interest coupon paid?', answer: 'The interest is calculated on the initial nominal issue price and credited semi-annually directly into your registered bank account.' },
      { question: 'What percentage of an investment portfolio should be allocated to gold?', answer: 'Most institutional asset allocators recommend allocating 5% to 10% of total portfolio value to gold as a hedge against inflation and currency debasement.' },
    ],
  }),

  createMoneySim({
    slug: 'rent-vs-buy',
    title: 'What If I Rent and Invest the Downpayment Instead?',
    description: 'A quantitative analysis comparing real estate homeownership against renting and equity compounding.',
    explanation: 'Homeownership carries substantial unrecoverable costs: property taxes, mortgage interest, insurance, and maintenance. Model the wealth generated by renting and investing your down payment into index funds.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Down Payment Invested in Equities', type: 'number', defaultValue: 50000, min: 10000, max: 1000000, step: 10000, prefix: '$', validation: [] },
      defaultRateSlider(12),
      defaultYearsSlider(20),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['delay-gratification', 'invest-lump-sum', 'invest-in-index', 'fire-number'],
    faqs: [
      { question: 'What is the 5% Rule for comparing renting vs. buying a home?', answer: 'The 5% rule states that unrecoverable housing costs total roughly 5% of property value per year: ~1% property tax + ~1% maintenance/repairs + ~3% cost of capital. If equivalent annual rent is less than 5% of the purchase price, renting is mathematically advantageous.' },
      { question: 'Why does investing the down payment often beat home price appreciation?', answer: 'Historically, residential real estate appreciation averages 3% to 5% annually (roughly keeping pace with inflation), whereas broad-market equity index funds average 10% to 12% over rolling 20-year periods.' },
      { question: 'Isn\'t rent just "throwing money away"?', answer: 'Rent pays for shelter, mobility, and zero maintenance liability. Mortgage payments are also heavily "thrown away" in the first 10 years toward non-equity amortization: bank interest, property taxes, and HOA fees.' },
      { question: 'When does buying a home make superior financial sense?', answer: 'Buying makes sense if you plan to stay in the exact same location for 10+ years, local price-to-rent ratios are low (<15), and you value domestic stability over investment liquidity.' },
      { question: 'How should the monthly difference between rent and EMI be treated?', answer: 'The mathematical outperformance of renting only works if you actually invest the monthly difference between your rent and what an equivalent mortgage/maintenance payment would have been.' },
    ],
  }),

  createMoneySim({
    slug: 'dividend-investing',
    title: 'What If I Reinvest All Dividends? (DRIP Compounding)',
    description: 'Calculate the exponential power of automated dividend reinvestment plans.',
    explanation: 'Dividends are not just cash payouts—they are powerful compounding engines. Discover how automatically reinvesting dividends into additional shares generates superior multi-decade wealth.',
    freq: 1,
    inputs: [
      { name: 'lumpSumAmount', label: 'Initial Dividend Portfolio Size', type: 'number', defaultValue: 25000, min: 5000, max: 1000000, step: 5000, prefix: '$', validation: [] },
      { name: 'rate', label: 'Blended Yield + Capital Growth', type: 'slider', defaultValue: 13, min: 4, max: 25, step: 0.5, suffixStr: '%', validation: [] },
      defaultYearsSlider(25),
    ],
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['invest-lump-sum', 'invest-in-index', 'bonus-investing', 'step-up-sip-10'],
    faqs: [
      { question: 'What percentage of stock market total return comes from reinvested dividends?', answer: 'According to Hartford Funds and S&P data, reinvested dividends and compound interest accounted for roughly 84% of the total cumulative return of the S&P 500 over the past 50 years.' },
      { question: 'What is a Dividend Reinvestment Plan (DRIP)?', answer: 'A DRIP automatically uses cash dividend distributions to purchase additional shares (or fractional shares) of the issuing company or fund immediately upon payout without transaction commissions.' },
      { question: 'Are dividends taxed if I reinvest them immediately?', answer: 'Yes. In taxable brokerage accounts, dividends are subject to dividend tax in the year received, regardless of whether you withdraw the cash or automatically reinvest it.' },
      { question: 'How does high dividend yield compare to total return index investing?', answer: 'Chasing ultra-high dividend yields (7%+) often exposes investors to troubled companies paying unsustainable distributions. Total-return index funds provide superior tax efficiency and diversification.' },
      { question: 'Can dividend portfolios generate reliable passive income in retirement?', answer: 'Yes. A $1,500,000 portfolio yielding 3.5% generates $52,500 annually in predictable passive cash flow without needing to sell shares during market downturns.' },
    ],
  }),
];
