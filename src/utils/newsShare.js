export const NEWS_CANONICAL_ORIGIN = "https://www.socialbureau.in";

export function newsCanonicalUrl(slug) {
  return `${NEWS_CANONICAL_ORIGIN}/news/${slug}`;
}

export function whatsappShareUrl({ title, url }) {
  const text = `${title} via SocialBureau ${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function twitterShareUrl({ title, url }) {
  const text = `${title} via SocialBureau #SocialBureau`;
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
}

export function facebookShareUrl(url) {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

export function linkedinShareUrl(url) {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
}

export function instagramShareCaption({ title, description, url }) {
  return [
    title,
    "",
    description,
    "",
    `Read the full SocialBureau briefing: ${url}`,
    "",
    "via SocialBureau · socialbureau.in",
    "#SocialBureau #MarketingNews #DigitalMarketing",
  ].join("\n");
}

export async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.left = "-9999px";
  document.body.appendChild(field);
  field.select();
  document.execCommand("copy");
  document.body.removeChild(field);
}
