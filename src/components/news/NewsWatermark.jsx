export default function NewsWatermark({ className = "" }) {
  return (
    <span className={`news-watermark ${className}`.trim()}>
      SOCIALBUREAU • socialbureau.in
    </span>
  );
}
