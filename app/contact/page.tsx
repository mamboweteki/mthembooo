"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { Arrow, DimensionRule, SectionIndex } from "@/components/Primitives";

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  location: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  location: "",
  message: "",
};

const SUBJECTS = [
  { value: "residential", label: "Residential Construction" },
  { value: "commercial", label: "Commercial Construction" },
  { value: "civil", label: "Civil / Infrastructure" },
  { value: "plans", label: "House Plans & Custom Design" },
  { value: "equipment", label: "Plant & Equipment" },
  { value: "careers", label: "Careers" },
  { value: "other", label: "Other Enquiry" },
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subject = params.get("subject");
    const item = params.get("item");
    setForm((prev) => ({
      ...prev,
      subject: subject && SUBJECTS.some((s) => s.value === subject) ? subject : prev.subject,
      message: item ? `Enquiry regarding ${item}. ` : prev.message,
    }));
  }, []);

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `ME-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setRef(code);
    setSent(true);
  };

  return (
    <main className="bg-[#141714] text-[#FAF9F5]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-[130px] md:pt-[160px]">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <div className="flex items-center justify-between gap-4 border-b border-[rgba(250,249,245,0.18)] pb-4">
            <span className="mono-label text-[#C9AB74]">Commission / Enquiries</span>
            <span className="mono-fine text-[rgba(250,249,245,0.45)]">SHEET 07</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end py-14 md:py-20">
            <Reveal className="lg:col-span-8">
              <h1 className="display-xl">
                Start a <span className="editorial-accent text-[#C9AB74]">conversation</span>.
              </h1>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-4">
              <p className="body-copy text-[rgba(250,249,245,0.68)]">
                Whether you have a titled stand, a set of drawings or just a brief in mind — tell us
                where the project is and we will arrange the right conversation.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-3 border-t border-[rgba(250,249,245,0.18)]">
            {[
              { label: "Telephone", value: "+263776476365 +27785346757", href: "tel:+27785346757" },
              { label: "Email", value: "info@mthembocivilengineers.co.zw", href: "mailto:info@mthembocivilengineers.co.zw" },
              { label: "WhatsApp", value: "+27785346757", href: "https://wa.me/27785346757" },
            ].map((c, i) => (
              <div
                key={c.label}
                className={`py-6 ${i > 0 ? "sm:border-l border-[rgba(250,249,245,0.18)] sm:pl-6" : ""}`}
              >
                <div className="mono-fine text-[#C9AB74] mb-2">{c.label}</div>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="text-[17px] md:text-[20px] font-bold tracking-[-0.03em] hover:text-[#C9AB74] transition-colors"
                >
                  {c.value}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directory + Form */}
      <section className="py-20 md:py-28 border-t border-[rgba(250,249,245,0.18)]">
        <div className="shell">
          <SectionIndex
            num="01"
            title="Project Enquiry / Offices"
            note="Response within one working day"
            dark
            className="mb-14 md:mb-20"
          />

          <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
            {/* Left directory */}
            <div className="lg:col-span-5">
              <h2 className="text-[28px] font-extrabold uppercase tracking-[-0.04em] mb-8">
                Where to find us
              </h2>

              <div className="border-t border-[rgba(250,249,245,0.22)]">
                <div className="py-7 border-b border-[rgba(250,249,245,0.16)]">
                  <div className="flex items-center justify-between mono-fine text-[#C9AB74] mb-3">
                    <span>OFFICE 01 / HEAD OFFICE</span>
                    <span className="crosshair" />
                  </div>
                  <div className="text-[20px] font-bold tracking-[-0.03em]">Harare, Zimbabwe</div>
                  <div className="mono-fine text-[rgba(250,249,245,0.48)] mt-2">
                    17°49&apos;S 31°02&apos;E
                  </div>
                </div>
                <div className="py-7 border-b border-[rgba(250,249,245,0.16)]">
                  <div className="flex items-center justify-between mono-fine text-[#C9AB74] mb-3">
                    <span>OFFICE 02 / SOUTH AFRICA</span>
                    <span className="crosshair" />
                  </div>
                  <div className="text-[20px] font-bold tracking-[-0.03em]">Johannesburg, South Africa</div>
                  <div className="mono-fine text-[rgba(250,249,245,0.48)] mt-2">
                    26°12&apos;S 28°02&apos;E
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <div className="mono-label text-[#C9AB74] mb-5">WHAT HAPPENS NEXT</div>
                {[
                  { n: "01", copy: "We review your brief and respond within one working day." },
                  { n: "02", copy: "A site visit or desk review to understand ground, access and scope." },
                  { n: "03", copy: "A written scope, indicative programme and quantified estimate." },
                ].map((s) => (
                  <div
                    key={s.n}
                    className="flex gap-5 py-4 border-t border-[rgba(250,249,245,0.16)]"
                  >
                    <span className="mono-fine text-[#C9AB74] pt-1">{s.n}</span>
                    <p className="text-[14px] text-[rgba(250,249,245,0.68)]">{s.copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <DimensionRule label="DIRECT" dark />
                <div className="flex flex-wrap gap-3 mt-6">
                  {[
                    { label: "FB", href: "https://facebook.com" },
                    { label: "IG", href: "https://instagram.com" },
                    { label: "IN", href: "https://linkedin.com" },
                    { label: "WA", href: "https://wa.me/263123456789" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mono-label w-11 h-11 flex items-center justify-center border border-[rgba(250,249,245,0.24)] hover:border-[#C9AB74] hover:text-[#C9AB74] transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7">
              <h2 className="text-[28px] font-extrabold uppercase tracking-[-0.04em] mb-8">
                Send the brief
              </h2>

              {sent ? (
                <div className="border border-[#C9AB74] p-8 md:p-12 bg-[#123528]">
                  <div className="mono-label text-[#C9AB74] mb-5">ENQUIRY LOGGED / {ref}</div>
                  <h3 className="display-md mb-5">Thank you, {form.name || "friend"}.</h3>
                  <p className="body-copy text-[rgba(250,249,245,0.76)] max-w-[520px]">
                    Your brief has been recorded. Someone from our team will be in touch within one
                    working day to arrange the next step. Keep the reference above for your records.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm(INITIAL);
                    }}
                    className="outline-btn outline-btn-light mt-9"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-9">
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="field">
                      <label htmlFor="name">01 / Full name *</label>
                      <input
                        id="name"
                        name="name"
                        required
                        value={form.name}
                        onChange={update}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="email">02 / Email address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={update}
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="field">
                      <label htmlFor="phone">03 / Telephone</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update}
                        placeholder="+263 ..."
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="location">04 / Site location</label>
                      <input
                        id="location"
                        name="location"
                        value={form.location}
                        onChange={update}
                        placeholder="City / suburb"
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="subject">05 / Nature of enquiry *</label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={update}
                    >
                      <option value="">Select a discipline</option>
                      {SUBJECTS.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="message">06 / Project brief *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={update}
                      placeholder="Tell us about the site, the intended building, approximate size and target programme."
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[rgba(250,249,245,0.18)] pt-7">
                    <span className="mono-fine text-[rgba(250,249,245,0.45)]">
                      * REQUIRED FIELDS · NO OBLIGATION
                    </span>
                    <button type="submit" className="solid-btn solid-btn-light">
                      Submit Enquiry <Arrow size={12} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
