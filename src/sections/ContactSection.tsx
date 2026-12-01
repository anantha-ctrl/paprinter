import { useMemo, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send, User } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { BUSINESS, SERVICES, WHATSAPP_NUMBER, whatsappLink } from '@/data/services';
import Reveal from '@/components/Reveal';

interface FormState {
  name: string;
  mobile: string;
  email: string;
  productCode: string;
  quantity: string;
  message: string;
}

const INITIAL: FormState = {
  name: '',
  mobile: '',
  email: '',
  productCode: '',
  quantity: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const isValid = form.name.trim() !== '' && form.mobile.trim() !== '';

  const whatsappFormMessage = useMemo(() => {
    const lines = [
      'Hello, I would like to enquire about your printing services.',
      `Name: ${form.name || '-'}`,
      `Mobile: ${form.mobile || '-'}`,
      form.email ? `Email: ${form.email}` : '',
      form.productCode ? `Service Required: ${form.productCode}` : '',
      form.quantity ? `Quantity Required: ${form.quantity}` : '',
      form.message ? `Message: ${form.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === 'saving') return;
    setStatus('saving');

    try {
      const res = await fetch('/api/enquiry.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          mobile: form.mobile.trim(),
          email: form.email.trim(),
          productCode: form.productCode,
          quantity: form.quantity.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error ?? 'Request failed');
    } catch {
      setStatus('error');
      return;
    }

    setStatus('done');
    setForm(INITIAL);
  };

  const inputClass =
    'w-full rounded-xl border border-navy-200 bg-cream/60 px-4 py-3.5 text-sm text-navy-950 outline-none transition-colors placeholder:text-navy-400 focus:border-brand-600';

  return (
    <section id="contact" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
            Contact Us
          </p>
          <h2 className="gold-rule mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
            Let&apos;s Print It for You
          </h2>
          <p className="mt-5 leading-relaxed text-navy-800/80">
            Share your requirement and we will respond with paper
            options, design details and a quotation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-sm sm:p-10">
              {status === 'done' ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-navy-500" />
                  <h3 className="mt-5 font-display text-3xl font-semibold text-navy-950">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-800/80">
                    Thank you! Our team will get back to you shortly. For an
                    instant response, continue the conversation on WhatsApp.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#1fb959]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="rounded-full border border-navy-800 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-navy-800 transition-all hover:bg-navy-800 hover:text-cream"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={update('name')}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="mobile" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Mobile Number *
                      </label>
                      <input
                        id="mobile"
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={update('mobile')}
                        placeholder="+91 00000 00000"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="product" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Service Required
                      </label>
                      <select
                        id="product"
                        value={form.productCode}
                        onChange={update('productCode')}
                        className={inputClass}
                      >
                        <option value="">General enquiry</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="quantity" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Quantity Required
                      </label>
                      <input
                        id="quantity"
                        type="text"
                        value={form.quantity}
                        onChange={update('quantity')}
                        placeholder="e.g. 250"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Tell us what you need printed — size, paper, colours and timeline…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                      Something went wrong while sending your enquiry. Please try
                      again, or reach us directly on WhatsApp.
                    </p>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={!isValid || status === 'saving'}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {status === 'saving' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      Send Enquiry
                    </button>
                    <a
                      href={whatsappFormMessage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#1fb959]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                  </div>
                  <p className="text-center text-xs text-navy-600">
                    Fields marked * are required. Your details are used only to
                    respond to your enquiry.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact info */}
          <Reveal delay={0.12} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="flex-1 rounded-3xl bg-navy-950 p-8 text-cream/80">
                <h3 className="font-display text-2xl font-semibold text-cream">
                  Business Details
                </h3>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-sun-400" />
                    <div>
                      <p className="font-semibold text-cream">Owner</p>
                      <p className="mt-0.5">{BUSINESS.owner}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sun-400" />
                    <div>
                      <p className="font-semibold text-cream">Phone</p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-0.5 inline-block transition-colors hover:text-sun-300"
                      >
                        {BUSINESS.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-sun-400" />
                    <div>
                      <p className="font-semibold text-cream">WhatsApp</p>
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block transition-colors hover:text-sun-300"
                      >
                        Chat with us on WhatsApp
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sun-400" />
                    <div>
                      <p className="font-semibold text-cream">Email</p>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="mt-0.5 inline-block break-all transition-colors hover:text-sun-300"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sun-400" />
                    <div>
                      <p className="font-semibold text-cream">Address</p>
                      <p className="mt-0.5">{BUSINESS.address}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
