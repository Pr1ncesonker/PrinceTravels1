import { MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";

// Fixed Call / WhatsApp bar on phones. The floating WhatsApp button is hidden on phones.
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-ink/10 bg-white md:hidden">
      <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 py-3.5 font-bold text-ink">
        <Phone size={18} /> Call now
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] py-3.5 font-bold text-white">
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  );
}
