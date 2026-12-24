import { NextRequest } from 'next/server';

const HEX_COLOR = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawTitle = searchParams.get('title') || 'Simulate Your Alternate Futures';
  const rawCategory = searchParams.get('categoryName') || 'What If Universe';
  const rawColor = searchParams.get('categoryColor') || '#3B82F6';

  const title = escapeXml(rawTitle.length > 72 ? rawTitle.slice(0, 69) + '...' : rawTitle);
  const categoryName = escapeXml(rawCategory.toUpperCase());
  const categoryColor = HEX_COLOR.test(rawColor) ? rawColor : '#3B82F6';

  const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="85%" cy="15%" r="60%">
      <stop offset="0%" stop-color="${categoryColor}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#050505"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="80" y="130" width="44" height="44" rx="12" fill="${categoryColor}"/>
  <text x="144" y="162" fill="${categoryColor}" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" letter-spacing="2">${categoryName}</text>
  <text x="80" y="285" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="52" font-weight="800">${title}</text>
  <text x="80" y="510" fill="#9ca3af" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="500">What If Universe — Math for your biggest decisions.</text>
</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
