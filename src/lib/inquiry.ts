// Sends website inquiries to DU Graphics & Printers via WhatsApp and email.
export const BUSINESS_WHATSAPP = "923194007041";
export const BUSINESS_EMAIL = "dugraphicsprinters@gmail.com";

export type InquiryField = { label: string; value?: string };

function formatMessage(subject: string, fields: InquiryField[]): string {
  const lines = fields
    .filter((f) => f.value && f.value.trim() !== "")
    .map((f) => `${f.label}: ${f.value}`);
  return [`*${subject}*`, "", ...lines, "", "— Sent from dugraphicsprinters website"].join("\n");
}

export function whatsAppUrl(subject: string, fields: InquiryField[]): string {
  const text = encodeURIComponent(formatMessage(subject, fields));
  return `https://api.whatsapp.com/send?phone=${BUSINESS_WHATSAPP}&text=${text}`;
}

/** Opens WhatsApp chat with the business number, pre-filled with the inquiry. */
export function openWhatsAppInquiry(subject: string, fields: InquiryField[]) {
  window.location.href = whatsAppUrl(subject, fields);
}

/** Emails the inquiry to the business inbox via FormSubmit. Returns true on success. */
export async function emailInquiry(
  subject: string,
  fields: InquiryField[],
  files: File[] = []
): Promise<boolean> {
  try {
    const formData = new FormData();
    formData.append("_subject", subject);
    formData.append("_template", "table");
    formData.append("_captcha", "false");
    for (const f of fields) {
      if (f.value && f.value.trim() !== "") formData.append(f.label, f.value);
    }
    for (const file of files) formData.append("attachment", file, file.name);
    const res = await fetch(`https://formsubmit.co/ajax/${BUSINESS_EMAIL}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
      keepalive: true,
    });
    const data = await res.json().catch(() => null);
    return res.ok && (data?.success === "true" || data?.success === true);
  } catch {
    return false;
  }
}

/**
 * Delivers an inquiry on both channels: WhatsApp opens immediately with the
 * details pre-filled, and a copy is emailed to the business inbox.
 */
export async function sendInquiry(
  subject: string,
  fields: InquiryField[],
  files: File[] = []
): Promise<{ emailSent: boolean }> {
  // Email first (keepalive lets it finish during navigation), then WhatsApp.
  // Same-tab navigation is used because browsers block window.open popups
  // after async form validation, which previously stopped WhatsApp opening.
  const emailPromise = emailInquiry(subject, fields, files);
  const emailSent = await Promise.race([
    emailPromise,
    new Promise<boolean>((resolve) => setTimeout(() => resolve(false), files.length ? 15000 : 4000)),
  ]);
  openWhatsAppInquiry(subject, fields);
  return { emailSent };
}
