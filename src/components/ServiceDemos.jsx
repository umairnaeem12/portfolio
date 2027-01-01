import { useState } from "react";

import Frame from "./Frame";
import LineIcon from "./LineIcon";

const questions = [
  {
    ask: "Can I return a sale item after 30 days?",
    answer: "No. Sale items can be returned within 14 days of delivery, unworn and with the tags on.",
    source: "Returns policy, section 3",
  },
  {
    ask: "Do you ship to Norway?",
    answer: "Yes. Delivery takes 4 to 6 working days, and import tax is paid at checkout.",
    source: "Shipping guide, page 2",
  },
  {
    ask: "Can you match a competitor's price?",
    answer: "I can't find a policy on that, so I don't want to guess. I've passed this to the support team.",
    source: null,
  },
];

export const AssistantDemo = () => {
  const [index, setIndex] = useState(0);
  const { ask, answer, source } = questions[index];

  return (
    <Frame icon="chat" title="Store assistant">
      <div key={index} aria-live="polite" className="flex-1">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-violet px-4 py-3 text-white">{ask}</p>
        <div className="mt-5 flex gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white">
            <LineIcon name="chat" className="h-[1.125rem] w-[1.125rem]" />
          </span>
          <div className="max-w-md">
            <p className="rounded-2xl rounded-tl-md bg-page px-4 py-3 leading-relaxed">{answer}</p>
            <p
              className={`mt-2.5 flex w-fit items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold ${
                source ? "border-line" : "border-yellow bg-yellow/25"
              }`}
            >
              <LineIcon name={source ? "document" : "person"} className="h-4 w-4 shrink-0" />
              {source ? `Source: ${source}` : "Handed to a person"}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-6 text-sm font-semibold text-muted">Try another question</p>
      <div className="mt-2.5 grid gap-2">
        {questions.map((question, i) => (
          <button
            key={question.ask}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`min-h-[2.75rem] rounded-xl border px-4 py-2 text-left font-medium transition-colors duration-300 ${
              i === index ? "border-violet bg-violet/5 text-violet" : "border-line hover:border-ink"
            }`}
          >
            {question.ask}
          </button>
        ))}
      </div>
    </Frame>
  );
};

const agentSteps = [
  { title: "Read the invoice", detail: "Supplier email, PDF attached" },
  { title: "Matched it to an order", detail: "Purchase order 1042" },
  { title: "Compared the totals", detail: "Invoice is $80 higher than the order" },
];

const waiting = { title: "Waiting for you", detail: "Differences over $50 need a person" };

const outcomes = {
  approved: { title: "Sent to accounts", detail: "You approved the $80 difference" },
  rejected: { title: "Query sent to the supplier", detail: "Payment is on hold until they reply" },
};

const totals = [
  { label: "Order", value: "$1,240" },
  { label: "Invoice", value: "$1,320" },
  { label: "Difference", value: "$80" },
];

export const AgentDemo = () => {
  const [decision, setDecision] = useState(null);
  const steps = [...agentSteps, decision ? outcomes[decision] : waiting];

  return (
    <Frame icon="invoice" title="Invoice agent">
      <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
        {totals.map(({ label, value }, i) => (
          <div key={label} className="px-3 py-3 sm:px-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className={`text-lg font-bold tabular-nums sm:text-xl ${i === 2 ? "text-violet" : ""}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <ol aria-live="polite" className="mt-6 flex-1">
        {steps.map(({ title, detail }, i) => {
          const last = i === agentSteps.length;
          const open = last && !decision;
          return (
            <li key={title} className="relative flex gap-4 pb-5 last:pb-0">
              {!last && <span aria-hidden="true" className="absolute bottom-0 left-[0.9375rem] top-8 w-px bg-line" />}
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                  open ? "border-2 border-violet text-violet" : "bg-violet text-white"
                }`}
              >
                <LineIcon name={open ? "person" : "check"} className="h-4 w-4" />
              </span>
              <div>
                <p className="font-bold leading-snug">{title}</p>
                <p className="text-muted">{detail}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex min-h-[5rem] flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        {decision ? (
          <>
            <p className="font-bold">Done. Every step is logged.</p>
            <button type="button" onClick={() => setDecision(null)} className="btn min-h-[2.75rem] bg-page px-5">
              Run again
            </button>
          </>
        ) : (
          <>
            <p className="font-bold">Pay this invoice?</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDecision("rejected")}
                className="btn min-h-[2.75rem] bg-page px-5"
              >
                Query it
              </button>
              <button
                type="button"
                onClick={() => setDecision("approved")}
                className="btn min-h-[2.75rem] bg-violet px-5 text-white"
              >
                Approve
              </button>
            </div>
          </>
        )}
      </div>
    </Frame>
  );
};

const reviews = [
  { stars: 4, text: "Love the jacket, but the sleeves run long. Had to exchange for a smaller size." },
  { stars: 3, text: "Great quality. Delivery took nine days though, and tracking never updated." },
  { stars: 5, text: "Second one I've bought. Warm and light. Size down if you're between sizes." },
];

const summary = [
  { icon: "like", label: "Customers like", text: "Warmth, weight and quality" },
  { icon: "alert", label: "Fix first", text: "Sizing runs large, mentioned in 2 of 3 reviews" },
  { icon: "clock", label: "Also watch", text: "One late delivery with no tracking" },
];

const Stars = ({ count }) => (
  <svg viewBox="0 0 100 20" role="img" aria-label={`${count} out of 5 stars`} className="h-4 w-20">
    {[0, 1, 2, 3, 4].map((i) => (
      <path
        key={i}
        d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"
        transform={`translate(${i * 20} 0)`}
        fill={i < count ? "#f5b400" : "#ddd6ee"}
      />
    ))}
  </svg>
);

export const FeatureDemo = () => {
  const [summarised, setSummarised] = useState(false);

  return (
    <Frame icon="app" title="Product reviews">
      <div aria-live="polite" className="flex-1">
        {summarised ? (
          <dl key="summary" className="divide-y divide-line">
            {summary.map(({ icon, label, text }) => (
              <div key={label} className="flex gap-4 py-5 first:pt-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet/10 text-violet">
                  <LineIcon name={icon} />
                </span>
                <div>
                  <dt className="text-muted">{label}</dt>
                  <dd className="mt-0.5 text-lg font-bold leading-snug">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        ) : (
          <ul key="reviews" className="divide-y divide-line">
            {reviews.map(({ stars, text }) => (
              <li key={text} className="py-5 first:pt-0">
                <Stars count={stars} />
                <p className="mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button type="button" onClick={() => setSummarised(!summarised)} className="btn mt-6 w-full bg-violet text-white">
        {summarised ? "Show the reviews" : "Summarise reviews"}
      </button>
    </Frame>
  );
};
