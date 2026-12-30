import { notFound } from "next/navigation";
import { getTourBySlug } from "@/lib/api";
import { TourDetailClient } from "@/components/public/TourDetailClient";

export const dynamic = "force-dynamic";

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) notFound();
  return <TourDetailClient tour={tour} />;
}
