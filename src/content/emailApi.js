// The Worker in /worker. It holds the Resend key, which must never reach the browser.
const CONTACT_URL = import.meta.env.VITE_CONTACT_URL || "https://contact.qovixlyai.com";

// Without a limit a dead connection would leave the button on "Sending".
const TIMEOUT_MS = 20000;

export const sendMessage = async (message) => {
  const response = await fetch(CONTACT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`The contact Worker answered ${response.status}.`);
};
