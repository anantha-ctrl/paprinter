import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Building2,
  Clock,
  Flower2,
  HeartHandshake,
  Palette,
  Printer,
  Store,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { sectionLink, whatsappLink } from '@/data/services';
import Reveal from '@/components/Reveal';

const VALUES = [
  {
    icon: BadgeCheck,
    title: 'Quality Printing',
    text: 'Sharp, clean prints on good paper — every job is checked before delivery.',
  },
  {
    icon: Palette,
    title: 'Design Support',
    text: 'Send your content and we help with the layout, or print your ready design.',
  },
  {
    icon: Printer,
    title: 'Offset & Digital',
    text: 'Offset for large quantities at the best rate, digital for quick short runs.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    text: 'Clear timelines and quick turnaround, so your print is ready when you need it.',
  },
];

const AUDIENCES = [
  {
    icon: Store,
    title: 'Shops & Small Businesses',
    text: 'Visiting cards, bill books, pamphlets and product stickers.',
  },
  {
    icon: Building2,
    title: 'Companies & Offices',
    text: 'Letterheads, envelopes, invoice books and bulk offset printing.',
  },
  {
    icon: Flower2,
    title: 'Temples & Functions',
    text: 'Festival notices, invitations and vibhuti covers.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
            About Us
          </p>
          <h2 className="gold-rule mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
            Your Local Printing Press
          </h2>
          <p className="mt-6 leading-relaxed text-navy-800/85">
            PA Printers is an offset and digital printing press in Erode. From
            visiting cards and bill books to pamphlets, stickers, temple
            festival notices and vibhuti covers, we print for shops,
            businesses, temples and families — with care for quality and
            on-time delivery.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="group h-full rounded-2xl border border-navy-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:shadow-lg">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 transition-colors group-hover:bg-brand-600">
                  <v.icon className="h-6 w-6 text-sun-400 transition-colors group-hover:text-white" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-navy-950">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-800/80">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-950 p-10 shadow-xl sm:p-12">
              <div
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl"
                aria-hidden="true"
              />
              <Printer className="h-10 w-10 text-sun-400" strokeWidth={1.25} />
              <h3 className="mt-5 font-display text-4xl font-semibold text-cream">
                Who We Serve
              </h3>
              <ul className="mt-7 space-y-5">
                {AUDIENCES.map((row) => (
                  <li key={row.title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sun-400/40 bg-navy-950">
                      <row.icon className="h-5 w-5 text-sun-400" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h4 className="font-semibold text-cream">{row.title}</h4>
                      <p className="mt-1 text-sm text-cream/70">{row.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h3 className="gold-rule gold-rule-left font-display text-4xl font-semibold text-navy-950">
              Printing, Made Simple
            </h3>
            <p className="mt-6 leading-relaxed text-navy-800/85">
              Tell us what you need printed, the quantity and when you need it.
              We suggest the right paper and printing method, share a proof for
              your approval and print it on time. Send your requirement on
              WhatsApp for a quick quotation.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Proof approval before printing',
                'Small and bulk quantities',
                'Offset and digital printing under one roof',
                'Friendly, direct support',
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-navy-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#1fb959]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <Link
                to={sectionLink('contact')}
                className="flex items-center gap-2 rounded-full border border-navy-800 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-navy-800 transition-all hover:bg-navy-800 hover:text-cream"
              >
                <HeartHandshake className="h-4 w-4" />
                Send an Enquiry
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
