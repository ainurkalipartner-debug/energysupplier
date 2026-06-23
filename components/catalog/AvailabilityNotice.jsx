import { Info } from "lucide-react";

export default function AvailabilityNotice() {
  return (
    <div className="flex gap-3 bg-[#eef2fb] border border-[#dbe3f5] px-4 py-3.5 text-sm text-[#374362]">
      <Info size={18} className="text-[#1d4ed8] shrink-0 mt-0.5" />
      <p className="leading-relaxed">
        Все товары поставляются на заказ. Пожалуйста, свяжитесь с нашими менеджерами, чтобы
        уточнить текущее наличие и сроки поставки.
      </p>
    </div>
  );
}
