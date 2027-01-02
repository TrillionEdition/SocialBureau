import { Link } from "react-router-dom";

export default function NewYear2027Banner() {
  return (
    <section
      aria-label="New Year 2027 Marketing Playbook"
      className="w-full bg-[#F7F7F8] px-4 py-3 sm:py-4"
    >
      <Link
        to="/news/2027-playbook"
        className="group relative mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#6D5CFF]/30 bg-gradient-to-r from-[#080B12] via-[#111432] to-[#10243B] px-4 py-3 text-white no-underline shadow-[0_8px_24px_rgba(8,11,18,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5CFF] sm:px-6 sm:py-4"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-20%] bottom-[-78%] h-[140%] rounded-[100%] border-t border-[#6D5CFF]/70 shadow-[0_-18px_50px_rgba(109,92,255,0.28)]"
        />
        <div className="relative min-w-0">
          <p className="truncate font-mono text-[10px] tracking-[0.08em] text-[#7DFFA6] sm:text-[11px]">
            sb pulse --year 2027
          </p>
          <p className="mt-1 text-sm font-semibold tracking-tight sm:text-lg">
            Go further into 2027
          </p>
          <p className="hidden text-sm text-[#D6DCE8]/80 sm:block">
            Meta AI creative, answer-engine SEO, API automation, and WhatsApp commerce.
          </p>
        </div>
        <span className="relative shrink-0 rounded-md bg-[#7DFFA6] px-3 py-2 text-xs font-bold text-[#080B12] transition-colors group-hover:bg-white sm:px-4 sm:text-sm">
          Explore 2027 Playbook ›
        </span>
      </Link>
    </section>
  );
}
