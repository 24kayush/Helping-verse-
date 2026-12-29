import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { BRAND, buildMailtoUrl, ServiceId, SERVICES } from '../data/siteData';
import { GmailBrandIcon, InstagramBrandIcon } from './BrandIcons';

interface ContactSectionProps {
  selectedService: ServiceId;
  onChangeService: (service: ServiceId) => void;
}

interface FormState {
  name: string;
  email: string;
  service: ServiceId;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DIRECT_EMAIL_URL = buildMailtoUrl(
  'Project Enquiry — HelpingVerse',
  "Hi HelpingVerse,\n\nI'm interested in your creative and digital marketing services.\n\nName:\nProject Details:\n"
);

function createEnquiryMailto(data: FormState): string {
  const subject = `Project Enquiry: ${data.service} — ${data.name.trim()}`;
  const body = [
    'Hi HelpingVerse,',
    '',
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Service Interested In: ${data.service}`,
    '',
    'Project Details:',
    data.details.trim(),
  ].join('\n');
  return buildMailtoUrl(subject, body);
}

export function ContactSection({
  selectedService,
  onChangeService,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: selectedService,
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<{ data: FormState; mailtoUrl: string } | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: selectedService }));
  }, [selectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.details.trim() || form.details.trim().length < 10) {
      next.details = 'Share a few details about your project before opening your email app.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const mailtoUrl = createEnquiryMailto(form);
    setPrepared({ data: { ...form }, mailtoUrl });

    // Open the visitor's default email client with prefilled subject and body
    window.location.href = mailtoUrl;
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!prepared) return;
    const { data } = prepared;
    const text = [
      `To: ${BRAND.email}`,
      `Subject: Project Enquiry: ${data.service} — ${data.name.trim()}`,
      '',
      'Hi HelpingVerse,',
      '',
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      `Service Interested In: ${data.service}`,
      '',
      'Project Details:',
      data.details.trim(),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2600);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleReset = () => {
    setPrepared(null);
    setCopiedMessage(false);
    setErrors({});
    setForm({
      name: '',
      email: '',
      service: selectedService,
      details: '',
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip py-16 sm:py-20 md:py-28 lg:py-32"
    >
      {/* Subtle warm radial glow anchoring the final CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[280px] sm:h-[340px] w-[520px] sm:w-[720px] rounded-full opacity-[0.12] blur-[110px] sm:blur-[120px]"
        style={{
          background: 'linear-gradient(90deg, #E11D84 0%, #F97316 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left editorial prompt with direct email CTA */}
          <div className="lg:col-span-5 min-w-0 hv-reveal space-y-6">
            <p className="text-sm font-medium text-[#FF4FA3]">Start a Conversation</p>
            <h2 className="font-display text-[clamp(1.95rem,7.2vw,3.35rem)] sm:text-[clamp(2.15rem,3.9vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              Ready to create something{' '}
              <span className="hv-gradient-text">worth remembering?</span>
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#9DA7B3] max-w-md">
              Reach out by email with your goals, formats needed, and timeline. We&apos;ll
              reply directly to help shape the right creative direction.
            </p>

            {/* Primary Email Block */}
            <div className="pt-5 border-t border-white/[0.08] space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#6E7987]">Official Email</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={BRAND.mailtoUrl}
                    className="group inline-flex min-h-[40px] items-center gap-2.5 font-display text-base sm:text-xl font-semibold text-white transition-colors hover:text-[#FF4FA3]"
                  >
                    <GmailBrandIcon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
                    <span className="break-all leading-tight">{BRAND.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] text-[#C8D0DA] transition-colors hover:border-white/30 hover:text-white"
                  >
                    {copiedAddress ? (
                      <Check className="h-4 w-4 text-[#FF4FA3]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <a
                href={DIRECT_EMAIL_URL}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full hv-gradient-bg px-7 py-3 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              >
                <Mail className="h-4 w-4 shrink-0" />
                Send Us an Email
              </a>
            </div>

            {/* Instagram Brand Link */}
            <div className="pt-4 border-t border-white/[0.08] space-y-2">
              <p className="text-xs font-medium text-[#6E7987]">Instagram</p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-2.5 text-sm sm:text-[15px] font-medium text-white transition-colors hover:text-[#FF4FA3]"
              >
                <InstagramBrandIcon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
                <span>{BRAND.handle}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4FA3]" />
              </a>
            </div>
          </div>

          {/* Right mailto enquiry form */}
          <div className="lg:col-span-7 min-w-0 hv-reveal">
            <div className="rounded-2xl border border-white/[0.1] bg-[#11161B] p-5 sm:p-7 md:p-9">
              {prepared ? (
                <div className="space-y-6 py-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E11D84]/15 text-[#FF4FA3]">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Opening your email app
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9DA7B3]">
                      We&apos;ve drafted your enquiry to{' '}
                      <a
                        href={BRAND.mailtoUrl}
                        className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#FF4FA3] break-all"
                      >
                        {BRAND.email}
                      </a>{' '}
                      with all details prefilled. Please hit send inside your email client
                      — nothing is stored or submitted on a server here.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#0B0F12] p-4 space-y-2 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-white/[0.06] pb-2">
                      <span className="text-[#6E7987]">Name</span>
                      <span className="text-white sm:text-right break-words">{prepared.data.name}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-white/[0.06] pb-2">
                      <span className="text-[#6E7987]">Email</span>
                      <span className="text-white sm:text-right break-all">{prepared.data.email}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-white/[0.06] pb-2">
                      <span className="text-[#6E7987]">Service Interested In</span>
                      <span className="text-[#FF4FA3] sm:text-right">{prepared.data.service}</span>
                    </div>
                    <div className="pt-1">
                      <span className="block text-[#6E7987] mb-1">Project Details</span>
                      <p className="text-[#D4DCE6] leading-relaxed whitespace-pre-wrap break-words">
                        {prepared.data.details}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={prepared.mailtoUrl}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full hv-gradient-bg px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      Open Email App Again
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.1]"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
                          Message Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 shrink-0" />
                          Copy Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 text-sm text-[#9DA7B3] transition-colors hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                      Edit enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-1">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      Project Enquiry
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#9DA7B3]">
                      Submitting opens your default email app with your message prefilled
                      to <span className="text-white break-all">{BRAND.email}</span>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-2 block text-xs font-medium text-[#C8D0DA]"
                      >
                        Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className="min-h-[48px] w-full rounded-xl border border-white/[0.12] bg-[#0B0F12] px-4 py-3 text-sm text-white placeholder:text-[#5F6B78] transition-colors focus:border-[#E11D84] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="enquiry-name-error" className="mt-1.5 text-xs text-[#FB923C]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-2 block text-xs font-medium text-[#C8D0DA]"
                      >
                        Email
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@brand.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        className="min-h-[48px] w-full rounded-xl border border-white/[0.12] bg-[#0B0F12] px-4 py-3 text-sm text-white placeholder:text-[#5F6B78] transition-colors focus:border-[#E11D84] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="enquiry-email-error" className="mt-1.5 text-xs text-[#FB923C]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="mb-2 block text-xs font-medium text-[#C8D0DA]"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => {
                        const value = e.target.value as ServiceId;
                        setForm((prev) => ({ ...prev, service: value }));
                        onChangeService(value);
                      }}
                      className="min-h-[48px] w-full rounded-xl border border-white/[0.12] bg-[#0B0F12] px-4 py-3 text-sm text-white transition-colors focus:border-[#E11D84] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id} className="bg-[#0B0F12]">
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-details"
                      className="mb-2 block text-xs font-medium text-[#C8D0DA]"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="enquiry-details"
                      name="details"
                      rows={5}
                      value={form.details}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, details: e.target.value }));
                        if (errors.details) {
                          setErrors((prev) => ({ ...prev, details: undefined }));
                        }
                      }}
                      placeholder="Tell us about your brand, goals, formats needed, and ideal timeline..."
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? 'enquiry-details-error' : undefined}
                      className="w-full resize-none rounded-xl border border-white/[0.12] bg-[#0B0F12] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-[#5F6B78] transition-colors focus:border-[#E11D84] focus:outline-none"
                    />
                    {errors.details && (
                      <p id="enquiry-details-error" className="mt-1.5 text-xs text-[#FB923C]">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full hv-gradient-bg px-7 py-3 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      Send Enquiry via Email
                    </button>
                    <span className="text-xs text-[#6E7987]">
                      Opens your default email client.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
