import { useEffect, useMemo, useState } from "react";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import { SERVICE_PACKS, formatInr, getServicePack } from "../data/servicePacks";
import { generateServicesPageSchema } from "../utils/schema";
import {
  buildOrderMailto,
  buildOrderSummary,
  getPaymentLink,
  getRazorpayKeyId,
  launchRazorpayCheckout,
} from "../utils/serviceCheckout";

const EMPTY_FORM = {
  name: "",
  businessName: "",
  email: "",
  website: "",
  packId: SERVICE_PACKS[0].id,
  billingId: SERVICE_PACKS[0].billingOptions[0].id,
  notes: "",
};

function CheckIcon() {
  return (
    <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[rgba(232,0,26,0.10)] text-[#E8001A]">
      <svg viewBox="0 0 16 16" className="h-[11px] w-[11px]" fill="none" aria-hidden="true">
        <path d="M3.5 8.2l3 3 6-6.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function RazorpayPaymentButton({ buttonId }) {
  const [container, setContainer] = useState(null);

  useEffect(() => {
    if (!container) return;

    container.replaceChildren();
    const form = document.createElement("form");
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.dataset.payment_button_id = buttonId;
    script.async = true;
    form.appendChild(script);
    container.appendChild(form);

    return () => container.replaceChildren();
  }, [buttonId, container]);

  return <div ref={setContainer} className="flex min-h-[50px] items-center justify-center" />;
}

export default function Services() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedPack = useMemo(() => getServicePack(form.packId), [form.packId]);
  const selectedBilling =
    selectedPack.billingOptions.find((option) => option.id === form.billingId) ||
    selectedPack.billingOptions[0];

  useEffect(() => {
    const packId = window.location.hash.replace("#", "");
    if (!packId) return;
    const pack = SERVICE_PACKS.find((entry) => entry.id === packId);
    if (!pack) return;
    setForm((current) => ({
      ...current,
      packId: pack.id,
      billingId: pack.billingOptions[0].id,
    }));
    window.requestAnimationFrame(() => {
      document.getElementById(pack.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  

  const choosePack = (pack, billingId) => {
    const nextBilling = billingId || pack.billingOptions[0].id;
    setForm((current) => ({ ...current, packId: pack.id, billingId: nextBilling }));
    setFallback(null);
    setStatus("");
    document.getElementById("client-intake")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const buildOrder = () => ({
    packName: selectedPack.name,
    billingLabel: selectedBilling.label,
    amountInr: selectedBilling.amountInr,
    amountLabel: formatInr(selectedBilling.amountInr),
    name: form.name.trim(),
    businessName: form.businessName.trim(),
    email: form.email.trim(),
    website: form.website.trim(),
    notes: form.notes.trim(),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const order = buildOrder();
    if (!order.name || !order.businessName || !order.email || !order.website) {
      setStatus("Please complete name, business, email, and website.");
      return;
    }

    setSubmitting(true);
    setFallback(null);
    const paymentLink = getPaymentLink(selectedBilling.paymentLinkEnv);
    const keyId = getRazorpayKeyId();

    try {
      if (paymentLink) {
        setStatus("Opening Razorpay Payment Link. Keep this intake summary for your records.");
        setFallback({ order, mailto: buildOrderMailto(order), summary: buildOrderSummary(order) });
        window.open(paymentLink, "_blank", "noopener,noreferrer");
        return;
      }

      if (keyId) {
        setStatus("Opening Razorpay Checkout.");
        const payment = await launchRazorpayCheckout({ keyId, order });
        setStatus(`Payment received. Razorpay payment ID: ${payment.razorpay_payment_id || "confirmed"}.`);
        setFallback({ order, mailto: buildOrderMailto(order), summary: buildOrderSummary(order) });
        return;
      }

      const mailto = buildOrderMailto(order);
      setFallback({ order, mailto, summary: buildOrderSummary(order) });
      setStatus("Razorpay is not configured in this environment. Use the email fallback to send the order.");
      window.location.href = mailto;
    } catch (error) {
      if (error?.message === "Checkout closed") {
        setStatus("Checkout was closed before payment. You can retry or send the order by email.");
      } else {
        setStatus("Checkout could not start. Use the email fallback so the order is not lost.");
      }
      setFallback({ order, mailto: buildOrderMailto(order), summary: buildOrderSummary(order) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Seo
        title="Digital Services Storefront | Fixed-Price SEO, Content & Ad Packs | SocialBureau"
        description="Order SocialBureau productized digital services in INR: technical SEO audit, monthly SEO blog and social pack, competitor ad teardown, and weekly SEO monitoring."
        canonicalUrl="https://www.socialbureau.in/services"
        url="https://www.socialbureau.in/services"
      />
      <SchemaMarkup data={generateServicesPageSchema(SERVICE_PACKS)} />

      <section className="relative overflow-hidden bg-white px-4 pb-10 pt-28 text-center">
        <div className="pointer-events-none absolute -right-24 -top-16 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,0,26,0.12),transparent_68%)]" />
        <div className="relative mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(232,0,26,0.22)] bg-[rgba(232,0,26,0.07)] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#E8001A]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#E8001A]" />
            Productized Growth Services
          </div>
          <h1 className="mx-auto mt-5 max-w-4xl text-[40px] font-black leading-[0.98] tracking-[-0.04em] md:text-[68px] md:leading-[0.96]">
            Data-Driven Digital Services.
            <br />
            <em className="bg-gradient-to-tr from-[#E8001A] via-[#FF5C35] to-[#FF1493] bg-clip-text not-italic text-transparent">
              Fixed Pricing.
            </em>{" "}
            Fast Turnaround.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-relaxed text-[#6E6E73] md:text-lg">
            Buy a fixed-scope SEO, content, or competitor-ad package online. We build it from your
            Search Console and GA4 data, then deliver it for your review.
          </p>
          <div className="mt-7 inline-flex rounded-full border border-[#E6E6EA] bg-[#F5F5F7] p-1">
            <span className="inline-flex h-9 min-w-[92px] items-center justify-center rounded-full bg-[#0A0A0A] px-4 text-sm font-bold text-white">
              INR ₹
            </span>
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 text-[13.5px] font-semibold text-[#3A3A3C] md:flex-row md:gap-0">
            <span className="md:px-3.5">Search Console & GA4 Backed</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#E8001A] md:inline-block" />
            <span className="md:px-3.5">48–72h Turnaround</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#E8001A] md:inline-block" />
            <span className="md:px-3.5">Razorpay INR Checkout</span>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16" id="packages">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {SERVICE_PACKS.map((pack) => (
            <article
              id={pack.id}
              key={pack.id}
              className={`relative flex scroll-mt-28 flex-col rounded-[28px] border bg-white p-6 shadow-[0_10px_30px_rgba(10,10,10,0.04)] md:p-7 ${
                pack.popular
                  ? "border-[1.5px] border-[rgba(232,0,26,0.55)] shadow-[0_18px_40px_rgba(232,0,26,0.10)]"
                  : "border-[#E6E6EA]"
              }`}
            >
              {pack.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#E8001A] to-[#FF5C35] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white">
                  Most Popular
                </span>
              )}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#E8001A]">{pack.kicker}</p>
                  <h2 className="mt-2 text-[24px] font-extrabold leading-tight tracking-[-0.035em] md:text-[28px]">
                    {pack.name}
                  </h2>
                </div>
                <span className="inline-flex h-7 shrink-0 items-center rounded-full border border-[#E8E8ED] bg-[#F5F5F7] px-3 text-[12px] font-semibold text-[#1D1D1F]">
                  {pack.turnaround}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-baseline gap-2">
                <span className="text-[36px] font-black tracking-[-0.04em] md:text-[42px]">{pack.priceLabel}</span>
                <span className="text-base font-semibold text-[#6E6E73]">{pack.cadence}</span>
              </div>
              {pack.altPrice && <p className="mt-2 text-sm text-[#6E6E73]">{pack.altPrice}</p>}
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A4A4A]">{pack.description}</p>
              <div className="my-4 h-px bg-[#EEEEF1]" />
              <ul className="flex flex-col gap-2.5">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#1D1D1F]">
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-2 pt-6">
                {pack.billingOptions.map((option) => (
                  option.paymentButtonId ? (
                    <RazorpayPaymentButton key={option.id} buttonId={option.paymentButtonId} />
                  ) : (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => choosePack(pack, option.id)}
                      className={`flex h-[50px] items-center justify-center rounded-full text-[15.5px] font-bold ${
                        pack.popular && option.id === pack.billingOptions[0].id
                          ? "bg-[#E8001A] text-white"
                          : "bg-[#0A0A0A] text-white"
                      }`}
                    >
                      Order Now{pack.billingOptions.length > 1 ? ` · ${option.label}` : ""}
                    </button>
                  )
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F5F5F7] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 text-center">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#E8001A]">Simple process</p>
            <h2 className="mt-2 text-[34px] font-black tracking-[-0.04em] md:text-5xl">
              How It <em className="italic text-[#E8001A]">Works</em>
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 md:gap-4">
            {[
              ["1", "Choose & Pay", "Pick a fixed-price package and continue with Razorpay INR checkout."],
              ["2", "2-Min Intake", "Share your website, goal, and brand details in a short form."],
              ["3", "Data-Backed Build", "We build the deliverable from your Search Console, GA4, and competitor data."],
              ["4", "Review & Deliver", "You review the draft, request changes, and receive the final files."],
            ].map(([num, title, copy], index) => (
              <div key={title} className="rounded-[22px] border border-[#E6E6EA] bg-white p-5">
                <div className={`flex h-9 w-9 items-center justify-center rounded-full text-[15px] font-extrabold text-white ${index % 2 === 1 ? "bg-[#E8001A]" : "bg-[#0A0A0A]"}`}>
                  {num}
                </div>
                <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16" id="client-intake">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#E8001A]">Order intake</p>
            <h2 className="mt-2 text-[34px] font-black tracking-[-0.04em] md:text-[46px]">
              Client <em className="italic text-[#E8001A]">Intake</em>
            </h2>
            <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-[#6E6E73]">
              Share project details so fulfillment can start. This form collects no passwords and no
              card fields. Payment happens in Razorpay when checkout is configured.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-[14.5px] font-semibold text-[#1D1D1F]">
              <div className="flex items-center gap-2.5"><CheckIcon />Takes about 2 minutes</div>
              <div className="flex items-center gap-2.5"><CheckIcon />Sent to the SocialBureau team</div>
              <div className="flex items-center gap-2.5"><CheckIcon />Work starts after the brief is received</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[28px] border border-[#E4E4E8] bg-white p-5 shadow-[0_18px_50px_rgba(10,10,10,0.06)] md:p-7">
            <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-extrabold tracking-[-0.02em]">Service order form</h3>
              <span className="w-fit rounded-full bg-[rgba(48,209,88,0.12)] px-2.5 py-1 text-[12px] font-bold text-[#1B7A3A]">
                INR checkout
              </span>
            </div>
            <div className="grid gap-3.5 md:grid-cols-2">
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Selected service pack</span>
                <select
                  value={form.packId}
                  onChange={(event) => {
                    const pack = getServicePack(event.target.value);
                    setForm((current) => ({
                      ...current,
                      packId: pack.id,
                      billingId: pack.billingOptions[0].id,
                    }));
                  }}
                  className="h-[46px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 text-[14.5px]"
                >
                  {SERVICE_PACKS.map((pack) => (
                    <option key={pack.id} value={pack.id}>{pack.name}</option>
                  ))}
                </select>
              </label>
              {selectedPack.billingOptions.length > 1 && (
                <label className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Billing option</span>
                  <select
                    value={selectedBilling.id}
                    onChange={(event) => updateField("billingId", event.target.value)}
                    className="h-[46px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 text-[14.5px]"
                  >
                    {selectedPack.billingOptions.map((option) => (
                      <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                  </select>
                </label>
              )}
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Name</span>
                <input value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Your full name" className="h-[46px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 text-[14.5px]" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Business / brand name</span>
                <input value={form.businessName} onChange={(e) => updateField("businessName", e.target.value)} placeholder="Brand or company" className="h-[46px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 text-[14.5px]" />
              </label>
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Email</span>
                <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="name@company.com" className="h-[46px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 text-[14.5px]" />
              </label>
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Website URL</span>
                <input value={form.website} onChange={(e) => updateField("website", e.target.value)} placeholder="https://yourwebsite.com" className="h-[46px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 text-[14.5px]" />
              </label>
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="text-[12.5px] font-semibold text-[#3A3A3C]">Goals / notes</span>
                <textarea value={form.notes} onChange={(e) => updateField("notes", e.target.value)} placeholder="What should this engagement improve?" className="min-h-[92px] rounded-[14px] border border-[#D2D2D7] bg-[#FAFAFB] px-3.5 py-3 text-[14.5px]" />
              </label>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-4 flex h-[50px] w-full items-center justify-center rounded-full bg-[#0A0A0A] text-[15.5px] font-bold text-white disabled:opacity-60"
            >
              {submitting ? "Preparing checkout..." : `Continue · ${formatInr(selectedBilling.amountInr)}`}
            </button>
            <p className="mt-2.5 text-center text-[12.5px] text-[#6E6E73]">
              No passwords or payment details are collected here.
            </p>
            {status && <p className="mt-3 text-sm text-[#1D1D1F]">{status}</p>}
            {fallback && (
              <div className="mt-4 rounded-2xl border border-[#E6E6EA] bg-[#F5F5F7] p-4">
                <p className="mb-2 text-sm font-semibold">Copyable intake details</p>
                <pre className="whitespace-pre-wrap text-xs leading-relaxed text-[#3A3A3C]">{fallback.summary}</pre>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(fallback.summary)}
                    className="rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold"
                  >
                    Copy details
                  </button>
                  <a href={fallback.mailto} className="rounded-full bg-[#E8001A] px-4 py-2 text-center text-sm font-semibold text-white">
                    Email [NEW ORDER]
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
