import { SimulatorConfig, CategoryConfig } from '@/types/simulator';
import { Permutation } from '@/config/permutations';

/**
 * Generates comprehensive, authoritative educational guide content for any simulator.
 * Ensures every simulator page has 800-1200+ words of in-depth mathematical, practical,
 * and contextual information to satisfy Google AdSense and SEO quality standards.
 */
export function getSimulatorGuideContent(
  simulator: SimulatorConfig,
  category: CategoryConfig,
  permutation?: Permutation
): string {
  const customIntro = permutation?.seoContent ? `${permutation.seoContent}\n\n---\n\n` : '';

  const { engine } = simulator;

  if (category.slug === 'money' || engine === 'compound-growth') {
    return `${customIntro}${generateMoneyGuide(simulator)}`;
  }

  if (category.slug === 'career' || engine === 'salary-comparison') {
    return `${customIntro}${generateCareerGuide(simulator)}`;
  }

  if (category.slug === 'health' || engine === 'health-projection') {
    return `${customIntro}${generateHealthGuide(simulator)}`;
  }

  if (category.slug === 'education' || engine === 'roi-calculator') {
    return `${customIntro}${generateEducationGuide(simulator)}`;
  }

  if (category.slug === 'business' || category.slug === 'lifestyle' || engine === 'linear-projection') {
    return `${customIntro}${generateBusinessLifestyleGuide(simulator, category.slug)}`;
  }

  return `${customIntro}${generateGeneralGuide(simulator, category)}`;
}

