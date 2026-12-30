import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { MessageCircle } from "lucide-react";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <a
        href={`https://wa.me/${wa}?text=${encodeURIComponent("Hello KC Ceylon Tours, I would like to plan a luxury trip to Sri Lanka.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Concierge"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0e0e0e]/95 px-4 py-3 text-xs font-bold text-[#F3D97A] shadow-2xl backdrop-blur-md transition-transform hover:scale-105 hover:bg-[#D4AF37] hover:text-[#050505]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Concierge</span>
      </a>
    </div>
  );
}
