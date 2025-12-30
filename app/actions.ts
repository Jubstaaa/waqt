"use server";

import { getLocale, getTranslations } from "next-intl/server";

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
