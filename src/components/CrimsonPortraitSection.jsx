export default function CrimsonPortraitSection() {
  return (
    <section className="crimson-portrait-section" id="portrait" aria-label="Portrait of Syed Amaar Ahmed Rizvi Warsi">
      <div className="portrait-atmosphere" aria-hidden="true" />
      <div className="portrait-background-orbit" aria-hidden="true" />
      <span className="portrait-section-index">THE AMAAR ARCHIVE <i /> PORTRAIT / 01</span>
      <div className="portrait-poster-frame">
        <img
          src="/assets/syed-amaar-profile-poster.png"
          alt="Syed Amaar Ahmed Rizvi Warsi, with the Arabic phrase Labbaik Allahumma Labbaik and a short profile introduction on a crimson background"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </div>
      <span className="portrait-section-foot">A LIFE OF REMEMBRANCE · STUDY · SERVICE</span>
    </section>
  );
}
