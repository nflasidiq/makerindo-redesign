import { ArrowUp, MessageCircle } from "lucide-react";

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <a
        href="https://wa.me/628111516865286"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-orange text-white shadow-soft transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-orange/25"
        aria-label="Hubungi Makerindo melalui WhatsApp"
      >
        <MessageCircle size={21} aria-hidden="true" />
      </a>
      <a
        href="#beranda"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy shadow-card transition hover:bg-background-light focus:outline-none focus:ring-4 focus:ring-teal/20"
        aria-label="Kembali ke atas"
      >
        <ArrowUp size={18} aria-hidden="true" />
      </a>
    </div>
  );
}

export default FloatingActions;
