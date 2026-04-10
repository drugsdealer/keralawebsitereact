const BLOCKS = [
  {
    icon: 'fa-microphone',
    title: 'Пленарное заседание',
    desc: 'Ключевые доклады ведущих экспертов в сфере превентивной и интегративной медицины стран БРИКС. Обозначение приоритетов международного сотрудничества.',
    tags: ['Эксперты БРИКС', 'Стратегия', 'Ключевые доклады'],
  },
  {
    icon: 'fa-comments',
    title: 'Панельные дискуссии',
    desc: 'Тематические сессии по интеграции традиционных медицинских систем, стандартизации, wellness-туризму и привлечению инвестиций в оздоровительную инфраструктуру.',
    tags: ['Аюрведа', 'ТКМ', 'Адыгские практики', 'Сиддха'],
  },
  {
    icon: 'fa-handshake',
    title: 'B2B-сессии',
    desc: 'Прямые деловые встречи между представителями клиник, санаториев, инвесторов, производителей натуральной продукции и туроператоров.',
    tags: ['Бизнес', 'Партнёрства', 'Инвестиции'],
  },
  {
    icon: 'fa-earth-americas',
    title: 'Круглый стол',
    desc: 'Создание Сети центров традиционной медицины БРИКС. Обсуждение концепции «Оздоровительный хаб БРИКС» в Республике Адыгея и межрегионального сотрудничества.',
    tags: ['Сеть БРИКС', 'Адыгея', 'Фуцзянь'],
  },
  {
    icon: 'fa-hospital',
    title: 'Выездные сессии',
    desc: 'Посещение ведущих аюрведических центров и медицинских учреждений Кералы. Практическое знакомство с лучшими практиками традиционной медицины.',
    tags: ['Аюрведа', 'Керала', 'Лучшие практики'],
  },
  {
    icon: 'fa-file-lines',
    title: 'Итоговая резолюция',
    desc: 'Итоги мероприятия планируется включить в официальный трек председательства Индии в БРИКС в 2026 году и представить на профильных министерских встречах.',
    tags: ['БРИКС 2026', 'Министерства', 'Официальный трек'],
  },
]

export default function Program() {
  return (
    <section id="program">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 40% at 50% 0%,rgba(74,124,63,.12) 0%,transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span className="section-tag">Что вас ждёт</span>
          <h2 className="section-title" style={{ color: '#fff' }}>Программа конференции</h2>
        </div>
        <p className="reveal" style={{ textAlign: 'center', fontSize: '.87rem', color: 'rgba(255,255,255,.45)', fontWeight: 300, maxWidth: 700, margin: '0 auto 3.5rem', lineHeight: 1.85, transitionDelay: '.1s' }}>
          Пленарные сессии · Панельные дискуссии · B2B-встречи · Выездные визиты в аюрведические центры Кералы
        </p>
        <div className="program-grid">
          {BLOCKS.map((d, i) => (
            <div className="program-card reveal" key={d.title} style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <div className="program-icon-wrap">
                <i className={`fas ${d.icon}`} />
              </div>
              <div className="program-title">{d.title}</div>
              <div className="program-desc">{d.desc}</div>
              <div className="program-tags">
                {d.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
