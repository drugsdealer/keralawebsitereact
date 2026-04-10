const PEOPLE = [
  {
    initials: 'ЧО',
    name: 'Чанди Омен',
    role: 'Руководитель программы',
    desc: 'Координатор международного направления, представитель штата Керала в партнёрстве стран БРИКС по развитию традиционной медицины.',
    color: '#2a6049',
  },
  {
    initials: 'ДК',
    name: 'Дмитрий Кузнецов',
    role: 'Руководитель делегации',
    desc: 'Организатор форумов БРИКС, эксперт в сфере международного сотрудничества и стратегического развития межгосударственных проектов.',
    color: '#1a5a7a',
  },
  {
    initials: 'ММ',
    name: 'Мария Марьясова',
    role: 'Программный директор',
    desc: 'Специалист в области превентивной медицины и wellness-индустрии, координатор партнёрских программ между Россией и странами БРИКС.',
    color: '#7a3a6a',
  },
  {
    initials: 'ВЗ',
    name: 'Владимир Зуев',
    role: 'Стратегический советник',
    desc: 'Советник по стратегическому развитию, эксперт в области медицинского туризма и инвестиций в оздоровительную инфраструктуру.',
    color: '#3a4a7a',
  },
]

export default function Organizers() {
  return (
    <section id="organizers" style={{ padding: '7rem 5rem', background: 'var(--dark)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(74,124,63,.1) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">Команда</span>
          <h2 className="section-title" style={{ color: '#fff' }}>Организаторы конференции</h2>
        </div>

        {/* Desktop grid / Mobile horizontal scroll */}
        <div className="organizers-grid">
          {PEOPLE.map((p, i) => (
            <div
              className="org-card reveal"
              key={p.name}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Аватар с инициалами */}
              <div className="org-avatar" style={{ '--org-color': p.color }}>
                <span>{p.initials}</span>
              </div>

              {/* Декоративная линия */}
              <div style={{ width: 40, height: 2, background: `linear-gradient(90deg, ${p.color}, var(--gold2))`, borderRadius: 2, margin: '1.4rem auto .8rem' }} />

              <div className="org-name">{p.name}</div>
              <div className="org-role">{p.role}</div>
              <div className="org-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
