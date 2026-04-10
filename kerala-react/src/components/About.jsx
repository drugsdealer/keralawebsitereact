const FEATURES = [
  { icon: 'fa-globe', title: 'Международный формат', desc: 'Очное участие + онлайн-трансляции ключевых сессий для всех стран БРИКС' },
  { icon: 'fa-handshake', title: 'B2B-сессии', desc: 'Прямые встречи с партнёрами — клиниками, инвесторами, производителями' },
  { icon: 'fa-leaf', title: 'Аюрведические центры', desc: 'Выездные визиты в ведущие оздоровительные учреждения Кералы' },
  { icon: 'fa-network-wired', title: 'Сеть центров БРИКС', desc: 'Практический запуск Сети центров традиционной и превентивной медицины' },
]

export default function About() {
  return (
    <section id="about">
      <div style={{
        position: 'absolute', top: -200, right: -200, width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle,rgba(74,124,63,.06) 0%,transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
        <div className="reveal-left" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="section-tag">О конференции</span>
          <h2 className="section-title">
            Первый практический шаг<br />к медицине{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--sage)' }}>будущего БРИКС</em>
          </h2>
          <div className="divider" style={{ margin: '2rem auto' }} />
          <p style={{ fontSize: '.9rem', lineHeight: 2, color: '#777', fontWeight: 300, marginBottom: '1.2rem', textAlign: 'left' }}>
            В ноябре 2026 года в Коттаяме (штат Керала, Индия) состоится международная конференция{' '}
            <strong>«Настоящее и будущее превентивной медицины»</strong>. Мероприятие пройдёт в очном формате
            на площадке парламента штата с онлайн-трансляцией ключевых сессий и выездными визитами в ведущие
            аюрведические центры Кералы.
          </p>
          <p style={{ fontSize: '.9rem', lineHeight: 2, color: '#777', fontWeight: 300, textAlign: 'left' }}>
            Конференция станет первым практическим шагом по запуску{' '}
            <strong>Сети центров традиционной и превентивной медицины БРИКС</strong> и развитию концепции
            «оздоровительных хабов» — центров интегративной медицины, объединяющих традиционные практики
            и современные технологии.
          </p>
        </div>

        <div className="about-features reveal" style={{ transitionDelay: '.15s' }}>
          {FEATURES.map((f, i) => (
            <div className="about-feature" key={f.title} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="feature-icon"><i className={`fas ${f.icon}`} /></div>
              <div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
