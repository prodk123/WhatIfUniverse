import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { categories } from '@/config/categories';
import { simulators } from '@/config/simulators';
import { guides } from '@/config/guides';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'HTML Sitemap | What If Universe',
  description: 'Complete directory of all interactive simulators, research guides, categories, and legal pages on What If Universe.',
  alternates: {
    canonical: `${siteConfig.url}/site-map`,
  },
};

export default function HtmlSitemapPage() {
  return (
    <div className="container mx-auto py-8 md:py-12 px-4 md:px-8 max-w-5xl">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'HTML Sitemap' },
        ]}
        className="mb-8"
      />

      <header className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
          Site Directory &amp; HTML Sitemap
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Browse every interactive simulator, research guide, category, and policy page across {siteConfig.name}.
        </p>
      </header>

      <div className="space-y-12">
        {/* Core & Legal Pages */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Core &amp; Legal Pages
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm font-medium">
            <li><Link href="/" className="text-primary hover:underline">Home</Link></li>
            <li><Link href="/guides" className="text-primary hover:underline">All Research Guides ({guides.length})</Link></li>
            <li><Link href="/about" className="text-primary hover:underline">About Us &amp; Methodology</Link></li>
            <li><Link href="/contact" className="text-primary hover:underline">Contact &amp; Support</Link></li>
            <li><Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-primary hover:underline">Terms of Service</Link></li>
            <li><Link href="/disclaimer" className="text-primary hover:underline">Disclaimer</Link></li>
          </ul>
        </section>

        {/* Research Guides */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Research Guides ({guides.length})
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`} className="text-primary hover:underline font-medium">
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Simulators by Category */}
        {categories.map((cat) => {
          const catSims = simulators.filter((s) => s.category === cat.slug);
          return (
            <section
              key={cat.slug}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  <Link href={`/category/${cat.slug}`} className="hover:text-primary transition-colors">
                    {cat.name} Simulators ({catSims.length})
                  </Link>
                </h2>
                <Link href={`/category/${cat.slug}`} className="text-sm font-semibold text-primary hover:underline">
                  View Category →
                </Link>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                {catSims.map((sim) => (
                  <li key={sim.slug}>
                    <Link href={`/simulator/${sim.slug}`} className="text-gray-700 dark:text-gray-300 hover:text-primary hover:underline">
                      {sim.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
