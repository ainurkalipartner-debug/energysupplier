export const COMPANY = {
  phoneDisplay: "+7 707 040 9660",
  phoneRaw: "77070409660",
  email: "info@energysupplier.kz",
  addressRu: "Атырау, ул. Махамбета, 122",
  addressKz: "Атырау қ., Махамбет көшесі, 122",
  city: "Atyrau",
  street: "Makhambet street, 122",
};

export const DEFAULT_MESSAGES = {
  ru: "Здравствуйте, меня интересует поставка электротехнического оборудования.",
  kz: "Сәлеметсіз бе, маған электр жабдықтарын жеткізу бойынша ақпарат қажет.",
};

export function whatsappUrl(message) {
  const text = encodeURIComponent(message || DEFAULT_MESSAGES.ru);
  return `https://wa.me/${COMPANY.phoneRaw}?text=${text}`;
}

export function defaultWhatsappUrl(lang = "ru") {
  return whatsappUrl(DEFAULT_MESSAGES[lang] || DEFAULT_MESSAGES.ru);
}

export function quoteMessage(lang, topic) {
  if (lang === "kz") {
    return topic
      ? `Сәлеметсіз бе! Маған «${topic}» бойынша баға ұсынысы қажет.`
      : "Сәлеметсіз бе! Маған Energy Supplier өнімі бойынша баға ұсынысы қажет.";
  }
  return topic
    ? `Здравствуйте! Прошу подготовить коммерческое предложение по направлению «${topic}».`
    : "Здравствуйте! Прошу подготовить коммерческое предложение по продукции Energy Supplier.";
}

export function formMessage(lang, data) {
  const safe = (v) => (v && String(v).trim()) || "—";
  if (lang === "kz") {
    return [
      "Сәлеметсіз бе! Energy Supplier сайтынан сұраныс:",
      "",
      `Аты-жөні: ${safe(data.name)}`,
      `Компания: ${safe(data.company)}`,
      `Email: ${safe(data.email)}`,
      `Телефон: ${safe(data.phone)}`,
      "",
      "Жоба сипаттамасы:",
      safe(data.message),
    ].join("\n");
  }
  return [
    "Здравствуйте! Запрос с сайта Energy Supplier:",
    "",
    `ФИО: ${safe(data.name)}`,
    `Компания: ${safe(data.company)}`,
    `Email: ${safe(data.email)}`,
    `Телефон: ${safe(data.phone)}`,
    "",
    "Описание проекта:",
    safe(data.message),
  ].join("\n");
}

export const TEL_HREF = `tel:+${COMPANY.phoneRaw}`;
export const MAIL_HREF = `mailto:${COMPANY.email}`;
