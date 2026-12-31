import NewsWatermark from "./NewsWatermark";

export default function NewsCover({ src, alt, className = "" }) {
  if (!src) return null;

  return (
    <figure className={`news-cover ${className}`.trim()}>
      <img src={src} alt={alt} width="1200" height="630" />
      <NewsWatermark />
    </figure>
  );
}
