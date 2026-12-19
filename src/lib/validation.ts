/** Shared validation used by both the browser (instant feedback) and the server (authoritative). */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export function validateNewsletter(input: { name?: string; email?: string; consent?: boolean }) {
  const errors: FieldErrors<"name" | "email" | "consent"> = {};
  const email = (input.email ?? "").trim();
  const name = (input.name ?? "").trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "Please enter a valid email address, like name@example.com.";
  if (name.length > 100) errors.name = "Please keep your name under 100 characters.";
  if (!input.consent) errors.consent = "Please confirm you'd like to receive the newsletter.";
  return { errors, values: { email: email.toLowerCase(), name } };
}

export function validateContact(input: { name?: string; email?: string; subject?: string; message?: string }) {
  const errors: FieldErrors<"name" | "email" | "subject" | "message"> = {};
  const values = {
    name: (input.name ?? "").trim(),
    email: (input.email ?? "").trim(),
    subject: (input.subject ?? "").trim(),
    message: (input.message ?? "").trim(),
  };
  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length > 100) errors.name = "Please keep your name under 100 characters.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email address, like name@example.com.";
  if (!values.subject) errors.subject = "Please choose a subject.";
  if (values.message.length < 20) errors.message = "Please write at least 20 characters so we can help.";
  else if (values.message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";
  return { errors, values };
}
