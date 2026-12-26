export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  website?: string;
}

export function emailDraftLink(values: ContactMessage) {
  const subject = values.subject?.trim() || `Portfolio Inquiry from ${values.name}`;
  const body = `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || 'Not provided'}\n\n${values.message}`;
  return `mailto:johnchemist91@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function deliverContact(values: ContactMessage, elapsedMs: number): Promise<boolean> {
  // Public connection details keep external deployments working without Vite settings.
  const url = import.meta.env?.VITE_SUPABASE_URL?.trim() || 'https://epfqzoniyldpktyyyaxv.supabase.co';
  const key = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() || 'sb_publishable_dYdK9jt0sPdSema6ykfPbA_gtLJZ3WP';
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/functions/v1/send-contact-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: key },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        name: values.name, email: values.email, phone: values.phone || '',
        message: values.subject ? `Subject: ${values.subject}\n\n${values.message}` : values.message,
        website: values.website || '', elapsedMs,
      }),
    });
    const data = await response.json();
    return response.ok && data?.success === true;
  } catch {
    return false;
  }
}