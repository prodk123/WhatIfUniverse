import { SimulatorConfig, InputField } from '@/types/simulator';

interface BusinessSimOptions {
  slug: string;
  title: string;
  desc: string;
  explanation: string;
  inputs: InputField[];
  growth: number;
  metricName: string;
  unitName: string;
  audienceName: string;
  platformName: string;
  isPer1000?: boolean;
  relatedSlugs?: string[];
  faqs: { question: string; answer: string }[];
}

const createBusinessSim = (options: BusinessSimOptions): SimulatorConfig => {
  const {
    slug,
    title,
    desc,
    explanation,
    inputs,
    growth,
    metricName,
    unitName,
    audienceName,
    platformName,
    isPer1000 = true,
    relatedSlugs = [],
    faqs,
  } = options;

  return {
    slug,
    title,
    category: 'business',
    description: desc,
    explanation,
    inputs,
    engine: 'linear-projection',
    engineConfig: { type: 'business', baseGrowthRate: growth, metricName, unitName, audienceName, platformName, isPer1000 },
    chartType: 'area',
    chartKeys: {
      xAxis: 'year',
      lines: [
        { key: 'metric', label: 'Monthly Revenue', color: '#EA580C' },
      ],
    },
    insights: [],
    faqs,
    relatedSlugs,
  };
};

const defaultYears: InputField = { 
  name: 'years', 
  label: 'Years to Project', 
  type: 'slider', 
  defaultValue: 3, 
  min: 1, 
  max: 10, 
  step: 1, 
  suffixStr: ' years', 
  validation: [] 
};

