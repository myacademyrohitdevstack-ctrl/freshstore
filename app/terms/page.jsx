export const metadata = {
  title: "Terms of Service — FreshCart",
};

const TERMS = [
  {
    id: "orders",
    title: "1. Orders & freshness guarantee",
    body: "All fresh produce, dairy, and bakery items are hand-checked before dispatch. If an item arrives damaged or below expectations, let us know within 24 hours for an instant replacement or refund.",
  },
  {
    id: "pricing",
    title: "2. Pricing & delivery fees",
    body: "Prices include applicable taxes. Orders above ₹399 qualify for free delivery within our service pincodes.",
  },
  {
    id: "cancellations",
    title: "3. Cancellations",
    body: "You may cancel an order directly from the tracking page before it enters the Packed stage.",
  },
];

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 pb-24 grid grid-cols-1 md:grid-cols-12 gap-8">
      <aside className="hidden md:block md:col-span-4 sticky top-28 self-start bg-white rounded-[22px] border border-[#E5EDE8] p-5 space-y-2.5">
        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#5B6B63]">
          Contents
        </p>
        {TERMS.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="block text-sm font-medium text-[#1F2D26] hover:text-[#22A559]"
          >
            {t.title}
          </a>
        ))}
      </aside>
      <article className="md:col-span-8 max-w-3xl bg-white rounded-[28px] border border-[#E5EDE8] p-6 sm:p-8 shadow-card space-y-6">
        <h1 className="font-heading text-3xl font-bold text-[#1F2D26]">
          Terms of Service
        </h1>
        <p className="text-sm text-[#5B6B63]">Effective: December 2026</p>
        {TERMS.map((t) => (
          <section key={t.id} id={t.id} className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5B6B63] leading-relaxed">
              {t.body}
            </p>
          </section>
        ))}
      </article>
    </div>
  );
}
