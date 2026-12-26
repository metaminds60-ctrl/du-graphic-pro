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

/** Opens WhatsApp chat with the business number, pre-filled with the inquiry. */
export function openWhatsAppInquiry(subject: string, fields: InquiryField[]) {
  const text = encodeURIComponent(formatMessage(subject, fields));
  window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${text}`, "_blank");
}

/** Emails the inquiry to the business inbox via FormSubmit. Returns true on success. */
export async function emailInquiry(
  subject: string,
  fields: InquiryField[]
): Promise<boolean> {
  try {
    const payload: Record<string, string> = {
      _subject: subject,
      _template: "table",
      _captcha: "false",
    };
    for (const f of fields) {
      if (f.value && f.value.trim() !== "") payload[f.label] = f.value;
    }
    const res = await fetch(`https://formsubmit.co/ajax/${BUSINESS_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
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
  fields: InquiryField[]
): Promise<{ emailSent: boolean }> {
  openWhatsAppInquiry(subject, fields);
  const emailSent = await emailInquiry(subject, fields);
  return { emailSent };
}
