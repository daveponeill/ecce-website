import Button from '@/components/primitives/Button'
import HeroScenes from '@/components/sections/HeroScenes'

export default function Hero() {
  return (
    <section className="hero-wrap">
      <div className="hero-head">
        <div className="hero">
          <div className="hero-text">
            <p className="hero-eyebrow">Engineering Education Research · Northwestern BME</p>
            <h1>
              How engineers<br />
              become <em>engineers</em>
            </h1>
          </div>
          <div className="hero-side">
            <p className="hero-desc">
              The ECCE group studies how engineers develop professional identity,
              how doctoral students navigate high-stakes milestones, and how
              mentorship and assessment cultures shape both.
            </p>
            <div className="hero-ctas">
              <Button variant="primary" href="/research">Our Research</Button>
              <Button variant="ghost" href="/people">Meet the Team</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Four scenes in the order of the logo's E · C · C · E; each opens a research-theme panel */}
      <HeroScenes />
    </section>
  )
}