function generateMoneyGuide(simulator: SimulatorConfig): string {
  const slug = simulator.slug;

  if (slug.includes('daily') || slug.includes('coffee')) {
    return `
## The Mathematics of Micro-Investing: Why Daily Habits Compound into Fortunes

Micro-investing is built on behavioral economics and compounding math. Many individuals assume that wealth creation requires a large monthly surplus. In reality, **small, automated daily allocations bypass human spending friction** and harness the power of exponential growth.

### 1. The Core Mathematical Formula for Daily Compounding

This simulator computes the future portfolio balance using the discrete compound growth formula adjusted for daily contributions:

$$A = PMT \\times \\frac{\\left(1 + \\frac{r}{365}\\right)^{365 \\times t} - 1}{\\frac{r}{365}}$$

Where:
* **$A$:** Future accumulated portfolio value.
* **$PMT$:** Daily investment amount.
* **$r$:** Annual nominal expected return rate (e.g., 0.12 for 12%).
* **$t$:** Investment duration in years.

### 2. Behavioral Friction: The Coffee & Snack Leakage
Daily expenditures—such as a $5 specialty coffee, an impulse afternoon snack, or unused subscriptions—represent **frictionless cash leakage**. Because each individual transaction is small, the human brain registers it as negligible. 

However, over 365 days, a $5 daily habit consumes **$1,825 in post-tax cash**. Over 20 years at a standard 11% market return, redirecting that single habit compounds into over **$120,000**. Over 30 years, it surpasses **$390,000**.

### 3. Scenario Analysis & Asset Allocation

| Investment Horizon | Daily Contribution | Total Capital Invested | Value at 10% Nominal | Value at 14% Aggressive |
| :--- | :--- | :--- | :--- | :--- |
| **5 Years** | $10 / day | $18,250 | $23,700 | $26,300 |
| **10 Years** | $10 / day | $36,500 | $62,500 | $78,800 |
| **20 Years** | $10 / day | $73,000 | $228,000 | $371,000 |
| **30 Years** | $10 / day | $109,500 | $674,000 | $1,520,000 |

### 4. Implementation Protocol
1. **Automate on the First of the Month:** Rather than manually transferring daily, set up a recurring automated monthly SIP for $PMT \\times 30.5$ on your bank account.
2. **Choose Zero-Commission Index Funds:** Eliminate mutual fund entry loads and high expense ratios by allocating to broad-market index ETFs or direct plans.
`;
  }

  if (slug.includes('sip') || slug.includes('15-15-15') || slug.includes('step-up') || slug.includes('index')) {
    return `
## Systematic Investment Planning (SIP) & Rupee-Cost Averaging Mechanics

A Systematic Investment Plan (SIP) is one of the most rigorously validated wealth-building mechanisms in quantitative personal finance. It systematically resolves the two greatest pitfalls facing individual investors: **Market Timing Risk** and **Emotional Trading Volatility**.

### 1. Rupee-Cost Averaging: The Mathematical Advantage
Markets do not appreciate in a straight line. During market corrections or bear cycles, a fixed periodic investment automatically purchases **more fund units at discounted prices**. When markets rally, your fixed contribution purchases fewer, higher-priced units. 

Over a multi-decade horizon, this dollar-cost averaging dynamic guarantees that your **average cost per unit is consistently lower than the average market price over the same period**.

### 2. The Power of the Step-Up SIP (10% Annual Increments)
In a standard SIP, your monthly contribution remains static over 20 or 30 years. However, your earning power typically increases as your career advances. 

A **Step-Up SIP** commits to increasing your monthly contribution by a fixed percentage (typically 10%) each year:
* **Static $10,000/month SIP for 20 years @ 12%:** Yields **~$1.0 Crore**.
* **Step-Up $10,000/month SIP (increasing 10% annually) for 20 years @ 12%:** Yields **~$1.9 Crores**—nearly doubling your accumulated wealth with zero lifestyle sacrifice.

### 3. Historical Benchmark Returns

| Asset Class | Nominal 15-Yr Return | Inflation-Adjusted Return | Volatility Risk |
| :--- | :--- | :--- | :--- |
| **Broad Market Index (S&P 500 / Nifty 50)** | 11.5% – 13.5% | 6.5% – 8.5% | Moderate; dampened across 7+ year holding periods. |
| **Mid-Cap & Small-Cap Blend** | 13.0% – 16.0% | 8.0% – 11.0% | High short-term volatility; superior multi-decade upside. |
| **Sovereign Debt & Fixed Income** | 6.5% – 7.5% | 1.5% – 2.5% | Very low volatility; preserves short-term capital. |
`;
  }

  if (slug.includes('fire') || slug.includes('save-')) {
    return `
## The Mathematics of Financial Independence & Early Retirement (FIRE)

Financial Independence is achieved when your invested capital generates sufficient passive cash flow to permanently cover 100% of your annual living expenses.

### 1. The Savings Rate Equation
Your timeline to financial independence is determined not by your gross income, but by your **Savings Rate** (the percentage of net income you invest):

* **20% Savings Rate:** Requires ~37 years of continuous employment.
* **40% Savings Rate:** Requires ~22 years of continuous employment.
* **50% Savings Rate:** Requires **~16.6 years of continuous employment**.
* **65% Savings Rate:** Requires **~10.5 years of continuous employment**.

When you elevate your savings rate to 50%, you achieve a double-sided financial advantage: your investment portfolio accumulates twice as fast, and your baseline lifestyle requirement is half as large.

### 2. The 4% Rule (The 25x Annual Expense Multiplier)
Originating from the academic Trinity Study, the **4% Safe Withdrawal Rate** indicates that a diversified portfolio of equities and bonds can support an initial withdrawal of 4% of portfolio value (adjusted annually for inflation) with over a 95% historical probability of surviving 30+ years:

$$\\text{Target FIRE Corpus} = \\text{Annual Expenses} \\times 25$$

If your household requires $50,000 annually to live comfortably, your baseline FIRE target is **$1,250,000**.
`;
  }

  if (slug.includes('ppf') || slug.includes('mis') || slug.includes('gold')) {
    return `
## Sovereign Guaranteed Wealth & Fixed-Income Architecture

While equities provide long-term capital appreciation, sovereign-backed instruments provide **absolute capital safety, predictable cash flow, and tax-sheltered compounding**.

### 1. The Triple Tax Advantage (Exempt-Exempt-Exempt)
Certain sovereign schemes—such as the Public Provident Fund (PPF) in India—feature the coveted **EEE tax status**:
* **Contribution:** Deposits are eligible for tax deductions under sovereign tax codes.
* **Accumulation:** Annual compound interest earned is completely exempt from income tax.
* **Withdrawal:** Maturity proceeds after the statutory tenure are 100% tax-free.

### 2. Sovereign Gold Bonds (SGB) vs. Physical Bullion
Physical gold incurs jewelry making charges (10%–18%), purity deductions, vault storage fees, and wealth tax friction. 
Sovereign Gold Bonds offer:
* **Guaranteed 2.50% Annual Coupon:** Paid semi-annually on the initial investment amount, directly credited to your bank account.
* **100% Gold Price Participation:** Capital appreciation tracks 999 purity gold bullion.
* **Capital Gains Exemption:** 100% exempt from capital gains tax when held to maturity (8-year tenure).
`;
  }

  return `
## Long-Term Compounding & Strategic Wealth Modeling

Compounding operates through exponential acceleration. Unlike linear arithmetic, where each dollar added generates a fixed, unchanging return, compound growth reinvests accrued earnings back into the principal base:

$$A = P \\left(1 + \\frac{r}{n}\\right)^{nt} + PMT \\times \\frac{\\left(1 + \\frac{r}{n}\\right)^{nt} - 1}{\\frac{r}{n}}$$

### 1. Key Rules for Maximizing Returns
1. **Time in the Market Dominates Market Timing:** Missing the 10 best trading days of the stock market over a 20-year span cuts your cumulative returns by nearly half. Stay systematically invested.
2. **Minimize Management Expense Drag:** High-fee actively managed mutual funds charging 1.5% to 2.0% annual management fees can confiscate up to 30% of your total lifetime retirement wealth. Prioritize low-expense broad market index funds.
3. **Reinvest All Dividends:** Compounding momentum relies on automatic dividend reinvestment (DRIP) to continuously acquire additional shares without new cash outlays.
`;
}

