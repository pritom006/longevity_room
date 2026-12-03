"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const topics = ["Treatments", "Assessments", "Memberships", "Aesthetics", "Clinical services", "Group visit", "Something else"];

/**
 * Enquiry form (front end only). Until a backend or form service is connected,
 * submitting opens the visitor's email app with the message pre-filled.
 * To connect later: replace handleSubmit with a POST to a route handler,
 * Formspree, Resend, etc.
 *
 * A link such as /contact?topic=Memberships arrives with that topic chosen.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState(topics[0]);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("topic");
    if (wanted && topics.includes(wanted)) setTopic(wanted);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Enquiry: ${data.get("topic")}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "-"}\n\n${data.get("message")}`;
    const to = site.email || "hello@thelongevityroom.com"; // TODO: set site.email
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="t-label">
        Full name
        <input name="name" required autoComplete="name" placeholder="Your name" className="field" />
      </label>
      <label className="t-label">
        Email
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="field" />
      </label>
      <label className="t-label">
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" className="field" />
      </label>
      <label className="t-label">
        What is it about?
        <select name="topic" className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="t-label sm:col-span-2">
        Message
        <textarea name="message" required rows={4} placeholder="How can we help?" className="field" />
      </label>
      <p className="text-[14px] leading-[22px] text-sage sm:col-span-2">
        Please don’t include medical details here. Share those during your appointment.
      </p>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary">
          Send enquiry
        </button>
        {sent && (
          <p role="status" className="mt-5 text-[15px] leading-6">
            Your email app should open with your enquiry ready to send. If it doesn’t, email us at{" "}
            {site.email || "hello@thelongevityroom.com"}.
          </p>
        )}
      </div>
    </form>
  );
}
