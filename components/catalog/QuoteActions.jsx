import Link from "next/link";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { TEL_HREF, whatsappUrl, productMessage } from "@/lib/whatsapp";

export default function QuoteActions({ name, sku, slug }) {
  const waHref = whatsappUrl(productMessage(name, sku));
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white text-sm font-medium hover:bg-[#1ebe5d] transition-colors"
      >
        <MessageCircle size={16} />
        Написать в WhatsApp
      </a>
      <Link
        href={slug ? `/quote?product=${encodeURIComponent(slug)}` : "/quote"}
        className="inline-flex items-center gap-2 px-5 py-3 bg-[#1d4ed8] text-white text-sm font-medium hover:bg-[#1e40af] transition-colors"
      >
        <FileText size={16} />
        Запросить КП
      </Link>
      <a
        href={TEL_HREF}
        className="inline-flex items-center gap-2 px-5 py-3 border border-[#dde2ea] text-[#161b22] text-sm font-medium hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors"
      >
        <Phone size={16} />
        Позвонить менеджеру
      </a>
    </div>
  );
}
