import type { TContactUsFormState } from "~/src/ts";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router";

// For basic required field check
const isFormValid = (form: TContactUsFormState) =>
  form.name && form.email && form.message && form.privacy;

type TProps = {
  id?: string;
  className?: string;
};

const initialFormState: TContactUsFormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  privacy: false,
};

export default function ContactUsForm({ id, className }: TProps) {
  const [form, setForm] = useState<TContactUsFormState>(initialFormState);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<null | string>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid(form)) {
      alert("Please fill all required fields and accept the privacy policy.");
      return;
    }
    setSubmitting(true);

    // Simulate API submit
    setTimeout(() => {
      setSubmitting(false);
      setForm(initialFormState);
      setStatusMessage("Mission command has received your uplink. Strategic response initialized.");
      // alert("Your application has been submitted successfully!");
    }, 1200);
  };

  useEffect(() => {
    if (!statusMessage) return;

    const timer = setTimeout(() => {
      setStatusMessage(null);
    }, 10_000);

    return () => clearTimeout(timer);
  }, [statusMessage]);

  return (
    <form
      id={id || ""}
      onSubmit={handleSubmit}
      className={`space-y-8 [&_input]:placeholder-white/30 text-white block [&_input]:pb-4 [&_input]:w-full [&_input]:border-b [&_input]:border-white/10 [&_input]:bg-transparent [&_input]:focus:outline-none [&_input]:focus:border-accent [&_input]:transition-all ${className || ""}`}
      autoComplete="off"
    >
      <input
        type="text"
        name="name"
        placeholder="Protocol Name (Full Name)"
        required
        minLength={3}
        maxLength={30}
        value={form.name}
        onChange={handleChange}
        disabled={submitting}
      />
      <input
        type="email"
        name="email"
        placeholder="Neural ID (Email Address)"
        required
        value={form.email}
        onChange={handleChange}
        disabled={submitting}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Comm-Freq (Phone Optional)"
        value={form.phone}
        maxLength={10}
        minLength={10}
        pattern="[0-9]{10}"
        onChange={handleChange}
        disabled={submitting}
      />
      <textarea
        name="message"
        placeholder="Mission Briefing (Details...)"
        required
        minLength={5}
        maxLength={500}
        rows={3}
        className="resize-none block placeholder-white/30 w-full border-b border-white/10 bg-transparent pb-4 focus:outline-none focus:border-accent transition-all text-white"
        value={form.message}
        onChange={handleChange}
        disabled={submitting}
      />
      <label className="flex items-center w-fit gap-2 mt-2 text-white/50 text-sm cursor-pointer hover:text-white transition-colors">
        <input
          type="checkbox"
          name="privacy"
          required
          aria-label="Accept privacy policy"
          checked={form.privacy}
          onChange={handleChange}
          className="accent-accent w-fit!"
          disabled={submitting}
        />
        I agree to the{" "}
        <Link target="_blank" to={"/privacy-policy"} className="underline text-accent">
          Mission Protocol (Privacy)
        </Link>
      </label>

      <button
        type="submit"
        className="transition-all group flex items-center justify-center gap-2 cursor-pointer p-4 px-6 bg-accent text-white font-bold uppercase tracking-[0.2em] text-xs w-full shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={submitting}
      >
        {submitting ? "Transmitting..." : "Establish Uplink"}
      </button>
      <p className="text-accent text-sm font-medium italic animate-pulse" aria-live="polite">
        {statusMessage}
      </p>
    </form>
  );
}
