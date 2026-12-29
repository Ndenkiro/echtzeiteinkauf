export function Footer() {
  const columns = [
    {
      title: 'Einkaufen',
      links: [
        { label: 'Märkte', href: '/#stores' },
        { label: 'Produkte', href: '/#stores' },
        { label: "So funktioniert's", href: '/#how' },
      ],
    },
    {
      title: 'Shopper',
      links: [
        { label: 'Shopper werden', href: '/#shopper' },
        { label: 'App herunterladen', href: '/#app' },
        { label: 'FAQ', href: '/#shopper' },
      ],
    },
    {
      title: 'Unternehmen',
      links: [
        { label: 'Über uns', href: '/ueber-uns' },
        { label: 'Datenschutz', href: '/datenschutz' },
        { label: 'Impressum', href: '/impressum' },
        { label: 'AGB', href: '/agb' },
      ],
    },
  ]

  return (
    <footer className="bg-black border-t border-white/10 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 text-white font-black text-lg mb-3">
              <img src="/logo.png" alt="Echtzeiteinkauf" className="w-8 h-8 rounded-full" />
              Echtzeiteinkauf
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Ihre Einkäufe in 2 Stunden geliefert.
            </p>
            <div className="flex flex-col gap-2 text-white/50 text-sm">
              <a href="mailto:kontakt@echtzeiteinkauf.de" className="hover:text-white transition-colors">✉️ kontakt@echtzeiteinkauf.de</a>
              <a href="tel:+4915227406823" className="hover:text-white transition-colors">📞 +49 152 27406823</a>
              <span>📍 Nürnberger Str. 134, 90762 Fürth</span>
            </div>
          </div>

          {columns.map(col => (
            <div key={col.title}>
              <div className="text-white/40 text-xs font-black uppercase tracking-widest mb-4">{col.title}</div>
              <div className="flex flex-col gap-2">
                {col.links.map(l => (
                  <a key={l.label} href={l.href} className="text-white/50 text-sm hover:text-white transition-colors">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Herkunft der Produktdaten. Open Food Facts stellt die Daten unter
            ODbL und die Fotos unter CC-BY-SA bereit; beide Lizenzen verlangen
            die Nennung der Quelle an der Stelle, an der die Inhalte erscheinen. */}
        <div className="border-t border-white/10 pt-6 pb-4 text-white/30 text-xs leading-relaxed">
          Produktdaten und Produktfotos stammen teilweise von{' '}
          <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer"
             className="underline hover:text-white/60 transition-colors">Open Food Facts</a>
          {' '}— Daten unter{' '}
          <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer"
             className="underline hover:text-white/60 transition-colors">ODbL&nbsp;1.0</a>,
          {' '}Fotos unter{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener noreferrer"
             className="underline hover:text-white/60 transition-colors">CC&nbsp;BY-SA&nbsp;4.0</a>.
          {' '}Preise sind Richtwerte; maßgeblich ist der Preis an der Kasse.
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="text-white/30 text-xs">© 2026 Echtzeiteinkauf. Alle Rechte vorbehalten.</div>
          <div className="flex gap-2">
            {['🔒 SSL', '🇩🇪 Made in Germany', 'DSGVO konform'].map(b => (
              <span key={b} className="bg-white/5 text-white/40 text-xs px-3 py-1 rounded-lg">{b}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
