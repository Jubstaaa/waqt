"use client";

import * as React from "react";
import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { sendContactMessage } from "@/app/actions";

interface FAQItem {
  question: string;
  answer: string;
}

export default function SupportContent() {
  const t = useTranslations("support");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const faqs: FAQItem[] = [
    {
      question: t("faq.items.0.question"),
      answer: t("faq.items.0.answer"),
    },
    {
      question: t("faq.items.1.question"),
      answer: t("faq.items.1.answer"),
    },
    {
      question: t("faq.items.2.question"),
      answer: t("faq.items.2.answer"),
    },
    {
      question: t("faq.items.3.question"),
      answer: t("faq.items.3.answer"),
    },
    {
      question: t("faq.items.4.question"),
      answer: t("faq.items.4.answer"),
    },
    {
      question: t("faq.items.5.question"),
      answer: t("faq.items.5.answer"),
    },
    {
      question: t("faq.items.6.question"),
      answer: t("faq.items.6.answer"),
    },
  ];

  const toggleFAQ = React.useCallback(
    (index: number) => {
      setOpenFAQ(openFAQ === index ? null : index);
    },
    [openFAQ]
  );

  const handleSubmit = React.useCallback(
    async (formData: FormData) => {
      setMessage(null);

      startTransition(async () => {
        const result = await sendContactMessage(formData);

        if (result.success) {
          setMessage({ type: "success", text: t("contact.successMessage") });
          const form = document.getElementById(
            "contact-form"
          ) as HTMLFormElement;
          form?.reset();
        } else {
          setMessage({
            type: "error",
            text: result.error || t("contact.errorMessage"),
          });
        }

        setTimeout(() => setMessage(null), 5000);
      });
    },
    [t]
  );

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto">
        {/* FAQ Section */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            {t("faq.title")}
          </h2>
          <p className="text-foreground-secondary mb-12 text-lg">
            {t("faq.description")}
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-surface rounded-2xl border border-border overflow-hidden transition-all hover:shadow-lg"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-surface-hover transition-colors"
                >
                  <span className="font-bold text-foreground text-lg flex-1">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <FaChevronUp className="w-5 h-5 text-waqt-primary shrink-0" />
                  ) : (
                    <FaChevronDown className="w-5 h-5 text-foreground-secondary shrink-0" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-5 pt-0">
                    <p className="text-foreground-secondary leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Us Section */}
        <section>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            {t("contact.title")}
          </h2>
          <p className="text-foreground-secondary mb-8 text-lg">
            {t("contact.description")}
          </p>

          <form
            id="contact-form"
            action={handleSubmit}
            className="bg-surface rounded-2xl border border-border p-6 md:p-8 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  {t("contact.form.name.label")}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  disabled={isPending}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:border-waqt-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder={t("contact.form.name.placeholder")}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  {t("contact.form.email.label")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  disabled={isPending}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:border-waqt-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder={t("contact.form.email.placeholder")}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                {t("contact.form.subject.label")}
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                disabled={isPending}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:border-waqt-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder={t("contact.form.subject.placeholder")}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                {t("contact.form.message.label")}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                disabled={isPending}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:border-waqt-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                placeholder={t("contact.form.message.placeholder")}
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full md:w-auto px-8 py-3 bg-waqt-primary hover:bg-waqt-green-accent text-white font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending
                ? t("contact.form.submitting")
                : t("contact.form.submit")}
            </button>

            {message && (
              <div
                className={`px-4 py-3 rounded-xl text-sm font-medium ${
                  message.type === "success"
                    ? "bg-waqt-primary/20 text-waqt-primary border border-waqt-primary/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                {message.text}
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
