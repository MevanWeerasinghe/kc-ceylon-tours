import {
  getPublicActivities,
  getPublicDestinations,
  getPublicSiteContent,
  getPublicTestimonials,
  getPublicTours,
} from "@/lib/api";
import { HomeInteractive } from "@/components/public/HomeInteractive";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [site, roundTours, dayTours, destinations, activities, testimonials] =
    await Promise.all([
      getPublicSiteContent(),
      getPublicTours("round"),
      getPublicTours("day"),
      getPublicDestinations(),
      getPublicActivities(),
      getPublicTestimonials(),
    ]);

  return (
    <HomeInteractive
      site={site}
      roundTours={roundTours}
      dayTours={dayTours}
      destinations={destinations}
      activities={activities}
      testimonials={testimonials}
    />
  );
}
