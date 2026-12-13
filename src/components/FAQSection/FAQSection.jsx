'use client';
import FAQAccordion from '../eevagga/FAQAccordion';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const defaultFaqs = [
  {
    q: 'What is Eevagga?',
    a: 'Eevagga is a celebration brand for Bengaluru — planning end-to-end events across decor, food, gifting and venues. We handle everything so you can focus on the people in the room.',
  },
  {
    q: 'What types of birthday celebrations does Eevagga organise?',
    a: "We plan kids' birthdays, milestone birthdays, surprise setups, home celebrations, venue events, and themed parties — across any scale from intimate gatherings to large parties.",
  },
  {
    q: 'Can I book a complete birthday celebration through Eevagga?',
    a: 'Yes. We handle decor and theme, photography, entertainment, catering coordination, stage setup, and on-site management — all under one brief.',
  },
  {
    q: 'Does Eevagga offer custom birthday themes?',
    a: 'Absolutely. We offer curated themes and fully bespoke concepts. If you have a colour palette, story or reference in mind, we design the celebration around it.',
  },
  {
    q: 'What is the Eevagga Gift Studio?',
    a: 'The Eevagga Gift Studio curates personalised hampers and keepsakes designed to make celebrations more meaningful — from thoughtful gift boxes to custom birthday pieces.',
  },
  {
    q: 'What are Eevagga Celebration Products?',
    a: 'Premium DIY birthday decoration kits designed by event professionals so anyone can create beautiful setups at home with ease.',
  },
  {
    q: 'Do you only operate in Bengaluru?',
    a: 'Most of our event services are currently in Bengaluru. Our celebration products ship across India through our website and online platforms.',
  },
  {
    q: 'What is the Eevagga Experience Centre?',
    a: 'A physical space where you can explore themes, see decor concepts in person, and plan your celebration with expert guidance before you book.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'We recommend at least 22 days ahead to secure theme, venue, and service availability. For large or heavily customised events, earlier is always better.',
  },
  {
    q: 'Can Eevagga help with small home birthday setups?',
    a: 'Yes — from simple balloon decor to complete home party planning. We tailor the brief to your space and budget.',
  },
  {
    q: 'Do you offer last-minute birthday setups?',
    a: 'Depending on availability, yes. Contact our team directly and we will explore what is possible.',
  },
  {
    q: 'How can I book a birthday celebration with Eevagga?',
    a: 'Book through our website or contact the team directly. We will walk you through themes, packages, and customisation options.',
  },
];

export default function FAQSection({ customFaqs }) {
  // Normalise: accept { question, answer } (legacy) or { q, a } (new)
  const rawFaqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;
  const items = rawFaqs.map((item) => ({
    q: item.q ?? item.question,
    a: item.a ?? item.answer,
  }));

  return (
    <section className="border-t border-[var(--eev-line)] bg-[var(--eev-ivory)] px-5 md:px-10 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-4">
          Questions
        </p>
        <h2
          className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-normal text-[var(--eev-ink)] leading-tight mb-10"
          style={serif}
        >
          Frequently asked questions.
        </h2>
        <FAQAccordion items={items} />
      </div>
    </section>
  );
}