export const businessSimulators: SimulatorConfig[] = [
  createBusinessSim({
    slug: 'start-youtube-channel',
    title: 'What If I Start a YouTube Channel?',
    desc: 'Project video production output, audience compounding, and AdSense RPM monetization over 3 years.',
    explanation: 'YouTube operates on compound algorithmic recommendations: your library of evergreen videos generates compounding residual views while newer uploads drive subscriber growth and multi-stream monetization (AdSense, sponsorships, affiliate links).',
    growth: 1.5,
    metricName: 'Subscribers',
    unitName: 'Videos',
    audienceName: 'Views',
    platformName: 'YouTube',
    isPer1000: true,
    relatedSlugs: ['start-blog', 'start-newsletter', 'saas-startup', 'moonlighting'],
    inputs: [
      { name: 'unitsPerMonth', label: 'Videos Published Per Month', type: 'slider', defaultValue: 4, min: 1, max: 20, step: 1, validation: [] },
      { name: 'rpm', label: 'Revenue Per 1,000 Views (RPM)', type: 'number', defaultValue: 6, min: 1, max: 40, step: 0.5, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What is the difference between YouTube CPM and RPM?', answer: 'CPM (Cost Per Mille) is what advertisers pay YouTube per 1,000 ad impressions. RPM (Revenue Per Mille) is what creators actually pocket per 1,000 total video views after YouTube takes its 45% revenue cut and factors in views where no ads played.' },
      { question: 'Which YouTube niches command the highest RPM rates?', answer: 'Personal finance, real estate, software development, B2B SaaS, and e-commerce command $15 to $35+ RPMs due to affluent viewer demographics and high-ticket advertisers. Gaming, comedy, and vlogging average $2 to $5 RPMs.' },
      { question: 'What are the requirements for YouTube Partner Program (YPP) monetization?', answer: 'Channels must reach 1,000 subscribers and either 4,000 valid public watch hours on long-form videos within the past 12 months, or 10 million valid public Shorts views within the past 90 days.' },
      { question: 'How much do direct brand sponsorships pay compared to AdSense?', answer: 'For established channels, brand sponsorships (integrated 60-second mid-roll ads) typically generate 2x to 5x more revenue than YouTube AdSense, charging sponsors $20 to $40 per 1,000 projected views.' },
      { question: 'How long does it take for a new channel to gain algorithmic traction?', answer: 'Data from TubeFilter indicates that reaching 1,000 subscribers requires an average of 152 published videos or 12 to 18 months of disciplined weekly publishing with high click-through rates (CTR > 5%) and retention (> 50%).' },
    ],
  }),

  createBusinessSim({
    slug: 'start-blog',
    title: 'What If I Start a Niche Blog?',
    desc: 'Model organic search traffic growth, programmatic display ad RPMs, and affiliate conversion revenue.',
    explanation: 'A content website built on topical authority compounds through long-tail organic search rankings. High-intent keyword targeting monetizes via programmatic ad networks (Mediavine, Raptive) and high-ticket affiliate commissions.',
    growth: 1.35,
    metricName: 'Traffic',
    unitName: 'Articles',
    audienceName: 'Monthly Pageviews',
    platformName: 'Blogging',
    isPer1000: true,
    relatedSlugs: ['start-youtube-channel', 'start-newsletter', 'saas-startup', 'ecommerce-store'],
    inputs: [
      { name: 'unitsPerMonth', label: 'SEO Articles Published Per Month', type: 'slider', defaultValue: 8, min: 2, max: 30, step: 1, validation: [] },
      { name: 'rpm', label: 'Blended RPM (Ad Network + Affiliate per 1,000 sessions)', type: 'number', defaultValue: 28, min: 5, max: 100, step: 1, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'How much do premium ad networks like Mediavine and Raptive pay per 1,000 sessions?', answer: 'Premium display ad networks pay $25 to $45+ RPM for US/UK/Canada traffic in competitive niches (finance, home improvement, food). Mediavine requires 50,000 monthly sessions, while Raptive requires 100,000 pageviews.' },
      { question: 'How long does Google\'s "sandbox" delay organic search rankings?', answer: 'New domain names typically experience a 6 to 9-month algorithmic evaluation period where Google tests search intent before ranking articles on Page 1 for competitive commercial keywords.' },
      { question: 'How does affiliate marketing compare to display ad monetization?', answer: 'In software, financial products, and consumer electronics, affiliate marketing can generate $50 to $150+ effective RPMs by reviewing tools with recurring affiliate commissions (20%–40% lifetime MRR).' },
      { question: 'What is topical authority and why is it essential for modern SEO?', answer: 'Topical authority involves covering every sub-topic and user question within a narrow vertical so search engines recognize your site as the definitive subject matter expert, outranking broader generalist publications.' },
      { question: 'What multiple do content websites sell for on marketplaces like Empire Flippers?', answer: 'Established content websites with 24+ months of verified Google Analytics and net profit history trade at 30x to 45x monthly net profit (roughly 2.5x to 3.8x annual profit).' },
    ],
  }),

  createBusinessSim({
    slug: 'start-newsletter',
    title: 'What If I Start a Paid Email Newsletter?',
    desc: 'Calculate subscriber compounding, newsletter sponsorships, and premium subscription recurring revenue.',
    explanation: 'Email newsletters represent first-party owned audience assets immune to social media algorithm changes. High open rates (40%+) command $40 to $80 CPM sponsorships and allow 3% to 5% of readers to convert to paid subscriptions.',
    growth: 1.4,
    metricName: 'Subscribers',
    unitName: 'Editions',
    audienceName: 'Active Readers',
    platformName: 'Email Newsletters',
    isPer1000: true,
    relatedSlugs: ['start-blog', 'start-youtube-channel', 'saas-startup', 'freelance-fulltime'],
    inputs: [
      { name: 'unitsPerMonth', label: 'Editions Sent Per Month', type: 'slider', defaultValue: 4, min: 1, max: 20, step: 1, validation: [] },
      { name: 'rpm', label: 'Sponsorship CPM Per 1,000 Active Subscribers', type: 'number', defaultValue: 45, min: 15, max: 150, step: 5, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'Why are email newsletter subscribers worth more than social followers?', answer: 'An email lands directly in a private personal inbox with an average 35%–50% open rate, whereas social algorithms show posts to only 2% to 5% of your following. Email allows direct commercial monetization with zero platform risk.' },
      { question: 'What sponsorship rates do B2B and consumer newsletters charge?', answer: 'B2B executive newsletters (technology, venture capital, fintech) charge $60 to $120+ CPM per issue. Consumer lifestyle and general curiosity newsletters charge $30 to $50 CPM.' },
      { question: 'What conversion rate can be expected from free readers to paid subscribers?', answer: 'Across platforms like Substack and Beehiiv, newsletters offering exclusive analysis, private databases, or community access convert between 2% and 4% of active free readers into paying subscribers ($10–$25/month).' },
      { question: 'What growth acquisition channels work best for scaling a newsletter to 10,000 readers?', answer: 'Cross-recommendations (recommendation networks on Substack/Beehiiv contribute 20%–40% of new subscribers), short-form Twitter/LinkedIn organic content funnels, and Meta lead generation ads ($1.50–$2.50 per subscriber).' },
      { question: 'What is an acceptable email unsubscribe rate per edition?', answer: 'An unsubscribe rate under 0.3% per send is considered healthy. High unsubscribe rates (>1.0%) signal content divergence from the original subscriber promise or excessive promotional frequency.' },
    ],
  }),

  createBusinessSim({
    slug: 'saas-startup',
    title: 'What If I Build a Micro-SaaS Software Business?',
    desc: 'Model monthly recurring revenue (MRR), subscription pricing, churn rate, and SaaS equity valuation.',
    explanation: 'Software-as-a-Service (SaaS) provides the holy grail of business models: high gross margins (80%+), automated billing, and predictable monthly recurring revenue (MRR) that compounds while customers retain.',
    growth: 1.45,
    metricName: 'MRR',
    unitName: 'Feature Releases',
    audienceName: 'Paying Subscriptions',
    platformName: 'SaaS Business',
    isPer1000: false,
    relatedSlugs: ['start-blog', 'start-newsletter', 'freelance-fulltime', 'join-early-startup'],
    inputs: [
      { name: 'newCustomers', label: 'New Paying Customers Acquired Per Month', type: 'slider', defaultValue: 12, min: 1, max: 100, step: 1, validation: [] },
      { name: 'price', label: 'Monthly Subscription Price (ARPU)', type: 'number', defaultValue: 39, min: 9, max: 500, step: 5, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What is Monthly Recurring Revenue (MRR) and Net Revenue Retention (NRR)?', answer: 'MRR is the predictable subscription revenue billed every 30 days. NRR measures the percentage of recurring revenue retained from existing customers over a period, including expansion upgrades and minus downgrades/cancellations. Top SaaS businesses achieve NRR > 105%.' },
      { question: 'What is an acceptable monthly customer churn rate for a micro-SaaS?', answer: 'For B2C or prosumer SaaS ($10–$50/mo), monthly churn of 3% to 5% is standard. For B2B products ($100–$500/mo), healthy monthly churn should be under 1.5% to 2%.' },
      { question: 'What is the LTV to CAC ratio and why does it dictate SaaS viability?', answer: 'Customer Lifetime Value (LTV) divided by Customer Acquisition Cost (CAC) must exceed 3:1 for a healthy software business. A ratio below 3:1 means you spend too much capital acquiring users relative to their lifetime value.' },
      { question: 'What valuation multiple do bootstrapped SaaS businesses sell for?', answer: 'On platforms like Acquire.com, profitable B2B SaaS businesses with steady growth and low churn trade at 4x to 6x Annual Recurring Revenue (ARR) or 5x to 8x SDE (Seller\'s Discretionary Earnings).' },
      { question: 'Why do micro-SaaS products enjoy 80%+ gross margins?', answer: 'Unlike physical manufacturing or service agencies, once code is written, the marginal infrastructure cost (cloud hosting, database reads, API calls) to serve 1,000 additional software users is nearly zero.' },
    ],
  }),

  createBusinessSim({
    slug: 'ecommerce-store',
    title: 'What If I Start an E-Commerce Brand?',
    desc: 'Evaluate product unit economics, return on ad spend (ROAS), fulfillment margins, and net profits.',
    explanation: 'Building a direct-to-consumer (DTC) or Amazon FBA brand combines proprietary product differentiation with paid customer acquisition. Success requires mastering gross margins, landed COGS, and repeat purchase rates.',
    growth: 1.25,
    metricName: 'Net Profit',
    unitName: 'Product Launches',
    audienceName: 'Orders Placed',
    platformName: 'E-commerce',
    isPer1000: false,
    relatedSlugs: ['saas-startup', 'start-blog', 'freelance-fulltime', 'airbnb-hosting'],
    inputs: [
      { name: 'newCustomers', label: 'Orders Shipped Per Month', type: 'slider', defaultValue: 60, min: 10, max: 1000, step: 10, validation: [] },
      { name: 'price', label: 'Average Net Profit Per Order', type: 'number', defaultValue: 25, min: 5, max: 200, step: 5, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What is the standard product pricing margin for a sustainable DTC brand?', answer: 'E-commerce veterans recommend the 3x–4x rule of thumb: your retail price must be at least 3 to 4 times your landed Cost of Goods Sold (COGS including manufacturing, shipping, and tariffs) to leave room for customer acquisition costs and logistics.' },
      { question: 'What is Return on Ad Spend (ROAS) and what is a break-even benchmark?', answer: 'ROAS equals gross ad revenue divided by advertising spend. If your gross product margin is 50%, you need a minimum 2.0x ROAS simply to break even on advertising expenditures.' },
      { question: 'What is the difference between dropshipping and private label manufacturing?', answer: 'Dropshipping involves shipping generic supplier products directly from third-party warehouses with low margins (10%–15%) and zero brand equity. Private label involves custom tooling, quality control, branded packaging, and 50%+ gross margins.' },
      { question: 'How critical is the Customer Repeat Purchase Rate in e-commerce?', answer: 'With rising Meta and Google ad costs, initial orders frequently produce zero net profit after customer acquisition. Profitability is unlocked when 25% to 40% of customers return to buy again organically with zero ad spend.' },
      { question: 'What are the main working capital traps in physical product businesses?', answer: 'Inventory lockup: profits from past sales must be reinvested months ahead into manufacturing and ocean freight deposits for future inventory, creating severe cash flow crunches during rapid growth.' },
    ],
  }),

  createBusinessSim({
    slug: 'airbnb-hosting',
    title: 'What If I Host on Airbnb? (Short-Term Rental)',
    desc: 'Calculate occupancy rates, dynamic nightly pricing, cleaning expenses, and short-term rental cash flow.',
    explanation: 'Short-term vacation rentals (Airbnb, VRBO) yield 2x to 3x higher gross revenue than traditional 12-month residential leases by capitalizing on tourism, corporate travel, and dynamic seasonal pricing.',
    growth: 1.15,
    metricName: 'Net Cash Flow',
    unitName: 'Properties Managed',
    audienceName: 'Nights Booked',
    platformName: 'Airbnb Hosting',
    isPer1000: false,
    relatedSlugs: ['rent-vs-buy', 'vending-machines', 'invest-lump-sum', 'fire-number'],
    inputs: [
      { name: 'newCustomers', label: 'Nights Booked Per Month (Avg. Occupancy)', type: 'slider', defaultValue: 18, min: 5, max: 28, step: 1, validation: [] },
      { name: 'price', label: 'Net Profit Per Night (After Utilities & Cleaning)', type: 'number', defaultValue: 75, min: 20, max: 350, step: 5, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'What is the 50% Rule in short-term rental operations?', answer: 'Experienced Airbnb operators anticipate that operating expenses (cleaning turnovers, utilities, platform fees, property management, supplies, and wear-and-tear) will consume approximately 40% to 50% of gross booking revenue before mortgage debt service.' },
      { question: 'What is the average occupancy rate for profitable vacation rentals?', answer: 'A healthy urban or vacation rental targets a 65% to 75% annual occupancy rate (roughly 20–23 booked nights per month), balancing peak holiday surge rates with discounted off-peak mid-week stays.' },
      { question: 'What is "Rental Arbitrage" and how does it avoid property purchase debt?', answer: 'Rental arbitrage involves leasing a property from a landlord with explicit legal permission to furnish and sublease it on short-term platforms, generating cash flow without requiring a mortgage or down payment.' },
      { question: 'How do municipal zoning laws and HOA restrictions affect Airbnb viability?', answer: 'Many major cities (New York, Paris, Barcelona) enforce strict short-term rental bans or 30-day minimum stay mandates. Verifying local municipal zoning and municipal transient occupancy tax codes is vital before signing leases.' },
      { question: 'How much does professional interior design and photography increase booking rates?', answer: 'AirDNA analytics shows that professionally furnished and photographed properties achieve 25% higher click-through rates and command 18% higher Average Daily Rates (ADR) than amateur listings.' },
    ],
  }),

  createBusinessSim({
    slug: 'vending-machines',
    title: 'What If I Build a Vending Machine Route?',
    desc: 'The unglamorous cash-flow business: machine placement contracts, wholesale margins, and route passive income.',
    explanation: 'Vending machines represent an accessible physical asset cash-flow business. Securing high-foot-traffic location agreements (warehouses, car dealerships, gyms) generates predictable 50%+ gross product margins.',
    growth: 1.1,
    metricName: 'Monthly Profit',
    unitName: 'Machines Installed',
    audienceName: 'Transactions',
    platformName: 'Vending Machines',
    isPer1000: false,
    relatedSlugs: ['airbnb-hosting', 'delay-gratification', 'invest-lump-sum', 'coffee-money'],
    inputs: [
      { name: 'newCustomers', label: 'Machines Placed On Route', type: 'slider', defaultValue: 4, min: 1, max: 30, step: 1, validation: [] },
      { name: 'price', label: 'Average Monthly Net Profit Per Machine', type: 'number', defaultValue: 275, min: 50, max: 800, step: 25, prefix: '$', validation: [] },
      defaultYears,
    ],
    faqs: [
      { question: 'How much does a commercial combination drink/snack machine cost?', answer: 'A refurbished modern credit-card-capable combination machine costs between $2,000 and $3,500. Brand new smart machines with remote telemetry monitoring cost between $4,500 and $6,000.' },
      { question: 'What is the secret to high vending machine net profit?', answer: 'Location is 90% of the business: securing exclusive placement contracts in 24/7 facilities with captive foot traffic (manufacturing plants, break rooms with 50+ staff, automotive service centers) yields consistent daily purchases.' },
      { question: 'What commission or rent percentage do property owners typically demand?', answer: 'Most building owners request 5% to 15% of gross machine revenue as commission, while some small corporate offices allow free placement simply as an amenity for their employees.' },
      { question: 'What are typical gross margins on snacks and cold beverages?', answer: 'Purchasing inventory wholesale at Costco or Sam\'s Club delivers 50% to 65% gross margins (e.g., buying a soda can for $0.45 and selling it for $1.50 in the machine).' },
      { question: 'How many hours per week does maintaining a 5-machine route require?', answer: 'A 5-machine route requires roughly 3 to 5 hours per week for inventory purchasing, restocking, cash collection, and basic coin mechanism cleaning.' },
    ],
  }),
];
