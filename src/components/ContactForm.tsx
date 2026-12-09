"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const topics = ["Treatments", "Assessments", "Memberships", "Aesthetics", "Clinical services", "Group visit", "Something else"];

type Status = "idle" | "sending" | "sent" | "mailto" | "offline" | "failed";

/**
 * Enquiry form. Posts to /api/contact, which emails the clinic once the mail
 * service is configured (see that file). If it is not configured yet, the form
 * opens the visitor's email app when the clinic email is known, and otherwise
 * says plainly that online enquiries are not switched on.
 *
 * Links such as /contact?topic=Memberships or
 * /contact?topic=Treatments&service=Cold%20Plunge arrive with the topic chosen
 * and, for a booking request, the message started.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("topic");
    if (wanted && topics.includes(wanted)) setTopic(wanted);
    const service = params.get("service");
    if (service) setMessage(`I would like to book ${service.slice(0, 80)}.\nDays and times that suit me: `);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");

    let res: Response | null = null;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      setStatus("failed");
      return;
    }

    if (res.ok) {
      form.reset();
      setMessage("");
      setStatus("sent");
    } else if (res.status === 503 && site.email) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${data.topic}`)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
    } else {
      setStatus(res.status === 503 ? "offline" : "failed");
    }
  }

  const notes: Record<Exclude<Status, "idle" | "sending">, string> = {
    sent: "Thank you. Your enquiry has been sent, and we will reply as soon as we can.",
    mailto: `Your email app should open with your enquiry ready to send. If it doesn’t, email us at ${site.email}.`,
    offline: "Online enquiries are not switched on yet. Please try again in a few days.",
    failed: "Your enquiry didn’t send. Check your connection and try again.",
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="t-label">
        Full name
        <input name="name" required maxLength={120} autoComplete="name" placeholder="Your name" className="field" />
      </label>
      <label className="t-label">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className="field" />
      </label>
      <label className="t-label">
        Phone (optional)
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" className="field" />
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
        <textarea
          name="message"
          required
          maxLength={5000}
          rows={4}
          placeholder="How can we help?"
          className="field"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      {/* Spam trap: hidden from people and screen readers, filled in only by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-[14px] leading-[22px] text-sage sm:col-span-2">
        Please don’t include medical details here. Share those during your appointment.
      </p>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p role="status" className="mt-5 text-[15px] leading-6 empty:hidden">
          {status !== "idle" && status !== "sending" ? notes[status] : ""}
        </p>
      </div>
    </form>
  );
}
