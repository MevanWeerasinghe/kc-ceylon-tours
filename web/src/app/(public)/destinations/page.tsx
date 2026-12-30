import { getPublicDestinations } from "@/lib/api";
import { DestinationsExplorer } from "@/components/public/DestinationsExplorer";

export const dynamic = "force-dynamic";

export default async function DestinationsPage() {
  const destinations = await getPublicDestinations();
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
        Explore Sri Lanka • Iconic Regions
      </p>
      <h1 className="font-editorial mt-3 text-4xl font-semibold text-white sm:text-6xl">
        Iconic Destinations of Ceylon
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
        Discover the best of Sri Lanka&apos;s most stunning and iconic locations — from ancient UNESCO sky fortresses and emerald tea ridges to private leopard sanctuaries and golden colonial coasts.
      </p>

      <DestinationsExplorer destinations={destinations} />
    </div>
  );
}
