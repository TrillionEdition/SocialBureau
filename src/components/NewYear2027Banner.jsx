import { Link } from "react-router-dom";

export default function NewYear2027Banner() {
  return (
    <section
      aria-label="New Year 2027 Marketing Playbook"
      className="w-full bg-[#07070a] px-4 py-3 sm:py-4"
    >
      <Link
        to="/news/2027-playbook"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-[#d4af37]/30 bg-[linear-gradient(120deg,rgba(232,0,26,0.18),rgba(7,7,10,0.92)_46%,rgba(212,175,55,0.12))] px-4 py-3 text-white no-underline shadow-[0_10px_30px_rgba(0,0,0,0.18)] sm:px-6 sm:py-4"
      >
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f0d78c] sm:text-[11px]">
            New Year 2027
          </p>
          <p className="text-sm font-black tracking-tight sm:text-lg">
            Open the 2027 Marketing Playbook
          </p>
          <p className="hidden text-sm text-white/65 sm:block">
            Meta AI creative, answer-engine SEO, API automation, and WhatsApp commerce.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#e8001a] px-3 py-2 text-xs font-bold sm:px-4 sm:text-sm">
          Enter 2027
        </span>
      </Link>
    </section>
  );
}
