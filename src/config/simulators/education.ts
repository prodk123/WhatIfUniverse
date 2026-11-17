import { SimulatorConfig, InputField } from '@/types/simulator';

interface EducationSimOptions {
  slug: string;
  title: string;
  desc: string;
  explanation: string;
  inputs: InputField[];
  defaultCurrencyCode?: string;
  notice?: string;
  relatedSlugs?: string[];
  faqs: { question: string; answer: string }[];
}

const createEducationSim = (options: EducationSimOptions): SimulatorConfig => {
  const {
    slug,
    title,
    desc,
    explanation,
    inputs,
    defaultCurrencyCode = 'USD',
    notice,
    relatedSlugs = [],
    faqs,
  } = options;

  return {
    slug,
    title,
    category: 'education',
    description: desc,
    explanation,
    inputs,
    engine: 'roi-calculator',
    engineConfig: {},
    defaultCurrencyCode,
    notice,
    chartType: 'area',
    chartKeys: {
      xAxis: 'year',
      lines: [
        { key: 'noDegreeWealth', label: 'Wealth Without Degree', color: '#9CA3AF' },
        { key: 'degreeWealth', label: 'Wealth With Degree', color: '#9333EA' },
      ],
    },
    insights: [],
    faqs,
    relatedSlugs,
  };
};

const defaultLoanRate: InputField = { 
  name: 'loanInterestRate', 
  label: 'Student Loan Interest Rate', 
  type: 'slider', 
  defaultValue: 7.5, 
  min: 0, 
  max: 18, 
  step: 0.5, 
  suffixStr: '%', 
  validation: [] 
};

const defaultYears: InputField = { 
  name: 'years', 
  label: 'Years to Project', 
  type: 'slider', 
  defaultValue: 15, 
  min: 5, 
  max: 30, 
  step: 1, 
  suffixStr: ' years', 
  validation: [] 
};

