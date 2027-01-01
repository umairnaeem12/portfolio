import { profile } from "./site";

const TIMEOUT_MS = 20000;

const timeout = () =>
  new Promise((_, reject) => {
    setTimeout(() => reject(new Error("EmailJS did not answer in time.")), TIMEOUT_MS);
  });

export const sendMessage = async ({ name, email, topic, message }) => {
  const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS is not configured: set the three VITE_APP_EMAILJS_* variables before building.");
  }

  // Loaded on submit so visitors who never write don't download it.
  const { default: emailjs } = await import("@emailjs/browser");

  const sending = emailjs.send(
    serviceId,
    templateId,
    {
      from_name: name,
      to_name: profile.name,
      from_email: email,
      to_email: profile.email,
      // The topic goes in the text, so the EmailJS template needs no new field.
      message: `Topic: ${topic}\n\n${message}`,
    },
    publicKey,
  );

  // Without this a dead connection would leave the button on "Sending".
  return Promise.race([sending, timeout()]);
};
