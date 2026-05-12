"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Building2,
  MessageCircle,
  Clock,
} from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import GoogleMap from "@/components/GoogleMap";
import { useLang } from "@/lib/i18n";
import {
  COMPANY,
  TEL_HREF,
  MAIL_HREF,
  defaultWhatsappUrl,
  formMessage,
  whatsappUrl,
} from "@/lib/whatsapp";

export default function Contact() {
  const { t, lang } = useLang();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [lastUrl, setLastUrl] = useState(null);
  const [errors, setErrors] = useState({});

  const addressValue =
    lang === "kz" ? COMPANY.addressKz : COMPANY.addressRu;

  const validate = (data) => {
    const e = {};
    const req = t.contact.form.errors.required;
    if (!data.name?.trim()) e.name = req;
    if (!data.company?.trim()) e.company = req;
    if (!data.email?.trim()) e.email = req;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = t.contact.form.errors.email;
    if (!data.message?.trim()) e.message = req;
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = {
      name: form.name.value,
      company: form.company.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value,
    };
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setBusy(true);
    const url = whatsappUrl(formMessage(lang, data));
    setLastUrl(url);
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setBusy(false);
      setSent(true);
    }, 700);
  };

  return (
    <section
      id="contact"
      className="section relative bg-graphite-800 noise overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="07 / 07"
          name={t.contact.sectionName}
          titleLines={t.contact.titleLines}
          accentLast
          subtitle={t.contact.subtitle}
        />

        {/* Action chips: WhatsApp / Phone / Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-12"
        >
          <ActionCard
            icon={MessageCircle}
            label={t.contact.info.whatsappLabel}
            value={COMPANY.phoneDisplay}
            sub={t.contact.info.whatsappValue}
            href={defaultWhatsappUrl(lang)}
            accent="green"
            external
          />
          <ActionCard
            icon={Phone}
            label={t.contact.info.phoneLabel}
            value={COMPANY.phoneDisplay}
            sub={t.contact.info.hoursValue}
            href={TEL_HREF}
          />
          <ActionCard
            icon={Mail}
            label={t.contact.info.emailLabel}
            value={COMPANY.email}
            sub={t.common.emailUs}
            href={MAIL_HREF}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-7 relative border border-white/10 glass p-6 md:p-12"
          >
            <span className="tick tick-tl" />
            <span className="tick tick-tr" />
            <span className="tick tick-bl" />
            <span className="tick tick-br" />

            {!sent ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field
                    name="name"
                    label={t.contact.form.name}
                    type="text"
                    error={errors.name}
                  />
                  <Field
                    name="company"
                    label={t.contact.form.company}
                    type="text"
                    error={errors.company}
                  />
                  <Field
                    name="email"
                    label={t.contact.form.email}
                    type="email"
                    error={errors.email}
                  />
                  <Field
                    name="phone"
                    label={t.contact.form.phone}
                    type="tel"
                    optional
                  />
                </div>

                <Field
                  name="message"
                  label={t.contact.form.message}
                  type="textarea"
                  placeholder={t.contact.form.placeholder}
                  error={errors.message}
                />

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="display-mono text-steel-500 inline-flex items-center gap-2">
                    <Clock size={12} className="text-cyan-400" />
                    {t.contact.form.respond}
                  </span>
                  <button
                    type="submit"
                    disabled={busy}
                    className="btn btn-primary group disabled:opacity-60 !bg-[#25D366] !border-[#25D366] hover:!bg-[#1ebe5d] hover:!border-[#1ebe5d] !text-white"
                  >
                    <WhatsAppGlyph />
                    {busy ? t.contact.form.sending : t.contact.form.send}
                    <ArrowUpRight
                      size={14}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </button>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="min-h-[22rem] flex flex-col items-center justify-center text-center gap-5"
              >
                <div className="w-14 h-14 rounded-full bg-[#25D366]/15 flex items-center justify-center text-[#25D366]">
                  <WhatsAppGlyph large />
                </div>
                <div className="display-mono text-cyan-400">
                  / WhatsApp
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-white tracking-tightest">
                  {t.contact.form.thanksTitle}
                </h3>
                <p className="text-silver-400 max-w-md">
                  {t.contact.form.thanksBody}
                </p>
                {lastUrl && (
                  <a
                    href={lastUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost mt-2"
                  >
                    {t.contact.form.openAgain}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </motion.div>
            )}
          </motion.form>

          {/* Info column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="grid grid-cols-1 gap-px bg-white/10 border border-white/10">
              <InfoRow
                icon={Building2}
                label={t.contact.info.hqLabel}
                value={t.contact.info.hqValue}
              />
              <InfoRow
                icon={MapPin}
                label={t.contact.info.addressLabel}
                value={addressValue}
              />
              <InfoRow
                icon={Phone}
                label={t.contact.info.phoneLabel}
                value={COMPANY.phoneDisplay}
                href={TEL_HREF}
              />
              <InfoRow
                icon={Mail}
                label={t.contact.info.emailLabel}
                value={COMPANY.email}
                href={MAIL_HREF}
              />
              <InfoRow
                icon={Clock}
                label={t.contact.info.hoursLabel}
                value={t.contact.info.hoursValue}
              />
            </div>

            <GoogleMap />
          </div>
        </div>
      </div>
    </section>
  );
}

function ActionCard({ icon: Icon, label, value, sub, href, accent, external }) {
  const isWa = accent === "green";
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      className={`group bg-graphite-900 p-6 md:p-8 flex items-center justify-between gap-6 transition-colors ${
        isWa ? "hover:bg-[#25D366]/10" : "hover:bg-graphite-800"
      }`}
    >
      <div className="flex items-center gap-5 min-w-0">
        <div
          className={`shrink-0 w-12 h-12 border flex items-center justify-center transition-colors ${
            isWa
              ? "border-[#25D366]/40 text-[#25D366] group-hover:border-[#25D366]"
              : "border-white/15 text-silver-400 group-hover:border-cyan-400 group-hover:text-cyan-400"
          }`}
        >
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <div className="display-mono text-cyan-400 mb-1">/ {label}</div>
          <div className="font-display text-xl md:text-2xl text-white tracking-tightest truncate">
            {value}
          </div>
          <div className="text-xs text-steel-500 mt-1 truncate">{sub}</div>
        </div>
      </div>
      <ArrowUpRight
        size={18}
        className={`shrink-0 transition-all duration-500 ${
          isWa
            ? "text-[#25D366] group-hover:rotate-45"
            : "text-steel-500 group-hover:text-cyan-400 group-hover:rotate-45"
        }`}
      />
    </motion.a>
  );
}

function Field({ name, label, type, placeholder, error, optional }) {
  const labelText = optional ? `${label} (·)` : label;
  return (
    <label className="block group">
      <span className="display-mono mb-3 block flex items-center justify-between">
        <span>{labelText}</span>
        {error && (
          <span className="text-[10px] text-red-400 normal-case tracking-normal">
            {error}
          </span>
        )}
      </span>
      {type === "textarea" ? (
        <textarea
          name={name}
          rows={4}
          placeholder={placeholder || "—"}
          className={`w-full bg-transparent border-b outline-none py-3 text-white text-base resize-none transition-colors placeholder:text-steel-700 ${
            error
              ? "border-red-400/60 focus:border-red-400"
              : "border-white/15 focus:border-cyan-400"
          }`}
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder="—"
          inputMode={type === "email" ? "email" : type === "tel" ? "tel" : undefined}
          autoComplete={
            name === "email"
              ? "email"
              : name === "phone"
              ? "tel"
              : name === "name"
              ? "name"
              : name === "company"
              ? "organization"
              : undefined
          }
          className={`w-full bg-transparent border-b outline-none py-3 text-white text-base transition-colors placeholder:text-steel-700 ${
            error
              ? "border-red-400/60 focus:border-red-400"
              : "border-white/15 focus:border-cyan-400"
          }`}
        />
      )}
    </label>
  );
}

function InfoRow({ icon: Icon, label, value, href }) {
  const inner = (
    <>
      <div className="mt-1 w-9 h-9 border border-white/15 flex items-center justify-center group-hover:border-cyan-400 transition-colors shrink-0">
        <Icon
          size={16}
          className="text-silver-400 group-hover:text-cyan-400 transition-colors"
        />
      </div>
      <div className="min-w-0">
        <div className="display-mono mb-1">{label}</div>
        <div className="text-white text-sm md:text-base break-words">
          {value}
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="bg-graphite-900 p-5 md:p-6 flex items-start gap-4 hover:bg-graphite-800 transition-colors group"
      >
        {inner}
      </a>
    );
  }
  return (
    <div className="bg-graphite-900 p-5 md:p-6 flex items-start gap-4 hover:bg-graphite-800 transition-colors group">
      {inner}
    </div>
  );
}

function WhatsAppGlyph({ large }) {
  const size = large ? 28 : 14;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M19.11 17.36c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54l-.61-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.61 0 1.54 1.13 3.03 1.29 3.24.16.21 2.22 3.4 5.39 4.77 3.16 1.37 3.16.91 3.73.85.57-.05 1.89-.77 2.16-1.51.27-.74.27-1.37.18-1.51-.08-.13-.29-.21-.61-.37zM16.05 5.33c-5.91 0-10.71 4.78-10.72 10.66 0 1.88.49 3.71 1.41 5.32L5 27l5.83-1.7a10.7 10.7 0 005.21 1.32h.01c5.9 0 10.7-4.78 10.71-10.66 0-2.85-1.12-5.52-3.14-7.53a10.65 10.65 0 00-7.57-3.1zm0 19.55h-.01a8.85 8.85 0 01-4.51-1.23l-.32-.19-3.46 1 .94-3.36-.21-.34a8.83 8.83 0 011.36-11.06 8.9 8.9 0 016.21-2.56c2.35 0 4.56.91 6.21 2.57a8.71 8.71 0 012.58 6.18c0 4.86-3.98 8.81-8.79 8.81z" />
    </svg>
  );
}
