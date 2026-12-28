import { normalizePath } from "./site.js";

const ADSENSE_EXCLUDED_EXACT = new Set([
  "/login",
  "/logout",
  "/forgot-password",
  "/profile",
  "/client-login",
  "/partners/login",
  "/partners/register",
  "/partners/create-portfolio",
  "/partners/create-influencer",
  "/dashboard",
  "/user-management",
  "/analytics",
]);

const ADSENSE_EXCLUDED_PREFIXES = [
  "/reset-password",
  "/admin",
  "/dashboard",
  "/client-dashboard",
  "/client-portal",
  "/client/",
  "/team/dashboard",
  "/team/admin",
  "/partners/dashboard",
  "/partners/manage",
  "/audit-reports",
  "/resume-marketplace",
  "/blog/dashboard",
  "/blog/submit",
];

export function isAdSenseExcludedPath(pathname = "/") {
  const path = normalizePath(pathname).toLowerCase();
  if (ADSENSE_EXCLUDED_EXACT.has(path)) return true;
  return ADSENSE_EXCLUDED_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(prefix),
  );
}
