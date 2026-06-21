import Hero from '@/components/home/Hero';
import FeaturedDeals from '@/components/home/FeaturedDeals';
import CategoriesGrid from '@/components/home/CategoriesGrid';
import WeeklyPicks from '@/components/home/WeeklyPicks';
import CollectionsShowcase from '@/components/home/CollectionsShowcase';
import Newsletter from '@/components/ui/Newsletter';
import { productService } from '@/services/productService';

// Force dynamic/ISR to pick up admin additions
export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  // Fetch curated data server-side
  const categories = await productService.getCategories();
  const deals = await productService.getDeals(4);
  const weeklyPicks = await productService.getWeeklyPicks();
  const collections = await productService.getCollections();

  // Convert mongoose document arrays to JSON serializable objects safely
  const serializedCategories = JSON.parse(JSON.stringify(categories));
  const serializedDeals = JSON.parse(JSON.stringify(deals));
  const serializedWeeklyPicks = JSON.parse(JSON.stringify(weeklyPicks));
  const serializedCollections = JSON.parse(JSON.stringify(collections));

  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <Hero />
      
      <FeaturedDeals deals={serializedDeals} />
      
      <CategoriesGrid categories={serializedCategories} />
      
      <WeeklyPicks
        editorsChoice={serializedWeeklyPicks.editorsChoice}
        bestValue={serializedWeeklyPicks.bestValue}
        mostPopular={serializedWeeklyPicks.mostPopular}
      />
      
      <CollectionsShowcase collections={serializedCollections} />
      
      <Newsletter />
    </div>
  );
}
