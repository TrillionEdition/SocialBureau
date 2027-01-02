export const SERVICE_PACKS = [
  {
    id: "seo-audit",
    name: "Technical SEO & Traffic Audit Pack",
    kicker: "One-Time",
    turnaround: "48h turnaround",
    priceInr: 7999,
    priceLabel: "₹7,999",
    cadence: "one-time",
    altPrice: null,
    description:
      "A prioritised audit of your site, Search Console, and GA4, with a 30-day keyword plan.",
    features: [
      "Up to 50-page technical SEO audit",
      "Search Console & GA4 performance analysis",
      "Prioritised fix checklist",
      "30-day keyword plan",
    ],
    popular: false,
    paymentLinkEnv: "VITE_RAZORPAY_LINK_SEO_AUDIT",
    billingOptions: [
      {
        id: "one-time",
        label: "One-time · ₹7,999",
        amountInr: 7999,
        paymentLinkEnv: "VITE_RAZORPAY_LINK_SEO_AUDIT",
        paymentButtonId: "pl_UJOKQWaIpRwSys",
      },
    ],
  },
  {
    id: "seo-blog-social",
    name: "Monthly SEO Blog + Social Pack",
    kicker: "Monthly",
    turnaround: "Delivered as drafts",
    priceInr: 19999,
    priceLabel: "₹19,999",
    cadence: "/month",
    altPrice: null,
    description:
      "SEO articles paired with social copy, featured images, and Instagram carousels.",
    features: [
      "4 SEO articles each month",
      "4 featured images",
      "16 social posts for LinkedIn, Instagram, Facebook & X",
      "4 Instagram carousels",
    ],
    popular: true,
    paymentLinkEnv: "VITE_RAZORPAY_LINK_SEO_BLOG_SOCIAL",
    billingOptions: [
      {
        id: "monthly",
        label: "Monthly · ₹19,999",
        amountInr: 19999,
        paymentLinkEnv: "VITE_RAZORPAY_LINK_SEO_BLOG_SOCIAL",
      },
    ],
  },
  {
    id: "ad-teardown",
    name: "Competitor Ad Teardown & Creative Pack",
    kicker: "One-Time",
    turnaround: "72h turnaround",
    priceInr: 9999,
    priceLabel: "₹9,999",
    cadence: "one-time",
    altPrice: "or ₹8,999/month",
    description:
      "A Meta Ad Library teardown of three competitors, plus fresh angles, copy, and creative concepts.",
    features: [
      "3 competitors’ Meta ads analysed",
      "5 ad angles with copy",
      "3 creative concepts",
      "2 video scripts",
    ],
    popular: false,
    paymentLinkEnv: "VITE_RAZORPAY_LINK_AD_TEARDOWN",
    billingOptions: [
      {
        id: "one-time",
        label: "One-time · ₹9,999",
        amountInr: 9999,
        paymentLinkEnv: "VITE_RAZORPAY_LINK_AD_TEARDOWN",
        paymentButtonId: "pl_UJOP3IS0Esnex1",
      },
      {
        id: "monthly",
        label: "Monthly · ₹8,999",
        amountInr: 8999,
        paymentLinkEnv: "VITE_RAZORPAY_LINK_AD_TEARDOWN_MONTHLY",
      },
    ],
  },
  {
    id: "seo-monitoring",
    name: "Weekly Client SEO Monitoring Retainer",
    kicker: "Monthly",
    turnaround: "Every Monday",
    priceInr: 5999,
    priceLabel: "₹5,999",
    cadence: "/month",
    altPrice: null,
    description:
      "A weekly SEO and traffic brief with ranking-drop alerts and the next actions to take.",
    features: [
      "Weekly SEO & traffic brief",
      "Up to 25 keywords tracked",
      "Ranking and traffic drop alerts",
      "Clear action steps each week",
    ],
    popular: false,
    paymentLinkEnv: "VITE_RAZORPAY_LINK_SEO_MONITORING",
    billingOptions: [
      {
        id: "monthly",
        label: "Monthly · ₹5,999",
        amountInr: 5999,
        paymentLinkEnv: "VITE_RAZORPAY_LINK_SEO_MONITORING",
      },
    ],
  },
];

export function getServicePack(id) {
  return SERVICE_PACKS.find((pack) => pack.id === id) || SERVICE_PACKS[0];
}

export function formatInr(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
