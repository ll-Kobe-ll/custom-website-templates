import { useState, useRef } from "react";

interface Props {
  web3formsKey: string;
  turnstilesiteKey: string;
  businessName: string;
  /** When provided, shows a "What do you need?" dropdown (quote mode). */
  services?: string[];
  heading?: string;
  submitLabel?: string;
}

export default function ContactForm({
  web3formsKey,
  turnstilesiteKey,
  businessName,
  services,
  heading = "Send Us a Message",
  submitLabel = "Send Message",
}: Props) {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const hasTurnstile = turnstilesiteKey && !turnstilesiteKey.startsWith("YOUR_");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("loading");
    const data = new FormData(e.currentTarget);
    if (data.get("botcheck")) { setFormState("idle"); return; }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          service: data.get("service") || undefined,
          message: data.get("message"),
          "cf-turnstile-response": data.get("cf-turnstile-response"),
          subject: `New inquiry from ${data.get("name")} via ${businessName}`,
          from_name: businessName,
        }),
      });
      const json = await res.json();
      setFormState(json.success ? "success" : "error");
      if (json.success) formRef.current?.reset();
    } catch {
      setFormState("error");
    }
  }

  const field = "w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-brand-primary";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-7 shadow-2xl space-y-4 text-gray-900"
      aria-labelledby="contact-form-heading"
    >
      <h3 id="contact-form-heading" className="text-xl font-bold">{heading}</h3>
      <input type="checkbox" name="botcheck" className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="cf-name" className="sr-only">Your Name</label>
        <input id="cf-name" name="name" type="text" placeholder="Your Name" required className={field} />
      </div>
      <div>
        <label htmlFor="cf-phone" className="sr-only">Phone Number</label>
        <input id="cf-phone" name="phone" type="tel" placeholder="Phone Number" className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className="sr-only">Email Address</label>
        <input id="cf-email" name="email" type="email" placeholder="Email Address" required className={field} />
      </div>

      {services && services.length > 0 && (
        <div>
          <label htmlFor="cf-service" className="sr-only">What do you need?</label>
          <select id="cf-service" name="service" defaultValue="" className={field} required>
            <option value="" disabled>What can we help with?</option>
            {services.map((s) => (<option key={s} value={s}>{s}</option>))}
            <option value="Something else">Something else</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor="cf-message" className="sr-only">Message</label>
        <textarea id="cf-message" name="message" placeholder="Tell us what you need…" rows={4} className={`${field} resize-none`} />
      </div>

      {hasTurnstile && (
        <div className="overflow-x-auto min-h-[65px]">
          <div className="cf-turnstile" data-sitekey={turnstilesiteKey} data-theme="light" />
        </div>
      )}

      <button
        type="submit"
        disabled={formState === "loading" || formState === "success"}
        className="w-full rounded-full bg-brand-primary py-3.5 min-h-[48px] font-semibold text-white hover:opacity-90 disabled:opacity-60 transition"
      >
        {formState === "loading" ? "Sending…" : submitLabel}
      </button>

      <div className="min-h-[1.5rem]">
        {formState === "success" && (
          <p className="text-green-700 text-sm text-center font-medium" role="status">Message sent! We'll be in touch soon.</p>
        )}
        {formState === "error" && (
          <p className="text-red-600 text-sm text-center" role="alert">Something went wrong. Please call us directly.</p>
        )}
      </div>
    </form>
  );
}
