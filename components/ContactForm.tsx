"use client";

import { useState, type FormEvent } from "react";

type ContactFormProps = {
  consultation?: boolean;
};

export default function ContactForm({
  consultation = false,
}: ContactFormProps) {
  const [submissionType, setSubmissionType] = useState<"inquiry" | "feedback">("inquiry");
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<"error" | "success" | "">("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !phone || !message || (consultation && !service)) {
      setNotice(
        consultation
          ? "Please provide your name, phone number, selected service and message."
          : "Please provide your name, phone number and message.",
      );
      setNoticeType("error");
      return;
    }

    const messageType = consultation
      ? `Consultation: ${service}`
      : submissionType === "feedback"
        ? "Feedback"
        : "Enquiry";

    const text = [
      "Hi Favosa Farms,",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      messageType,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl =
      `https://wa.me/2348073228022?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    form.reset();
    setSubmissionType("inquiry");
    setNotice("Opening WhatsApp with your message...");
    setNoticeType("success");
  }

  return (
    <form className={`contact-form${consultation ? " consultation-form" : ""}`} onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="contact-name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="name"
            id="contact-name"
            name="name"
            placeholder="Your name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="contact-email">Email address</label>
          <input
            autoComplete="email"
            id="contact-email"
            name="email"
            placeholder="you@example.com"
            type="email"
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="contact-phone">
          Phone / WhatsApp <span aria-hidden="true">*</span>
        </label>
        <input
          autoComplete="tel"
          id="contact-phone"
          name="phone"
          placeholder="+234..."
          required
          type="tel"
        />
      </div>
      <div className="form-group">
        {consultation ? (
          <>
            <label htmlFor="contact-service">
              Select a service <span aria-hidden="true">*</span>
            </label>
            <select id="contact-service" name="service" required>
              <option value="">Choose a service</option>
              <option>Farm Setup</option>
              <option>Consultancy</option>
              <option>Training</option>
              <option>Farm Audit</option>
            </select>
          </>
        ) : (
          <>
            <label htmlFor="contact-subject">Message type</label>
            <select
              id="contact-subject"
              name="submission_type"
              onChange={(event) => setSubmissionType(event.target.value as "inquiry" | "feedback")}
              value={submissionType}
            >
              <option value="inquiry">Inquiry</option>
              <option value="feedback">Feedback</option>
            </select>
          </>
        )}
      </div>
      {!consultation && submissionType === "feedback" && (
        <div className="form-group">
          <label className="contact-feedback-consent">
            <input name="allow_publication" type="checkbox" />
            I agree that Favosa Farms may publish my name and feedback on its website.
          </label>
        </div>
      )}
      <div className="form-group">
        <label htmlFor="contact-message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell us what you need..."
          required
          rows={5}
        />
      </div>
      <button className="btn-solid form-submit" type="submit">
        {consultation
          ? "Request a consultation"
          : "Send message"}
      </button>
      <p aria-live="polite" className={`form-notice ${noticeType}`}>
        {notice}
      </p>
    </form>
  );
}
