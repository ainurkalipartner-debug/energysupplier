export const COMPANY = {
  name: "ELECTROCITY",
  phoneDisplay: "+7 707 040 9660",
  phoneRaw: "77070409660",
  email: "info@electrocity.kz",
  address: "Атырау, ул. Махамбета, 122",
  city: "Атырау",
};

const DEFAULT_MESSAGE =
  "Здравствуйте! Интересует поставка электрооборудования от ELECTROCITY.";

export function whatsappUrl(message) {
  const text = encodeURIComponent(message || DEFAULT_MESSAGE);
  return `https://wa.me/${COMPANY.phoneRaw}?text=${text}`;
}

export function defaultWhatsappUrl() {
  return whatsappUrl(DEFAULT_MESSAGE);
}

export function quoteMessage(topic) {
  return topic
    ? `Здравствуйте! Прошу подготовить коммерческое предложение по позиции «${topic}».`
    : "Здравствуйте! Прошу подготовить коммерческое предложение по продукции ELECTROCITY.";
}

export function productMessage(name, sku) {
  const ref = sku ? `${name} (${sku})` : name;
  return `Здравствуйте! Интересует позиция «${ref}». Прошу уточнить наличие, сроки поставки и подготовить коммерческое предложение.`;
}

export function formMessage(data) {
  const safe = (v) => (v && String(v).trim()) || "—";
  return [
    "Здравствуйте! Заявка с сайта ELECTROCITY:",
    "",
    `ФИО: ${safe(data.name)}`,
    `Компания: ${safe(data.company)}`,
    `Email: ${safe(data.email)}`,
    `Телефон: ${safe(data.phone)}`,
    "",
    "Описание запроса:",
    safe(data.message),
  ].join("\n");
}

export const TEL_HREF = `tel:+${COMPANY.phoneRaw}`;
export const MAIL_HREF = `mailto:${COMPANY.email}`;
