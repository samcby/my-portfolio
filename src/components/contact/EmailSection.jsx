"use client";

import { useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

const initialStatus = { type: "idle", message: "" };

const EmailSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(initialStatus);

  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus(initialStatus);

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response
        .json()
        .catch(() => ({ message: "The message could not be sent." }));

      if (!response.ok) {
        throw new Error(result.message || "The message could not be sent.");
      }

      setStatus({
        type: "success",
        message: "Thanks for reaching out. I will reply as soon as I can.",
      });
      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "The message could not be sent. Please use the direct email link instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="grid items-start gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-16 xl:gap-24">
      <div className="min-w-0">
        <h1 className="page-heading mb-6 lg:mt-2">Contact Me</h1>
        <p className="muted max-w-xl leading-7 sm:text-lg sm:leading-8">
          I&apos;m open to research collaborations, engineering internships, and
          conversations about IC design, EDA, computer architecture, and hardware acceleration.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="mailto:samchenbingyu@gmail.com" className="text-link">
            <EnvelopeIcon className="size-5" /> samchenbingyu@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/bingyu-chen-b85b36324/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            LinkedIn <ArrowUpRightIcon className="size-4" />
          </a>
        </div>
        <dl className="rule mt-8 max-w-xl space-y-4 border-t pt-6 text-sm leading-6">
          {[
            ["Best for", "Research collaborations and internships"],
            ["Location", "Los Angeles, California"],
            ["Response style", "Thoughtful, technical, and direct"],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 sm:grid-cols-[8rem_1fr]">
              <dt className="quiet">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rule min-w-0 rounded-xl border bg-[var(--surface-bg)] p-5 sm:p-8 lg:p-10">
        {status.type === "success" ? (
          <div role="status" className="space-y-4">
            <h2 className="text-2xl">Message sent</h2>
            <p className="muted">{status.message}</p>
            <button type="button" onClick={() => setStatus(initialStatus)} className="action">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={sendEmail} aria-busy={isSubmitting} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <ContactField id="name" label="Your Name" type="text" autoComplete="name" maxLength={100} />
              <ContactField id="email" label="Your Email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
            </div>
            <ContactField
              id="subject"
              label="Subject"
              type="text"
              maxLength={150}
              placeholder="What would you like to discuss?"
            />
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-bold">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                maxLength={5000}
                required
                placeholder="Tell me about your project, role, or question."
                className="field resize-y"
              />
            </div>
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <p className="quiet text-[0.82rem] leading-5">
              Your information is used only to reply to this message. If delivery is unavailable, please{" "}
              <a href="mailto:samchenbingyu@gmail.com" className="accent underline">email me directly</a>.
            </p>
            {status.type === "error" && (
              <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-300">{status.message}</p>
            )}
            <button type="submit" disabled={isSubmitting} className="action max-sm:w-full">
              {isSubmitting ? "Sending..." : "Send Message"} <ArrowRightIcon className="size-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

function ContactField({ id, label, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">{label}</label>
      <input id={id} name={id} required className="field" {...inputProps} />
    </div>
  );
}

export default EmailSection;
