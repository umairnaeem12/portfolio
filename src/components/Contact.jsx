import { useEffect, useRef, useState } from "react";

import { sendMessage } from "../content/emailApi";
import { nextSteps, profile, topics } from "../content/site";
import LineIcon from "./LineIcon";
import Mascot from "./Mascot";
import Pop from "./Pop";

const check = ({ name, email, message, starter }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Please add your name.";
  if (!email.trim()) errors.email = "Please add your email, so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "This email looks incomplete.";
  if (!message.trim()) errors.message = "Please write a few words about what you need.";
  else if (message.trim() === starter.trim()) errors.message = "Please complete the lines above, even briefly.";
  return errors;
};

const mailLink = ({ topic, message }) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`;

const Field = ({ as: Tag = "input", label, name, error, className = "", fieldClass = "", ...rest }) => (
  <div className={className}>
    <label htmlFor={`contact-${name}`} className="font-bold">
      {label}
    </label>
    <Tag
      id={`contact-${name}`}
      name={name}
      aria-required="true"
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `contact-${name}-error` : undefined}
      className={`mt-2 block w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-lg font-medium transition-colors duration-300 focus:border-violet ${
        error ? "border-[#b3195f]" : "border-[#8a80a6]"
      } ${fieldClass}`}
      {...rest}
    />
    {error && (
      <p id={`contact-${name}-error`} className="mt-2 flex items-center gap-2 font-semibold text-[#b3195f]">
        <LineIcon name="alert" className="h-5 w-5 shrink-0" />
        {error}
      </p>
    )}
  </div>
);

const Sent = ({ email, onAgain }) => {
  const title = useRef(null);

  // The form is gone, so move the focus to what replaced it.
  useEffect(() => title.current.focus({ preventScroll: true }), []);

  return (
    <div className="show m-auto max-w-sm py-10 text-center">
      <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint">
        <LineIcon name="check" className="h-10 w-10" />
      </span>
      <h3 ref={title} tabIndex={-1} className="tile-title mt-7 !outline-none">
        Message sent
      </h3>
      <p className="mt-4 text-lg leading-snug">
        Thank you. I'll reply to <span className="break-words font-bold">{email}</span>.
      </p>
      <button type="button" onClick={onAgain} className="btn mt-8 bg-page text-ink">
        Write another message
      </button>
    </div>
  );
};

const Contact = ({ enquiry, onChange, onTopic }) => {
  const form = useRef(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  const clearError = (field) => setErrors((current) => ({ ...current, [field]: undefined }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const found = check({ name, email, ...enquiry });
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      setStatus("idle");
      form.current.elements[first].focus();
      return;
    }

    setStatus("sending");
    try {
      await sendMessage({
        name: name.trim(),
        email: email.trim(),
        topic: enquiry.topic,
        message: enquiry.message.trim(),
        website: form.current.elements.website.value,
      });
      onChange({ ...enquiry, message: "", starter: "" });
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-site px-4 pt-24 sm:pt-32">
      <Pop className="tile on-dark grid gap-10 bg-violet text-white sm:!p-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="max-w-[9ch] text-6xl font-extrabold leading-[0.9] tracking-[-0.045em] sm:text-8xl">
              Let's get it unstuck
            </h2>
            <p className="mt-6 max-w-md text-xl font-medium leading-snug">
              Tell me what you wanted the AI to do, and what happens now. The first check is free.
            </p>
          </div>

          <ol className="max-w-lg">
            {nextSteps.map(({ icon, title, text }, index) => (
              <li key={title} className="relative flex gap-4 pb-7 last:pb-0">
                {index < nextSteps.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[1.4375rem] top-12 w-0.5 bg-white/30" />
                )}
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-violet">
                  <LineIcon name={icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-tight tracking-tight">{title}</h3>
                  <p className="mt-1 text-lg leading-snug text-white/90">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-loop className="relative mt-auto hidden h-52 overflow-hidden rounded-3xl bg-yellow lg:block">
            <Mascot className="absolute inset-x-0 top-2 h-64 w-full" />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a href={`mailto:${profile.email}`} className="btn max-w-full bg-yellow text-ink">
              Email me
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
                LinkedIn
              </a>
            )}
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
              See my GitHub
            </a>
          </div>
        </div>

        <div id="contact-form" className="on-light flex scroll-mt-24 flex-col rounded-3xl bg-white p-5 text-ink sm:p-8">
          {status === "sent" ? (
            <Sent email={email} onAgain={() => setStatus("idle")} />
          ) : (
            <form ref={form} noValidate onSubmit={handleSubmit} className="flex flex-1 flex-col gap-6">
              <fieldset disabled={sending}>
                <legend className="font-bold">What do you need?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <label
                      key={topic.name}
                      className="cursor-pointer rounded-full bg-page px-4 py-2.5 font-semibold transition-colors duration-300 hover:bg-line has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
                    >
                      <input
                        type="radio"
                        name="topic"
                        value={topic.name}
                        checked={enquiry.topic === topic.name}
                        onChange={() => {
                          onTopic(topic.name);
                          clearError("message");
                        }}
                        className="sr-only"
                      />
                      {topic.name}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  readOnly={sending}
                  value={name}
                  error={errors.name}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={200}
                  readOnly={sending}
                  value={email}
                  error={errors.email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearError("email");
                  }}
                />
              </div>

              <Field
                as="textarea"
                label="Message"
                name="message"
                autoComplete="off"
                rows={8}
                maxLength={5000}
                readOnly={sending}
                value={enquiry.message}
                error={errors.message}
                onChange={(event) => {
                  onChange({ ...enquiry, message: event.target.value });
                  clearError("message");
                }}
                className="flex flex-1 flex-col"
                fieldClass="flex-1 leading-snug"
              />

              {/* Bots fill this in, people never see it. */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <input type="text" name="website" aria-label="Leave empty" tabIndex={-1} autoComplete="off" />
              </div>

              {status === "failed" && (
                <div role="alert" className="rounded-2xl bg-pink p-5 text-lg leading-snug">
                  <p className="font-bold">Your message wasn't sent, but your text is still here.</p>
                  <p className="mt-1">
                    Try again, or send it from your own email to{" "}
                    <span className="break-words font-semibold">{profile.email}</span>.
                  </p>
                  <a href={mailLink(enquiry)} className="btn mt-4 bg-white text-ink">
                    Open in my email app
                  </a>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  aria-disabled={sending}
                  className="btn w-full bg-ink text-white aria-disabled:cursor-wait aria-disabled:opacity-70"
                >
                  {sending ? "Sending…" : status === "failed" ? "Try again" : "Send message"}
                </button>
                <p className="mt-3 text-center text-muted">I only use your details to reply to you.</p>
              </div>
            </form>
          )}
        </div>
      </Pop>
    </section>
  );
};

export default Contact;
