export default function Hero({ scrollTo }) {
  return (
    <section id="hero">
      {/* Один статичный баннер — парламент Индии */}
      <div
        className="hero-slide active"
        style={{ backgroundImage: 'url(/img2/istockphoto-184085544-612x612.jpg)', position: 'absolute', inset: 0 }}
      />
      <div className="hero-overlay" />

      <div className="floating-badge">
        <div className="badge-num">2026</div>
        <div className="badge-text">ноябрь<br />Керала</div>
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="eline" />
          Международная конференция стран БРИКС
          <span className="eline" />
        </p>
        <h1 className="hero-title">
          Настоящее<br />и будущее<br /><em>превентивной<br />медицины</em>
        </h1>
        <p className="hero-sub">
          Ноябрь 2026 · Кумараком, Керала (Индия)
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo('contact')}>
            Принять участие
          </button>
          <button className="btn-ghost" onClick={() => scrollTo('program')}>
            Программа
          </button>
        </div>
      </div>

      <div className="hero-stats">
        {[
          { num: 'БРИКС', label: 'страны-участницы' },
          { num: '2026', label: 'ноябрь, Керала' },
          { num: '360°', label: 'очно + онлайн' },
          { num: 'B2B', label: 'сессии и партнёрства' },
        ].map(s => (
          <div className="stat" key={s.label}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
