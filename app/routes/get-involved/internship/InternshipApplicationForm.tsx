import type { TInternshipFormState } from "~/src/ts";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router";

const isFormValid = (form: TInternshipFormState) =>
  form.name &&
  form.email &&
  form.institution &&
  form.interest &&
  form.duration &&
  form.statement &&
  form.privacy;

const initialFormState: TInternshipFormState = {
  name: "",
  email: "",
  phone: "",
  institution: "",
  interest: "",
  duration: "",
  statement: "",
  privacy: false,
};

const interestType = [
  { id: "a1", value: "", label: "Mission Specialization" },
  {
    id: "a2",
    value: "orbital-mechanics",
    label: "Orbital Mechanics & Research",
  },
  { id: "a3", value: "quantum-systems", label: "Quantum Systems Lab" },
  { id: "a4", value: "planetary-defense", label: "Planetary Defense Unit" },
  {
    id: "a5",
    value: "lunar-mining",
    label: "Lunar Mining Operations",
  },
  {
    id: "a6",
    value: "mission-comms",
    label: "Mission Comms & Vision",
  },
];

const durationPreference = [
  { id: "a1", value: "", label: "Mission Duration" },
  { id: "a2", value: "8-weeks", label: "8 Weeks" },
  { id: "a3", value: "10-weeks", label: "10 Weeks" },
  { id: "a4", value: "12-weeks", label: "12 Weeks (Full Mission)" },
];

export default function InternshipApplicationForm({
  className,
}: {
  className?: string;
}) {
  const [form, setForm] = useState<TInternshipFormState>(initialFormState);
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!isFormValid(form)) {
      alert("Please fill all required protocols and accept the privacy data.");
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setForm(initialFormState);
      setStatusMessage(
        "Your cadet application has been received via neural uplink. Our crew will respond within 3–5 mission cycles."
      );
    }, 1200);
  };

  useEffect(() => {
    if (!statusMessage) return;
    const timer = setTimeout(() => setStatusMessage(null), 10_000);
    return () => clearTimeout(timer);
  }, [statusMessage]);

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-8 [&_input]:placeholder-light/30 text-white block 
      [&_input]:pb-4 [&_input]:w-full [&_input]:border-b 
      [&_input]:border-white/10 [&_input]:bg-transparent [&_input]:focus:outline-none 
      [&_input]:focus:border-cyan-500/50 transition-all ${className || ""}`}
      autoComplete="off"
    >
      <input
        type="text"
        name="name"
        placeholder="Full Name / Callsign"
        required
        minLength={3}
        maxLength={50}
        value={form.name}
        onChange={handleChange}
        disabled={submitting}
      />
      <input
        type="email"
        name="email"
        placeholder="Neural Uplink (Email Address)"
        required
        value={form.email}
        onChange={handleChange}
        disabled={submitting}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Comm-link (optional)"
        value={form.phone}
        maxLength={10}
        minLength={10}
        pattern="[0-9]{10}"
        onChange={handleChange}
        disabled={submitting}
      />
      <input
        type="text"
        name="institution"
        placeholder="Institution / Technical Background"
        required
        value={form.institution}
        onChange={handleChange}
        disabled={submitting}
      />
      <select
        name="interest"
        required
        value={form.interest}
        onChange={handleChange}
        disabled={submitting}
        title={`selected: ${form.interest}`}
        className="w-full border-b border-white/10 bg-transparent pb-4 focus:outline-none text-light/50 focus:text-light focus:border-cyan-500/50 transition-all"
      >
        {interestType.map((item) => (
          <option key={item.id} value={item.value} className="bg-slate-900 text-light">
            {item.label}
          </option>
        ))}
      </select>
      <select
        name="duration"
        required
        value={form.duration}
        onChange={handleChange}
        disabled={submitting}
        title={`selected: ${form.duration}`}
        className="w-full bg-transparent border-b border-white/10 pb-4 focus:outline-none text-light/50 focus:text-light focus:border-cyan-500/50 transition-all"
      >
        {durationPreference.map((item) => (
          <option key={item.id} value={item.value} className="bg-slate-900 text-light">
            {item.label}
          </option>
        ))}
      </select>
      <textarea
        name="statement"
        placeholder="Mission Intent (Why do you want to join as a cadet?)"
        required
        minLength={10}
        maxLength={500}
        rows={4}
        className="resize-none block placeholder-light/30 w-full border-b border-white/10 bg-transparent pb-4 focus:outline-none text-light focus:border-cyan-500/50 transition-all"
        value={form.statement}
        onChange={handleChange}
        disabled={submitting}
      />
      <label className="flex items-center w-fit gap-2 mt-2 text-gray-400 text-sm">
        <input
          type="checkbox"
          name="privacy"
          required
          aria-label="Accept privacy policy"
          checked={form.privacy}
          onChange={handleChange}
          className="accent-cyan-500 w-fit!"
          disabled={submitting}
        />
        I agree to the{" "}
        <Link target="_blank" to={"/privacy-policy"} className="underline text-cyan-500">
          mission protocols
        </Link>
      </label>

      <button
        type="submit"
        className="transition-all group flex items-center justify-center gap-1 cursor-pointer 
        p-4 px-8 bg-cyan-600 hover:bg-cyan-500 text-white font-bold w-full rounded-xl shadow-lg shadow-cyan-500/20"
        disabled={submitting}
      >
        {submitting ? "Uplinking..." : "Submit Activation Request"}
      </button>

      <p className="text-cyan-500 text-center font-semibold mt-4" aria-live="polite">
        {statusMessage}
      </p>
    </form>
  );
}
