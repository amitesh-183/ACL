import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/productService';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const slug = (await params).slug;
    const product = await productService.getProductBySlug(slug);

    if (!product) {
      return new NextResponse('Product not found', { status: 404 });
    }

    // Increment click count asynchronously (non-blocking for fast redirect)
    productService.incrementProductClicks(product._id || product.slug).catch((err) => {
      console.error('Failed to increment clicks:', err);
    });

    // Extract affiliate URL
    const destination = product.affiliateUrl || 'https://amazon.in';

    // Perform redirect (307 Temporary Redirect for SEO safety)
    return NextResponse.redirect(destination, 307);
  } catch (error) {
    console.error('Redirect handler error:', error);
    return NextResponse.redirect(new URL('/', request.url), 307);
  }
}
