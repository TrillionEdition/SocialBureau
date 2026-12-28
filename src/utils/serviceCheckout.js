import loadRazorpay from "./loadRazorpay";

const PAYMENT_LINKS = {
  VITE_RAZORPAY_LINK_SEO_AUDIT: import.meta.env.VITE_RAZORPAY_LINK_SEO_AUDIT,
  VITE_RAZORPAY_LINK_SEO_BLOG_SOCIAL: import.meta.env.VITE_RAZORPAY_LINK_SEO_BLOG_SOCIAL,
  VITE_RAZORPAY_LINK_AD_TEARDOWN: import.meta.env.VITE_RAZORPAY_LINK_AD_TEARDOWN,
  VITE_RAZORPAY_LINK_AD_TEARDOWN_MONTHLY: import.meta.env.VITE_RAZORPAY_LINK_AD_TEARDOWN_MONTHLY,
  VITE_RAZORPAY_LINK_SEO_MONITORING: import.meta.env.VITE_RAZORPAY_LINK_SEO_MONITORING,
};

export function getRazorpayKeyId() {
  return (import.meta.env.VITE_RAZORPAY_KEY_ID || "").trim();
}

export function getPaymentLink(envName) {
  return (PAYMENT_LINKS[envName] || "").trim();
}

export function buildOrderSummary(order) {
  return [
    `Pack: ${order.packName}`,
    `Billing: ${order.billingLabel}`,
    `Amount: ${order.amountLabel}`,
    `Name: ${order.name}`,
    `Business / brand: ${order.businessName}`,
    `Email: ${order.email}`,
    `Website: ${order.website}`,
    `Goals / notes: ${order.notes || "—"}`,
  ].join("\n");
}

export function buildOrderMailto(order) {
  const subject = `[NEW ORDER] ${order.packName}`;
  const body = [
    "New SocialBureau service order / inquiry",
    "",
    buildOrderSummary(order),
    "",
    "Please confirm scope, access needs, and next steps.",
  ].join("\n");
  return `mailto:info@socialbureau.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function launchRazorpayCheckout({ keyId, order }) {
  const loaded = window.Razorpay ? true : await loadRazorpay();
  if (!loaded || !window.Razorpay) {
    throw new Error("Razorpay Checkout could not be loaded.");
  }

  return new Promise((resolve, reject) => {
    const checkout = new window.Razorpay({
      key: keyId,
      amount: Math.round(order.amountInr * 100),
      currency: "INR",
      name: "SocialBureau",
      description: `${order.packName} · ${order.billingLabel}`,
      prefill: {
        name: order.name,
        email: order.email,
      },
      notes: {
        pack: order.packName,
        billing: order.billingLabel,
        business: order.businessName,
        website: order.website,
      },
      theme: { color: "#E8001A" },
      handler(response) {
        resolve(response);
      },
      modal: {
        ondismiss() {
          reject(new Error("Checkout closed"));
        },
      },
    });
    checkout.open();
  });
}