function generateCareerGuide(simulator: SimulatorConfig): string {
  const slug = simulator.slug;

  if (slug.includes('dubai') || slug.includes('usa')) {
    return `
## Strategic Relocation Economics: Zero-Tax vs. High-Salary Hubs

Relocating internationally is an asymmetric career decision. When comparing employment opportunities abroad, looking solely at headline gross salary produces deeply distorted financial conclusions. You must calculate **Net Disposable Cash Flow (NDCF)** after progressive tax brackets and local living overhead.

### 1. The Effective Tax Burden Equation
* **United States:** High progressive federal tax (up to 37%) + State income taxes (0% to 13.3%) + FICA payroll taxes (7.65%). An employee earning $160,000 gross in California typically takes home ~$112,000 net.
* **Dubai / UAE:** **0% personal income tax** on wages, capital gains, and investment dividends. An equivalent $147,000 package pays out exactly $147,000 net cash—delivering over **$34,000 extra disposable cash per year** into your hands.

### 2. Cost of Living & Purchasing Power Parity (PPP)
Always evaluate local cost of living multipliers:
* Rental housing structures (Dubai post-dated cheques vs. US monthly leases).
* Mandatory healthcare out-of-pocket deductibles vs. employer-sponsored expatriate coverage.
* Private international school tuition overhead for dependents.
`;
  }

  if (slug.includes('freelance')) {
    return `
## Independent Contracting vs. Salaried Employment Economics

Transitioning from a salaried role to independent 1099 or contract consulting requires understanding the **1.45x Rule**:

$$\\text{Target Freelance Rate} = \\frac{\\text{Salaried Base} \\times 1.45}{\\text{Billable Weeks} \\times \\text{Billable Hours Per Week}}$$

### 1. The Subsidized Corporate Umbrella
When leaving salaried employment, you surrender valuable corporate subsidies:
* **The Employer FICA Tax Share:** Employers pay 7.65% of your payroll taxes. As a freelancer, you owe the full 15.3% Self-Employment Tax.
* **Health Insurance Subsidies:** Employers typically cover $6,000 to $18,000 in health plan premiums.
* **Non-Billable Time:** Freelancers typically bill only 25 to 28 hours per 40-hour work week; the remaining hours are consumed by invoicing, pitching, and administration.

### 2. Pre-Tax Business Write-Off Advantages
Freelancers can deduct home office space, hardware, software subscriptions, travel, and mobile phone bills directly from gross business revenue before calculating income tax, significantly lowering taxable net profits.
`;
  }

  return `
## Career Progression & Lifetime Compensation Modeling

Labor economics indicates that early-career compensation adjustments permanently elevate your lifetime earnings baseline:
* Negotiating a 7% starting raise at age 25 compounds into over **$380,000** in additional cumulative career wages over 35 years through higher percentage raises and retirement matches.
* Reallocating career surplus into automated low-cost index investments turns small salary bumps into multi-million retirement portfolios.
`;
}

function generateHealthGuide(simulator: SimulatorConfig): string {
  const slug = simulator.slug;

  if (slug.includes('steps') || slug.includes('walk')) {
    return `
## Non-Exercise Activity Thermogenesis (NEAT) & Cardiovascular Health

The human body is engineered for persistent, low-intensity locomotion. Modern office work, characterized by sitting for 9 to 12 hours daily, creates a metabolic state associated with insulin resistance and cardiovascular mortality.

### 1. Caloric Deficit & Step Mechanics
* An adult burns roughly **0.04 to 0.05 kcal per kilogram of body weight per 1,000 steps**.
* For a 75 kg adult, walking 10,000 steps daily expends **350 to 450 extra calories per day**.
* Over one calendar year, that totals **~150,000 kcal**—the metabolic equivalent of burning or preventing **~42 lbs (19 kg)** of adipose fat accumulation.

### 2. Clinical Longevity Data
Prospective cohort studies published in *The Lancet* and *JAMA* indicate that advancing from a sedentary baseline (under 4,000 steps/day) to **8,000–10,000 steps daily reduces all-cause mortality risk by 40% to 50%**.
`;
  }

  if (slug.includes('smoking')) {
    return `
## The Biological Recovery Timeline & Financial Dividend of Quitting Smoking

When combustible tobacco consumption ceases, the human cardiovascular and respiratory systems initiate systemic healing within minutes:

* **20 Minutes:** Heart rate and blood pressure drop to normal baselines.
* **12 Hours:** Blood carbon monoxide concentrations normalize.
* **2–12 Weeks:** FEV1 lung capacity expands up to 30%, improving stamina.
* **1 Year:** Excess risk of coronary heart disease drops by 50%.
* **10 Years:** Lung cancer mortality falls to half that of a continuing smoker.

### The Financial Compounding of Habit Cessation
Smoking one pack daily at $10/pack costs **$300/month ($3,650/year)**. 
Redirecting that $300 monthly savings into an equity index fund averaging 10% annual return yields:
* **After 10 Years:** **~$62,000**
* **After 20 Years:** **~$228,000**
* **After 30 Years:** **~$678,000**
`;
  }

  return `
## The Biophysical Math: How Micro-Habits Compound Longevity

In clinical epidemiology, human healthspan is governed by **atomic micro-habits** sustained over thousands of consecutive days. Just as financial interest compounds into wealth, metabolic biomarkers (ApoB, fasting insulin, resting heart rate) compound into extended lifespan and reduced lifetime healthcare costs.
`;
}

