import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const offerings = [
  {
    title: "Blog placements",
    body: "Sponsor or partner on SocialBureau articles covering marketing, growth, HR, and digital operations. Placements are reviewed for editorial fit and labeled clearly for readers.",
  },
  {
    title: "PDF and image tool sponsorships",
    body: "Reach people using SocialBureau's free PDF and image tools. Sponsorships sit beside the tool experience and stay away from upload, convert, and download controls.",
  },
  {
    title: "Brand partnerships",
    body: "Collaborate on campaigns, educational content, events, or product storytelling with the SocialBureau team. We shape each partnership around the brand, audience, and publishing standards.",
  },
];

export default function Advertise() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Seo
        title="Advertise with SocialBureau | Direct Sponsorships & Brand Partnerships"
        description="Partner with SocialBureau for direct-sold advertising, blog placements, PDF tool sponsorships, and brand collaborations on socialbureau.in."
        canonicalUrl="https://www.socialbureau.in/advertise"
        url="https://www.socialbureau.in/advertise"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8001A] mb-4">
          Direct-sold advertising
        </p>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
          Advertise with SocialBureau
        </h1>
        <p className="text-lg text-white/70 max-w-3xl leading-relaxed mb-12">
          SocialBureau publishes marketing education, career resources, and free document tools on
          socialbureau.in. Brands can work with us directly on sponsorships and partnerships that
          match the site's audience and editorial standards.
        </p>

        <section className="grid md:grid-cols-3 gap-6 mb-16">
          {offerings.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <h2 className="text-xl font-bold mb-3">{item.title}</h2>
              <p className="text-sm text-white/65 leading-relaxed">{item.body}</p>
            </article>
          ))}
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#E8001A]/20 to-white/5 p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-4">Start a conversation</h2>
          <p className="text-white/70 max-w-2xl leading-relaxed mb-8">
            Tell us about your brand, the placement you have in mind, and the timing. We will
            reply with availability, format options, and next steps. We do not publish traffic
            guarantees or package rates on this page.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:info@socialbureau.in?subject=Advertising%20inquiry%20for%20socialbureau.in"
              className="inline-flex items-center justify-center rounded-full bg-[#E8001A] px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              Email info@socialbureau.in
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              Use the contact form
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
