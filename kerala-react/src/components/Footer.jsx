export default function Footer({ scrollTo }) {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">BRICS HEALTH</div>
            <p className="footer-desc">
              Международная конференция «Настоящее и будущее превентивной медицины». Ноябрь 2026 года, Кумараком, Коттаям, штат Керала (Индия).
            </p>
            <div className="social-btns">
              <a href="#" className="social-btn" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
              <a href="#" className="social-btn" aria-label="Telegram"><i className="fab fa-telegram" /></a>
              <a href="#" className="social-btn" aria-label="Email"><i className="fas fa-envelope" /></a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Разделы</div>
            <ul className="footer-links">
              {[
                ['about', 'О конференции'],
                ['kerala', 'Место проведения'],
                ['program', 'Программа'],
                ['reviews', 'Цели'],
                ['audience', 'Участники'],
                ['organizers', 'Организаторы'],
                ['partners', 'Партнёры'],
                ['contact', 'Заявка'],
              ].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="footer-link" onClick={e => { e.preventDefault(); scrollTo(id) }}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Контакты</div>
            <div className="footer-contact-item"><i className="fab fa-telegram" />Написать в Telegram</div>
            <div className="footer-contact-item"><i className="fab fa-whatsapp" />Написать в WhatsApp</div>
            <div className="footer-contact-item"><i className="fas fa-envelope" />info@bricshealth.org</div>
            <div className="footer-contact-item"><i className="fas fa-map-marker-alt" />Кумараком, Керала, Индия</div>
            <button onClick={() => scrollTo('contact')} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '.6rem', fontSize: '.68rem', marginTop: '1.8rem', border: 'none', cursor: 'pointer', textDecoration: 'none' }}>
              <i className="fas fa-envelope" /> Подать заявку
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 BRICS Health Conference. Все права защищены.</p>
          <div className="footer-legal">
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
