export default function Partners() {
  return (
    <section id="partners" style={{ padding: '5rem 5rem', background: '#f0ead8', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-tag">Партнёры</span>
          <h2 className="section-title">Партнёры конференции</h2>
        </div>
        <div className="partners-row reveal" style={{ transitionDelay: '.1s' }}>
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} style={{
              width: 180, height: 90, borderRadius: 16, flexShrink: 0,
              background: 'rgba(255,255,255,.7)', border: '1.5px dashed rgba(212,168,75,.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all .3s',
            }}>
              <span style={{ fontSize: '.65rem', color: '#ccc', letterSpacing: '.18em', textTransform: 'uppercase' }}>Партнёр {i}</span>
            </div>
          ))}
        </div>
        <p className="reveal" style={{ textAlign: 'center', fontSize: '.8rem', color: '#bbb', marginTop: '2.5rem', fontWeight: 300, letterSpacing: '.08em', transitionDelay: '.2s' }}>
          Стать партнёром конференции — напишите нам
        </p>
      </div>
    </section>
  )
}
