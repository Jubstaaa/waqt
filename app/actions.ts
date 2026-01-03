"use server";

import { getLocale, getTranslations } from "next-intl/server";
import { Resend } from "resend";

export async function subscribeUser(formData: FormData) {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "actions" });
  const email = formData.get("email");

  if (!email || typeof email !== "string") {
    return { error: t("emailRequired") };
  }

  try {
    const response = await fetch(
      "https://app.loops.so/api/v1/contacts/create",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.LOOPS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      }
    );

    if (response.ok) {
      return { success: true };
    } else {
      const errorData = await response.json();
      return { error: errorData.message || t("somethingWrong") };
    }
  } catch (error) {
    console.error("Subscription error:", error);
    return { error: t("connectionError") };
  }
}

export async function sendContactMessage(formData: FormData) {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "actions" });

  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  if (!name || typeof name !== "string") {
    return { error: t("nameRequired") };
  }

  if (!email || typeof email !== "string") {
    return { error: t("emailRequired") };
  }

  if (!message || typeof message !== "string") {
    return { error: t("messageRequired") };
  }

  try {
    const subjectValue = typeof subject === "string" ? subject : "No Subject";

    const resend = new Resend(process.env.RESEND_API_KEY);

    const emailContent = `
Yeni bir iletişim formu mesajı aldınız:

İsim: ${name}
Email: ${email}
Konu: ${subjectValue}

Mesaj:
${message}
    `.trim();

    const res = await resend.emails.send({
      from: "noreply@ilkerbalcilar.com",
      to: "ilkerbalcilartr@gmail.com",
      subject: "New Contact Form Submission",
      text: emailContent,
      replyTo: email,
    });

    if (res.error) {
      console.error("Resend API error:", res.error);
      return { error: t("connectionError") };
    }

    return { success: true };
  } catch (error) {
    console.error("Contact form error:", error);
    return { error: t("connectionError") };
  }
}
