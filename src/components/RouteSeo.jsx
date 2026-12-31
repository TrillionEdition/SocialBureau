import { useLocation } from "react-router-dom";
import Seo from "./Seo";
import { getStaticRouteMeta } from "../seo/routeMeta";

export default function RouteSeo() {
  const location = useLocation();
  const meta = getStaticRouteMeta(location.pathname);

  return (
    <Seo
      title={meta.title}
      description={meta.description}
      canonicalUrl={meta.canonical}
      url={meta.canonical}
      noindex={meta.noindex}
      image={meta.image}
      imageAlt={meta.imageAlt}
      ogType={meta.ogType}
      robots={meta.robots}
      siteName={meta.siteName || "SocialBureau"}
    />
  );
}
