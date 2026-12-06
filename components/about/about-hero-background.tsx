type AboutHeroBackgroundProps = Readonly<{ animated: boolean }>;

const trails = [
  "M-110 260 C 35 142 132 60 355 -80",
  "M-135 310 C 62 170 170 86 420 -52",
  "M-145 356 C 92 214 205 128 465 -18",
  "M1110 990 C 1230 805 1408 764 1690 535",
  "M1160 1030 C 1305 845 1475 800 1730 580",
  "M1200 1075 C 1370 894 1535 838 1780 628",
];

export function AboutHeroBackground({ animated }: AboutHeroBackgroundProps) {
  return (
    <div className="about-hero__background" aria-hidden="true" data-animate={animated ? "true" : undefined}>
      <div className="about-hero__ambient" />
      <div className="about-hero__portrait-glow" />
      <svg className="about-hero__trails" viewBox="0 0 1600 900" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="about-hero-trail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#C84900" stopOpacity="0" />
            <stop offset=".48" stopColor="#F97316" stopOpacity=".62" />
            <stop offset=".57" stopColor="#FFAA62" stopOpacity="1" />
            <stop offset=".68" stopColor="#F97316" stopOpacity=".7" />
            <stop offset="1" stopColor="#C84900" stopOpacity="0" />
          </linearGradient>
        </defs>
        {trails.map((path, index) => <g className={`about-hero__trail about-hero__trail--${index + 1}`} key={path}>
          <path className="about-hero__trail-glow" d={path} />
          <path className="about-hero__trail-line" d={path} />
        </g>)}
      </svg>
    </div>
  );
}
