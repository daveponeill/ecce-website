import Button from '@/components/primitives/Button'
import HeroTiles from '@/components/sections/HeroTiles'

export default function Hero() {
  return (
    <section className="hero-wrap">
      <div className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow">Engineering Education Research · Northwestern BME</p>
          <h1>
            How engineers<br />
            become <em>engineers</em>
          </h1>
          <p className="hero-desc">
            The ECCE group studies how engineers develop professional identity,
            how doctoral students navigate high-stakes milestones, and how
            mentorship and assessment cultures shape both. Our work is funded
            by the National Science Foundation.
          </p>
          <div className="hero-ctas">
            <Button variant="primary" href="/research">Our Research</Button>
            <Button variant="ghost" href="/people">Meet the Team</Button>
          </div>
        </div>

        {/* The logo, E · C · C · E — each tile opens a research-theme panel */}
        <HeroTiles />
      </div>
    </section>
  )
}