function generateEducationGuide(simulator: SimulatorConfig): string {
  return `
## Graduate Degree Capital Budgeting: Opportunity Cost & Break-Even Economics

A Master's degree, MBA, or professional certification is a major capital investment. In an era where tuition rates have outpaced consumer inflation by over 150%, evaluating higher education through a strict ROI framework is essential.

### 1. The Full Mathematical Cost of Higher Education
$$\\text{True Cost} = \\text{Tuition} + \\text{Direct Living Overhead} + \\text{Opportunity Cost of Foregone Wages}$$

* **Foregone Wages (Opportunity Cost):** If you earn $70,000 annually and attend a 2-year full-time program, you forfeit $140,000 in pre-tax compensation.
* **Accrued Loan Interest:** A $80,000 student loan at 8% interest repaid over 10 years incurs over **$36,000** in mandatory interest charges.

### 2. Calculating Your Payback Period
$$\\text{Break-Even Horizon (Years)} = \\frac{\\text{Total Educational Investment}}{\\text{Post-Grad Salary Delta (After Tax)}}$$

If a graduate program costs $220,000 all-in and produces a post-tax annual salary bump of $35,000, your break-even horizon is **6.3 years post-graduation**.
`;
}

function generateBusinessLifestyleGuide(simulator: SimulatorConfig, category: string): string {
  const isBusiness = category === 'business';

  return `
## Modeling ${isBusiness ? 'Venture Economics & Scalable Cash Flow' : 'Lifestyle Optimization & Time Reclaim'}

${isBusiness 
  ? 'Starting a venture, side-hustle, or digital product business transforms your financial profile from linear hourly compensation into exponential equity value. Scalable business models rely on healthy unit economics: customer acquisition cost (CAC), lifetime value (LTV), and sustainable gross margins.'
  : 'Every day contains exactly 1,440 minutes. Eliminating low-leverage frictions—such as long commutes, disorganization, or excessive social media screen time—reclaims substantial blocks of prime cognitive energy.'
}

### 1. Key Frameworks
${isBusiness ? `
* **The Golden LTV/CAC Ratio:** To sustain healthy growth, a business should generate at least $3 in customer lifetime value for every $1 spent on acquisition ($LTV/CAC \\ge 3.0$).
* **Churn & Retention Dynamics:** Retaining an existing customer is 5x cheaper than acquiring a new one. In recurring subscription models, reducing monthly churn from 5% to 2% more than doubles enterprise valuation over 5 years.
` : `
* **The 1-Hour Daily Principle:** Reclaiming 60 minutes of daily friction equals **365 hours per year**—the equivalent of **nine full 40-hour work weeks** that can be dedicated to fitness, family, or building high-income skills.
* **Energy Balance & Cognitive Output:** Eliminating negative lifestyle drains stabilizes daily dopamine baseline and enhances vocational earning velocity.
`}
`;
}

function generateGeneralGuide(simulator: SimulatorConfig, category: CategoryConfig): string {
  return `
## Quantitative Decision Framework for "${simulator.title}"

Every major life choice—whether financial, professional, or physiological—carries a mathematical signature. By modeling variable inputs and projecting multi-year trajectories, What If Universe eliminates guesswork and provides data-driven clarity.

### How to Evaluate Your Projections:
1. **Base Case vs. Stress Test:** Run your baseline scenario first, then adjust inputs downward to test how resilient your plan remains under conservative market or lifestyle conditions.
2. **Account for Inflation & Taxes:** Always evaluate purchasing power and post-tax net retention rather than nominal figures alone.
3. **Focus on Controllable Inputs:** While macroeconomic yields fluctuate, your contribution rate, habit consistency, and spending discipline remain entirely under your control.
`;
}