export const educationSimulators: SimulatorConfig[] = [
  createEducationSim({
    slug: 'masters-in-usa',
    title: 'What If I Do My Master\'s in USA?',
    desc: 'Calculate the comprehensive ROI, tuition amortization, and OPT/H-1B salary payoff of a US graduate degree.',
    explanation: 'Pursuing a Master\'s in the United States requires factoring in international tuition premiums, living expenditures, foregone home country income, and currency conversion advantages under STEM OPT and H-1B compensation structures.',
    defaultCurrencyCode: 'USD',
    notice: 'Factors in international student loan interest (7-12%), living stipends, and US tech starting compensations.',
    relatedSlugs: ['masters-in-dubai', 'pursue-masters-degree', 'get-mba', 'move-to-usa'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Annual Salary in Home Country (USD Eq.)', type: 'number', defaultValue: 15000, min: 0, max: 80000, step: 2000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total US Degree Cost (Tuition + Living for 2 Yrs)', type: 'number', defaultValue: 95000, min: 30000, max: 250000, step: 5000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Duration of US Degree', type: 'slider', defaultValue: 2, min: 1, max: 4, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected US Post-Graduation Salary (Annual)', type: 'number', defaultValue: 115000, min: 60000, max: 350000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'What is the average break-even timeline for an MS in the US?', answer: 'For STEM graduates securing market-rate tech or engineering roles ($105,000–$125,000 starting), break-even typically occurs within 3.5 to 5.5 years post-graduation after accounting for living costs, taxes, and loan repayments.' },
      { question: 'How does STEM OPT extend the return on investment window?', answer: 'STEM OPT grants up to 36 months of employment authorization in the US without requiring immediate H-1B visa lottery selection, providing three chances to enter the lottery while paying off educational debt in US dollars.' },
      { question: 'What is the total economic cost including opportunity cost?', answer: 'Total economic cost equals tuition ($60,000–$100,000) + mandatory health insurance and housing ($30,000–$40,000) + foregone salary back home ($30,000–$50,000) + accrued loan interest ($15,000–$35,000).' },
      { question: 'What happens if a graduate fails to secure an H-1B visa?', answer: 'Graduates often transition to multinational employers with overseas offices (Canada, UK, Europe, or home country) or leverage Canadian Express Entry, which awards significant points for US graduate degrees and North American work experience.' },
      { question: 'How do progressive US federal and state taxes impact net take-home pay?', answer: 'A $115,000 salary incurs roughly 24% to 32% in combined federal, state, and FICA payroll taxes depending on state residency (e.g. 0% state income tax in Texas/Washington vs. 9% in California), yielding $78,000–$87,000 in net disposable compensation.' },
    ],
  }),

  createEducationSim({
    slug: 'masters-in-dubai',
    title: 'What If I Do My Master\'s in Dubai?',
    desc: 'The tax-free financial trajectory, zero-tax savings rate, and break-even horizon of studying in Dubai.',
    explanation: 'Dubai offers accredited international university campuses with 0% personal income tax, lower educational debt burdens, and direct access to Middle Eastern corporate hubs.',
    defaultCurrencyCode: 'AED',
    notice: 'Calculations modeled in AED (1 AED ≈ 0.27 USD) reflecting zero personal income tax on graduate earnings.',
    relatedSlugs: ['masters-in-usa', 'pursue-masters-degree', 'move-to-dubai', 'get-mba'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Annual Salary in Home Country (AED Eq.)', type: 'number', defaultValue: 45000, min: 10000, max: 200000, step: 5000, prefix: 'AED', validation: [] },
      { name: 'tuitionCost', label: 'Total Dubai Degree Cost (Tuition + Living)', type: 'number', defaultValue: 140000, min: 40000, max: 400000, step: 10000, prefix: 'AED', validation: [] },
      { name: 'studyYears', label: 'Duration of Dubai Degree', type: 'slider', defaultValue: 1.5, min: 1, max: 3, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Dubai Annual Salary (Tax-Free)', type: 'number', defaultValue: 180000, min: 60000, max: 600000, step: 10000, prefix: 'AED', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'How does 0% personal income tax accelerate debt payoff in Dubai?', answer: 'In Dubai, 100% of your gross compensation is take-home pay. A graduate earning 180,000 AED ($49,000 USD) keeps the full amount, allowing 40% to 50% of total salary to be directed immediately toward wiping out student debt.' },
      { question: 'What international universities operate accredited branch campuses in Dubai?', answer: 'Prominent institutions include University of Birmingham Dubai, Heriot-Watt University, Wollongong University Dubai, Rochester Institute of Technology (RIT) Dubai, and Middlesex University Dubai.' },
      { question: 'What are the post-study work visa rules in the UAE?', answer: 'The UAE offers a 10-year Golden Visa for exceptional university graduates with GPAs of 3.8+, and standard 2 to 3-year green work visas sponsored by employers across free zones and mainland entities.' },
      { question: 'How do living costs in Dubai compare to US student cities?', answer: 'Rent and utilities in Dubai are comparable to mid-tier US metropolitan areas ($1,200 to $1,800/month for shared flats), but public transit is highly subsidized and lifestyle tax burdens are non-existent.' },
      { question: 'Can Dubai work experience transition into European or North American careers?', answer: 'Yes. Global corporate conglomerates (Microsoft, Amazon, Deloitte, PwC, Emirates) maintain major regional headquarters in Dubai Internet City and DIFC, providing prestigious brand equity on global CVs.' },
    ],
  }),

  createEducationSim({
    slug: 'pursue-masters-degree',
    title: 'What If I Pursue a Master\'s Degree?',
    desc: 'The universal mathematical framework evaluating tuition, opportunity cost, and marginal lifetime wage premium.',
    explanation: 'Evaluating whether a postgraduate Master of Science (MS) or Master of Arts (MA) pays off requires rigorous capital budgeting: balancing upfront tuition and foregone wages against the lifetime post-tax credential premium.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['masters-in-usa', 'get-mba', 'online-degree', 'saas-startup'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Salary Without Degree (Annual)', type: 'number', defaultValue: 62000, min: 25000, max: 200000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total Degree Cost (Tuition + Fees + Supplies)', type: 'number', defaultValue: 75000, min: 10000, max: 250000, step: 5000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Program Duration', type: 'slider', defaultValue: 2, min: 1, max: 4, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Salary After Degree (Annual)', type: 'number', defaultValue: 98000, min: 40000, max: 350000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'What is the single biggest financial risk when pursuing a Master\'s?', answer: 'Opportunity cost: the cumulative after-tax compensation and retirement contributions you forfeit while sitting in classrooms. For a worker earning $62,000, a two-year hiatus represents over $100,000 in net lost capital.' },
      { question: 'Which academic fields demonstrate the highest Master\'s degree ROI?', answer: 'According to Georgetown University Center on Education and the Workforce, STEM disciplines (Computer Science, Artificial Intelligence, Electrical Engineering) and Healthcare Informatics offer 40% to 70% wage premiums, whereas Humanities and Fine Arts often yield negative net ROIs.' },
      { question: 'How do employer tuition reimbursement programs alter degree math?', answer: 'Under US IRS Section 127, employers can provide up to $5,250 annually in tax-free educational assistance. Utilizing corporate sponsorships cuts direct capital outlay and eliminates student loan debt completely.' },
      { question: 'Is a Master\'s degree necessary for promotion into senior management?', answer: 'In technical and credentialed fields (biotechnology, data science, specialized engineering), a graduate degree serves as a prerequisite filter. In general business and software engineering, demonstrable portfolio output and leadership track record frequently supersede degrees.' },
      { question: 'How should student loans be structured to minimize lifetime interest?', answer: 'Prioritize federal subsidized loans before private lenders, maintain standard 10-year repayment to avoid prolonged interest compounding, and refinance aggressively once employed if market rates decline.' },
    ],
  }),

  createEducationSim({
    slug: 'get-mba',
    title: 'What If I Get an MBA?',
    desc: 'High upfront capital outlay vs. executive compensation, consulting, and private equity trajectories.',
    explanation: 'A top-tier MBA represents one of the largest capital outlays in postgraduate education ($150,000+ tuition plus $160,000+ foregone compensation). Discover whether elite corporate recruiting and alumni network equity offset the quarter-million-dollar barrier.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['executive-mba', 'pursue-masters-degree', 'cfa-certification', 'masters-in-usa'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Pre-MBA Current Salary (Annual)', type: 'number', defaultValue: 80000, min: 30000, max: 250000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total MBA Cost (Tuition + Living + Travel for 2 Yrs)', type: 'number', defaultValue: 165000, min: 40000, max: 280000, step: 5000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Duration of MBA Program', type: 'slider', defaultValue: 2, min: 1, max: 3, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Post-MBA Base Salary + Signing Bonus', type: 'number', defaultValue: 160000, min: 70000, max: 350000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'Does school ranking (M7 vs. Top 25 vs. Unranked) dictate MBA ROI?', answer: 'Yes, drastically. Top 15 business schools (Harvard, Stanford, Wharton, Kellogg, Booth, Columbia, MIT Sloan) provide direct on-campus pipelines into top-tier management consulting (MBB) and investment banking paying $175,000–$225,000 starting. Unranked programs rarely justify six-figure debt.' },
      { question: 'What is the average break-even horizon for a full-time M7 MBA?', answer: 'With total investment (tuition + opportunity cost) reaching $300,000–$350,000, an annual post-tax wage increase of $50,000 typically produces a financial break-even between 6 and 8 years post-graduation.' },
      { question: 'How much of an MBA\'s value comes from alumni networking vs. classroom curriculum?', answer: 'Surveys of executive recruiters consistently show that 75%+ of an MBA\'s long-term enterprise value derives from peer network access, alumni investor connections, and credential signaling rather than theoretical textbook instruction.' },
      { question: 'How do performance bonuses and equity carry change MBA returns?', answer: 'In private equity, venture capital, and investment banking, base salary represents only 50% to 60% of total compensation. Factoring in annual performance bonuses accelerates the break-even horizon to under 4 years.' },
      { question: 'Should mid-career professionals consider part-time or executive MBAs instead?', answer: 'If your current salary exceeds $110,000, sacrificing two full earning years to attend full-time school creates massive opportunity cost friction. An Executive or Part-Time MBA allows you to preserve your salary while upgrading credentials.' },
    ],
  }),

  createEducationSim({
    slug: 'medical-school',
    title: 'What If I Go to Medical School?',
    desc: 'The multi-year financial sacrifice: 4 years of medical school, low-wage residency, and ultimate physician compensation.',
    explanation: 'Medicine offers extraordinary lifetime earnings stability, but the path requires 4 years of intensive tuition accumulation followed by 3 to 7 years of low-wage residency hours. Model the true break-even horizon across physician specialties.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['law-school', 'pursue-masters-degree', 'fire-number', 'rent-vs-buy'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Baseline Career Salary If You Skipped Med School', type: 'number', defaultValue: 55000, min: 25000, max: 150000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total Medical School Debt (Tuition + Living)', type: 'number', defaultValue: 250000, min: 80000, max: 500000, step: 10000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Combined Med School + Residency Years', type: 'slider', defaultValue: 7, min: 4, max: 11, step: 1, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Attending Physician Salary (Post-Residency)', type: 'number', defaultValue: 275000, min: 150000, max: 700000, step: 10000, prefix: '$', validation: [] },
      defaultLoanRate,
      { name: 'years', label: 'Years to Project', type: 'slider', defaultValue: 25, min: 15, max: 35, step: 1, suffixStr: ' years', validation: [] },
    ],
    faqs: [
      { question: 'What is the average debt burden of graduating medical doctors?', answer: 'According to the Association of American Medical Colleges (AAMC), the median educational debt for graduating medical students exceeds $205,000, with many private medical graduates surpassing $300,000.' },
      { question: 'How much are medical residents paid during residency training?', answer: 'Residents earn an average stipend of $62,000 to $70,000 annually while working 60 to 80 hours per week, meaning their effective hourly wage often falls between $15 and $22 per hour during their 3 to 7 training years.' },
      { question: 'What is the lifetime wealth difference between primary care and surgical specialties?', answer: 'Over a 30-year medical career, procedural specialists (orthopedic surgery, neurosurgery, cardiology) averaging $500,000–$700,000 out-earn primary care pediatricians and internists ($240,000–$280,000) by over $5,000,000 to $8,000,000 in net wealth.' },
      { question: 'How does Public Service Loan Forgiveness (PSLF) affect medical school math?', answer: 'Physicians working at 501(c)(3) non-profit academic medical centers or VA hospitals can enroll in income-driven repayment during residency and have remaining student loan balances forgiven completely tax-free after 10 years of qualifying payments.' },
      { question: 'At what age does the average physician surpass their college peers in net worth?', answer: 'Due to deep debt accumulation and residency opportunity cost, the average physician maintains a negative or zero net worth until age 32–34, surpassing college-educated corporate peers in cumulative net worth between ages 38 and 42.' },
    ],
  }),

  createEducationSim({
    slug: 'law-school',
    title: 'What If I Go to Law School?',
    desc: 'Bimodal legal salary distributions, BigLaw compensation, and law school tuition amortization.',
    explanation: 'Legal salaries follow a strict bimodal distribution: a minority land BigLaw positions starting at $225,000, while the majority enter small firms or government agencies earning $60,000 to $85,000. Discover your risk-adjusted legal degree ROI.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['get-mba', 'medical-school', 'pursue-masters-degree', 'drop-out'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Salary Without Law School', type: 'number', defaultValue: 58000, min: 25000, max: 150000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total 3-Year Law School Cost (Tuition + Living)', type: 'number', defaultValue: 175000, min: 40000, max: 320000, step: 5000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Duration of Law School (J.D.)', type: 'slider', defaultValue: 3, min: 2, max: 4, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Starting Attorney Salary', type: 'number', defaultValue: 125000, min: 50000, max: 250000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'What is the "Bimodal Salary Distribution" in the legal profession?', answer: 'NALP data reveals law salaries form two distinct peaks: Peak 1 sits around $60,000–$80,000 (representing public defense, government, and boutique firms), while Peak 2 spikes at $225,000 (representing national BigLaw associate scale).' },
      { question: 'Which law schools guarantee BigLaw associate hiring rates?', answer: 'The "T14" law schools (Yale, Stanford, Harvard, Chicago, Columbia, NYU, Penn, Virginia, Berkeley, Michigan, Duke, Cornell, Northwestern, Georgetown) consistently place 55% to 75% of their graduating classes directly into high-paying BigLaw firms.' },
      { question: 'What is the typical weekly workload and attrition rate in BigLaw?', answer: 'BigLaw associates typically bill 1,900 to 2,400 hours annually, working 65 to 80 hours per week. High burnout rates cause roughly 50% of junior associates to exit the firm within 3 to 4 years.' },
      { question: 'How do merit scholarships alter the risk-adjusted law school decision?', answer: 'Attending a regional Tier 1 school on a full-tuition scholarship eliminates debt risk entirely, allowing graduates to comfortably accept public interest or regional firm roles without crushing debt servicing.' },
      { question: 'Can an attorney transition easily into corporate business and executive leadership?', answer: 'Yes. In-house legal counsel roles (Vice President of Legal, General Counsel) frequently provide direct pathways to Chief Operating Officer (COO) and Chief Executive Officer (CEO) corporate leadership.' },
    ],
  }),

  createEducationSim({
    slug: 'cfa-certification',
    title: 'What If I Get the CFA Certification?',
    desc: 'The zero-opportunity-cost credential: exam costs, 900+ study hours, and asset management salary surges.',
    explanation: 'The Chartered Financial Analyst (CFA) designation requires passing three grueling levels while working full-time. With zero lost salary (opportunity cost = 0) and low registration costs ($4,000–$6,000), the CFA provides one of the highest ROIs in finance.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['get-mba', 'executive-mba', 'pursue-masters-degree', 'invest-in-index'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Financial Analyst Salary (Annual)', type: 'number', defaultValue: 72000, min: 35000, max: 200000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total CFA Registration, Exam Fees & Prep Materials', type: 'number', defaultValue: 6000, min: 2000, max: 15000, step: 500, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Years Taken Off Work (0 because you work while studying)', type: 'slider', defaultValue: 0, min: 0, max: 0, step: 1, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Salary After Earning Charter', type: 'number', defaultValue: 108000, min: 50000, max: 300000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'Why does the CFA carry an extraordinarily high Return on Investment?', answer: 'Because candidates study while maintaining full-time employment, the opportunity cost of foregone salary is zero. Achieving a $25,000–$40,000 salary bump against a total financial investment of just $6,000 yields an instant break-even in under 3 months.' },
      { question: 'What is the true non-monetary cost: study hours and pass rates?', answer: 'The CFA Institute estimates each of the three levels requires roughly 300 to 350 hours of study (approx. 1,000 total hours). Historical pass rates hover around 36%–44% for Level 1, 44%–52% for Level 2, and 48%–53% for Level 3.' },
      { question: 'Which finance roles value the CFA designation most?', answer: 'Asset management, equity research, hedge funds, sovereign wealth funds, and private wealth management. For corporate finance or investment banking, an elite MBA often carries broader network utility.' },
      { question: 'How do employers typically support CFA candidates?', answer: 'The majority of reputable investment banks and asset managers fully reimburse exam registration fees, prep courses (Kaplan Schweser, Mark Meldrum), and grant 3 to 5 paid study leave days prior to exam sittings.' },
      { question: 'What work experience is mandatory to use the CFA charter holder title?', answer: 'Passing all three exams is insufficient; candidates must also accrue 4,000 hours of qualified investment decision-making professional work experience over a minimum of 36 months.' },
    ],
  }),

  createEducationSim({
    slug: 'executive-mba',
    title: 'What If I Do an Executive MBA (EMBA)?',
    desc: 'Senior executive credentialing without stepping away from high-six-figure earnings.',
    explanation: 'Designed for experienced managers with 10+ years of leadership, an Executive MBA runs on alternate weekends over 18 to 24 months. You maintain your executive compensation while accelerating your trajectory to the C-suite.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['get-mba', 'cfa-certification', 'pursue-masters-degree', 'saas-startup'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Senior Manager Salary (Annual)', type: 'number', defaultValue: 135000, min: 60000, max: 400000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total EMBA Program Cost', type: 'number', defaultValue: 130000, min: 40000, max: 250000, step: 5000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Opportunity Cost (Years taken off work - usually 0)', type: 'slider', defaultValue: 0, min: 0, max: 1, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Executive Post-EMBA Salary', type: 'number', defaultValue: 195000, min: 80000, max: 600000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'How does an Executive MBA differ fundamentally from a traditional MBA?', answer: 'Traditional MBA cohorts average 27–28 years old with 4–5 years experience and attend full-time. EMBA cohorts average 37–40 years old with 12–15 years managerial experience, meeting on alternate weekends.' },
      { question: 'What percentage of EMBA candidates receive corporate financial sponsorship?', answer: 'According to the Executive MBA Council (EMBAC), roughly 15% receive full employer tuition sponsorship, 40% receive partial reimbursement, and 45% self-fund using executive educational loans.' },
      { question: 'What is the average compensation increase reported by EMBA graduates?', answer: 'Graduates report an average 16% to 22% increase in total compensation by program completion, driven by internal promotions to Director, VP, and General Manager tiers.' },
      { question: 'How manageable is the workload alongside a high-stress corporate job and family?', answer: 'EMBA programs demand 15 to 20 hours of individual prep and group case studies weekly. Success requires explicit alignment with your employer and household to manage schedule friction.' },
      { question: 'Does an EMBA provide the same alumni network privileges as a full-time MBA?', answer: 'Yes. EMBA graduates receive identical degree diplomas, full university alumni access, and often forge closer peer bonds with active corporate decision-makers.' },
    ],
  }),

  createEducationSim({
    slug: 'drop-out',
    title: 'What If I Drop Out of College to Work or Build?',
    desc: 'The trade-off of saving immediate tuition and earning early vs. missing the degree wage premium.',
    explanation: 'Dropping out eliminates remaining university tuition bills and allows you to enter the workforce immediately. Model whether early earnings and self-taught hustle can surpass the structured lifetime college wage premium.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['online-degree', 'saas-startup', 'pursue-masters-degree', 'start-youtube-channel'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Expected Starting Salary After Dropping Out (Annual)', type: 'number', defaultValue: 42000, min: 15000, max: 150000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Tuition & Campus Living Costs Saved by Dropping Out', type: 'number', defaultValue: 50000, min: 5000, max: 200000, step: 5000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Years of College Skipped (Early Earning Headstart)', type: 'slider', defaultValue: 2, min: 0.5, max: 4, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Projected Starting Salary If You Finished the Degree', type: 'number', defaultValue: 72000, min: 30000, max: 200000, step: 5000, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What does economic research reveal about the lifetime college wage premium?', answer: 'Data from the Federal Reserve Bank of New York indicates college graduates earn on average $30,000 more per year than high school graduates, amounting to over $1,200,000 in excess lifetime earnings.' },
      { question: 'When is dropping out mathematically and career-wise justifiable?', answer: 'Dropping out makes sense if: 1) You have built a software product or company with verifiable paying customers; 2) You received a tier-1 technical job offer that doesn\'t require a degree; or 3) Current tuition debt will exceed realistic career earnings.' },
      { question: 'What is the "Survivor Bias" surrounding famous college dropouts?', answer: 'Focusing on Bill Gates or Mark Zuckerberg ignores the statistical reality that they dropped out of Harvard after validating working products with elite investor backing, not to search for entry-level work.' },
      { question: 'How difficult is returning to finish a degree later in life?', answer: 'Most accredited universities allow academic leave for up to 3–5 years without forfeiting earned credits, but balancing adult financial responsibilities makes returning progressively harder.' },
      { question: 'Which industries strictly enforce degree credential gates?', answer: 'Medicine, law, public education, civil and structural engineering, and government administration legally require accredited degrees to hold professional licenses.' },
    ],
  }),

  createEducationSim({
    slug: 'online-degree',
    title: 'What If I Do an Online Degree?',
    desc: 'Calculate the cost-efficiency of accredited asynchronous degrees completed while working.',
    explanation: 'Accredited online degrees (e.g., Georgia Tech OMSCS, UIUC iMBA) provide identical diplomas at a fraction of on-campus tuition with zero foregone salary, eliminating opportunity cost friction.',
    defaultCurrencyCode: 'USD',
    relatedSlugs: ['pursue-masters-degree', 'get-mba', 'cfa-certification', 'drop-out'],
    inputs: [
      { name: 'expectedSalaryWithoutDegree', label: 'Current Salary (You continue working while enrolled)', type: 'number', defaultValue: 65000, min: 25000, max: 200000, step: 5000, prefix: '$', validation: [] },
      { name: 'tuitionCost', label: 'Total Cost of Online Degree Program', type: 'number', defaultValue: 12000, min: 3000, max: 60000, step: 1000, prefix: '$', validation: [] },
      { name: 'studyYears', label: 'Opportunity Cost (Years taken off work - usually 0)', type: 'slider', defaultValue: 0, min: 0, max: 1, step: 0.5, suffixStr: ' years', validation: [] },
      { name: 'postGradSalary', label: 'Expected Salary After Completing Degree', type: 'number', defaultValue: 95000, min: 35000, max: 250000, step: 5000, prefix: '$', validation: [] },
      defaultLoanRate,
      defaultYears,
    ],
    faqs: [
      { question: 'Does a diploma earned online state that it was an "Online" degree?', answer: 'At top universities like Georgia Tech, Illinois, and Purdue, diplomas and transcripts are 100% identical to on-campus degrees and carry zero mention of the word "online".' },
      { question: 'Why are flagship online programs (like OMSCS) so affordable ($7,000-$15,000)?', answer: 'By leveraging asynchronous video lectures and automated grading infrastructure at scale, universities deliver world-class faculty instruction without physical campus overhead.' },
      { question: 'Do employers view online degrees with equal respect as on-campus degrees?', answer: 'Corporate hiring managers consistently respect accredited online degrees from recognized institutions, viewing candidates who balanced rigorous coursework alongside full-time jobs as highly disciplined.' },
      { question: 'What is the completion rate of online master\'s programs?', answer: 'Due to self-paced demands, completion rates hover between 50% and 70%. High success rates require dedicated calendar blocking of 12 to 18 study hours per week.' },
      { question: 'How quickly does an online master\'s pay for itself?', answer: 'Because total tuition is typically under $15,000 and opportunity cost is zero, an average post-graduation salary raise of $15,000 to $30,000 delivers a 100% return on investment within 6 to 12 months.' },
    ],
  }),
];
