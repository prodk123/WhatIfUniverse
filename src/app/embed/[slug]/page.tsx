import React from 'react';
import { getSimulatorBySlug, simulators } from '@/config/simulators';
import { getCategoryBySlug } from '@/config/categories';
import { SimulatorPage } from '@/components/simulator/SimulatorPage';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  return simulators.map((simulator) => ({
    slug: simulator.slug,
  }));
}

// Embed pages are iframed copies of a simulator — don't index them
// separately; point canonical back to the main simulator page.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  return {
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical: `${siteConfig.url}/simulator/${resolvedParams.slug}`,
    },
  };
}

export default async function EmbedSimulatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const simulator = getSimulatorBySlug(resolvedParams.slug);

  if (!simulator) {
    notFound();
  }

  const category = getCategoryBySlug(simulator.category);

  if (!category) {
    notFound();
  }

  return <SimulatorPage simulator={simulator} category={category} isEmbed={true} />;
}
