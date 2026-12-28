import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isAdSenseExcludedPath } from "../seo/adsense";
import { ADSENSE_SCRIPT_SRC } from "../seo/site";

const SCRIPT_SELECTOR = 'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]';

export default function AdSenseLoader() {
  const location = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    if (isAdSenseExcludedPath(location.pathname)) return undefined;
    if (document.querySelector(SCRIPT_SELECTOR)) return undefined;

    const script = document.createElement("script");
    script.async = true;
    script.src = ADSENSE_SCRIPT_SRC;
    script.crossOrigin = "anonymous";
    script.dataset.socialbureauAdsense = "true";
    document.head.appendChild(script);
    return undefined;
  }, [location.pathname]);

  return null;
}
