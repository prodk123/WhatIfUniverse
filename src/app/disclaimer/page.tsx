import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Disclaimer | What If Universe',
  description: 'Financial, medical, legal, and educational disclaimer for What If Universe interactive simulators and research guides.',
  alternates: {
    canonical: `${siteConfig.url}/disclaimer`,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto py-8 md:py-12 px-4 md:px-8 max-w-4xl">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Disclaimer' },
        ]}
        className="mb-8"
      />

      <article className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
          Disclaimer
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-10">
          Last updated: December 7, 2026
        </p>

        <div className="prose dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              1. General Information Only
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              All calculators, interactive simulators, charts, and research guides published on{' '}
              <strong>{siteConfig.name}</strong> ({siteConfig.url}) are provided strictly for{' '}
              <strong>educational, informational, and illustrative purposes only</strong>. Nothing on this website constitutes personalized financial, investment, tax, medical, legal, or career advice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              2. Financial &amp; Investment Simulators
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Projections in our Money, Career, Business, and Education calculators rely on mathematical formulas (such as compound interest, discounted cash flow, and simplified tax brackets) and user-supplied assumptions. Real-world financial markets fluctuate, inflation rates vary, and tax laws change across jurisdictions. Past market performance does not guarantee future returns. Before making major investment, real estate, or debt decisions, consult a licensed Certified Financial Planner (CFP), CPA, or qualified fiduciary advisor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              3. Health &amp; Wellness Projections
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Calculators and guides within our Health and Lifestyle categories summarize published population-level research and metabolic estimates. They are not intended to diagnose, treat, cure, or prevent any disease or medical condition. Always consult a licensed physician or healthcare provider before starting a new exercise program, fasting protocol, or dietary change.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              4. Accuracy &amp; External Links
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              While our team reviews formulas and editorial content regularly, we make no representations or warranties of any kind regarding completeness, accuracy, or reliability. External links to third-party resources are provided for reference only; we do not endorse or assume responsibility for third-party content.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              5. Questions
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              If you notice a mathematical error or have questions about this Disclaimer, please email us at{' '}
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                {siteConfig.contactEmail}
              </a>{' '}
              or reach out via our{' '}
              <Link href="/contact" className="text-primary hover:underline">
                Contact &amp; Support page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
