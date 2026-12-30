import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { getPublicActivities } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ActivitiesPage() {
  const activities = await getPublicActivities();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
            Signature Sri Lankan Experiences
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold text-white sm:text-6xl">
            Curated Activities
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Engage in exciting, authentic, and privately arranged experiences showcasing the very best of Ceylon — from sunset elephant safaris to colonial planter tea trails.
          </p>
        </div>
        <Link href="/tailor-made" className="btn-gold rounded-xl px-6 py-3.5 text-center text-sm">
          Combine in a Tailor-Made Tour →
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {activities.map((act) => (
          <article key={act._id} className="gold-card flex flex-col overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={act.heroImage}
                alt={act.title}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full border border-[#D4AF37]/45 bg-[#050505]/75 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#F3D97A] backdrop-blur-md">
                {act.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-white">{act.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {act.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" /> {act.location}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F3D97A]">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {act.duration}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
