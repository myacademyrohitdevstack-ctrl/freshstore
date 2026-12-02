export const metadata = {
  title: "Privacy Policy — FreshCart",
};

const SECTIONS = [
  {
    id: "collect",
    title: "1. Information we collect",
    body: "We collect only what is needed to deliver your fresh groceries accurately: your name, phone number, delivery addresses, and order history.",
  },
  {
    id: "use",
    title: "2. How we use your data",
    body: "Your details power 30-minute rider dispatch, SMS/WhatsApp order updates, and one-tap reorders. We never sell or rent your personal data to third parties.",
  },
  {
    id: "storage",
    title: "3. Security & local preferences",
    body: "Saved baskets and preferences are kept safely encrypted. You can update or delete saved addresses anytime from your Account page.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 pb-24 grid grid-cols-1 md:grid-cols-12 gap-8">
      <aside className="hidden md:block md:col-span-4 sticky top-28 self-start bg-white rounded-[22px] border border-[#E5EDE8] p-5 space-y-2.5">
        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#5B6B63]">
          Contents
        </p>
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="block text-sm font-medium text-[#1F2D26] hover:text-[#22A559]"
          >
            {s.title}
          </a>
        ))}
      </aside>
      <article className="md:col-span-8 max-w-3xl bg-white rounded-[28px] border border-[#E5EDE8] p-6 sm:p-8 shadow-card space-y-6">
        <h1 className="font-heading text-3xl font-bold text-[#1F2D26]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#5B6B63]">Last updated: December 2026</p>
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              {s.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5B6B63] leading-relaxed">
              {s.body}
            </p>
          </section>
        ))}
      </article>
    </div>
  );
}
