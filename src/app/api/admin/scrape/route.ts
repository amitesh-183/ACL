import { NextResponse } from 'next/server';
import { scrapeProductUrl } from '@/lib/scraper';

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (_) {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    const scrapedData = await scrapeProductUrl(url);
    return NextResponse.json(scrapedData);
  } catch (error: any) {
    console.error('Scrape API error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process product URL' },
      { status: 500 }
    );
  }
}
