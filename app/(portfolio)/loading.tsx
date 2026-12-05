export default function Loading() {
  return (
    <div className="portfolio-loader" role="status" aria-live="polite" aria-label="Loading portfolio content">
      <div className="portfolio-loader-inner">
        <span className="portfolio-loader-mark" aria-hidden="true">RJ</span>
        <p className="portfolio-loader-name">RIJUL RAJ V.</p>
        <span className="portfolio-loader-label">PORTFOLIO</span>
        <span className="portfolio-loader-line" aria-hidden="true" />
        <span className="portfolio-loader-note">Loading portfolio</span>
        <span className="sr-only">Loading portfolio content</span>
      </div>
    </div>
  );
}
