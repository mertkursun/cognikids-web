import React, { useState, useEffect } from 'react'
import { translations } from './translations.js'
import { useReveal } from './useReveal.js'

/* ---------- Decorative SVGs ---------- */

const Sparkle = ({ className = '', size = 24, color = '#FFD700' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z"
      fill={color}
    />
  </svg>
)

const Star = ({ className = '', size = 18, color = '#FFD700' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      d="M12 2 L14.9 8.6 L22 9.3 L16.5 14 L18.2 21 L12 17.3 L5.8 21 L7.5 14 L2 9.3 L9.1 8.6 Z"
      fill={color}
    />
  </svg>
)

/* ---------- App Mockup (real screenshot) ---------- */

const AppMockup = ({ t }) => (
  <div className="mockup" aria-label="CogniKids app preview">
    <div className="mockup__phone">
      <div className="mockup__notch" />
      <img src="/assets/screen-home.png" alt="CogniKids home screen" className="mockup__shot" />
    </div>

    <div className="mockup__badge mockup__badge--xp">
      <span>⭐</span>
      <div>
        <strong>{t.mockup.xpBadge.strong}</strong>
        <small>{t.mockup.xpBadge.small}</small>
      </div>
    </div>
    <div className="mockup__badge mockup__badge--coin">
      <span>🪙</span>
      <div>
        <strong>{t.mockup.coinBadge.strong}</strong>
        <small>{t.mockup.coinBadge.small}</small>
      </div>
    </div>
  </div>
)

/* ---------- Store Badges (original placeholders) ---------- */

const APP_STORE_URL = 'https://apps.apple.com/tr/app/cognikids/id6762844414?l=tr';

const AppStoreBadge = ({ dark = false, t }) => (
  <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={`badge ${dark ? 'badge--dark' : 'badge--light'}`} aria-label={`${t.badges.appStoreSmall} ${t.badges.appStoreStrong}`}>
    <span className="badge__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="26" height="26">
        <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.12" />
        <path d="M8 7 L16 12 L8 17 Z" fill="currentColor" />
      </svg>
    </span>
    <span className="badge__text">
      <small>{t.badges.appStoreSmall}</small>
      <strong>{t.badges.appStoreStrong}</strong>
    </span>
  </a>
)

const GooglePlayBadge = ({ dark = false, t }) => (
  <a href="#" className={`badge ${dark ? 'badge--dark' : 'badge--light'}`} aria-label={`${t.badges.googleSmall} ${t.badges.googleStrong}`}>
    <span className="badge__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="26" height="26">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" opacity="0.12" />
        <path d="M9 7 L17 12 L9 17 Z" fill="currentColor" />
      </svg>
    </span>
    <span className="badge__text">
      <small>{t.badges.googleSmall}</small>
      <strong>{t.badges.googleStrong}</strong>
    </span>
  </a>
)

/* ---------- Sections ---------- */

const Hamburger = ({ isOpen, onClick }) => (
  <button type="button" className={`hamburger ${isOpen ? 'is-open' : ''}`} onClick={onClick} aria-label="Menu">
    <span className="hamburger__line" />
    <span className="hamburger__line" />
    <span className="hamburger__line" />
  </button>
)

const Nav = ({ t, lang, setLang, page, setPage }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const goHome = (hash) => (e) => {
    e.preventDefault()
    setPage('home')
    setMenuOpen(false)
    if (hash) setTimeout(() => { window.location.hash = hash }, 50)
  }

  const goPrivacy = (e) => {
    e.preventDefault()
    setPage('privacy')
    setMenuOpen(false)
  }

  return (
    <div className="nav-wrap">
    <header className="nav">
      <a href="#" className="nav__brand" onClick={goHome('')}>
        <img src="/assets/logo.png" alt="" className="nav__logo" />
        <span className="nav__name">CogniKids</span>
      </a>
      <nav className={`nav__links ${menuOpen ? 'is-open' : ''}`}>
        <a href={page === 'home' ? '#games' : '#'} onClick={page !== 'home' ? goHome('#games') : () => setMenuOpen(false)}>{t.nav.games}</a>
        <a href={page === 'home' ? '#rewards' : '#'} onClick={page !== 'home' ? goHome('#rewards') : () => setMenuOpen(false)}>{t.nav.rewards}</a>
        <a href={page === 'home' ? '#parents' : '#'} onClick={page !== 'home' ? goHome('#parents') : () => setMenuOpen(false)}>{t.nav.parents}</a>
        <a href={page === 'home' ? '#download' : '#'} onClick={page !== 'home' ? goHome('#download') : () => setMenuOpen(false)}>{t.nav.download}</a>
        <a href="#" className="nav__privacy-link" onClick={goPrivacy}>{t.nav2.privacy}</a>
        <div className="nav__mobile-actions">
          <button
            type="button"
            className="langtoggle"
            onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
            aria-label="Change language"
          >
            <span className={`langtoggle__pill ${lang === 'en' ? 'is-active' : ''}`}>EN</span>
            <span className={`langtoggle__pill ${lang === 'tr' ? 'is-active' : ''}`}>TR</span>
          </button>
          <a href={page === 'home' ? '#download' : '#'} className="nav__cta" onClick={page !== 'home' ? goHome('#download') : () => setMenuOpen(false)}>{t.nav.cta}</a>
        </div>
      </nav>
      <div className="nav__right">
        <button
          type="button"
          className="langtoggle nav__desktop-lang"
          onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
          aria-label="Change language"
        >
          <span className={`langtoggle__pill ${lang === 'en' ? 'is-active' : ''}`}>EN</span>
          <span className={`langtoggle__pill ${lang === 'tr' ? 'is-active' : ''}`}>TR</span>
        </button>
        <Hamburger isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        <a href={page === 'home' ? '#download' : '#'} className="nav__cta nav__desktop-cta" onClick={page !== 'home' ? goHome('#download') : undefined}>{t.nav.cta}</a>
      </div>
    </header>
    </div>
  )
}

const Hero = ({ t }) => (
  <section className="hero hero--entrance" id="top">
    <div className="hero__shapes" aria-hidden="true">
      <span className="shape shape--circle shape--1" />
      <span className="shape shape--circle shape--2" />
      <span className="shape shape--circle shape--3" />
      <span className="shape shape--blob shape--4" />
      <Sparkle className="shape shape--spark shape--s1" size={22} color="#FFD700" />
      <Sparkle className="shape shape--spark shape--s2" size={16} color="#FFFFFF" />
      <Sparkle className="shape shape--spark shape--s3" size={28} color="#FF8E53" />
      <Star className="shape shape--star shape--st1" size={20} color="#FFFFFF" />
      <Star className="shape shape--star shape--st2" size={14} color="#FFD700" />
    </div>

    <div className="hero__inner">
      <div className="hero__copy hero__copy--animate">
        <span className="hero__pill">
          <span className="hero__pillDot hero__pillDot--pulse" /> {t.hero.pill}
        </span>
        <h1 className="hero__title">
          {t.hero.titleA}
          <br />
          <span className="hero__titleAccent">{t.hero.titleB}</span>
        </h1>
        <p className="hero__sub">{t.hero.sub}</p>
        <div className="hero__ctas">
          <AppStoreBadge t={t} />
          {/* <GooglePlayBadge t={t} /> */}
        </div>
        <div className="hero__trust">
          <div className="hero__avatars" aria-hidden="true">
            <span>👧</span>
            <span>🧒</span>
            <span>👦</span>
            <span>👶</span>
          </div>
          <div className="hero__trustText">
            <strong>{t.hero.trustStrong}</strong>
            <small>{t.hero.trustSmall}</small>
          </div>
        </div>
      </div>

      <div className="hero__visual hero__visual--animate">
        <AppMockup t={t} />
      </div>
    </div>
  </section>
)

const RevealSection = ({ children, className = '', animation = 'reveal-up', ...props }) => {
  const [ref, isVisible] = useReveal()
  return (
    <div ref={ref} className={`${className} ${animation} ${isVisible ? 'is-revealed' : ''}`} {...props}>
      {children}
    </div>
  )
}

const Games = ({ t }) => {
  const tints = ['game--accent', 'game--primary', 'game--memory', 'game--orange']
  const emojis = ['🔍', '🧩', '🧠', '⚡']
  const [ref, isVisible] = useReveal()
  return (
    <section className="section games" id="games">
      <RevealSection className="section__head">
        <span className="eyebrow">{t.games.eyebrow}</span>
        <h2>{t.games.title}</h2>
        <p className="section__sub">{t.games.sub}</p>
      </RevealSection>

      <div ref={ref} className={`games__grid ${isVisible ? 'is-revealed' : ''}`}>
        {t.games.items.map((g, i) => (
          <article key={i} className={`game ${tints[i]} reveal-stagger`} style={{ '--i': i }}>
            <div className="game__emoji">{emojis[i]}</div>
            <span className="game__skill">{g.skill}</span>
            <h3 className="game__name">{g.name}</h3>
            <p className="game__desc">{g.desc}</p>
            <span className="game__arrow" aria-hidden="true">→</span>
          </article>
        ))}
      </div>
    </section>
  )
}

const Rewards = ({ t }) => {
  const colors = ['r-primary', 'r-accent', 'r-gold', 'r-orange']
  const icons = ['⭐', '🏆', '🪙', '🔥']
  const listIcons = ['⭐', '🪙', '🔥']
  const [ref, isVisible] = useReveal()
  return (
    <section className="section rewards" id="rewards">
      <div className="rewards__wrap">
        <RevealSection className="rewards__copy" animation="reveal-left">
          <span className="eyebrow eyebrow--light">{t.rewards.eyebrow}</span>
          <h2>{t.rewards.title}</h2>
          <p>{t.rewards.sub}</p>
          <ul className="rewards__list">
            {t.rewards.list.map((item, i) => (
              <li key={i}><span>{listIcons[i]}</span> {item}</li>
            ))}
          </ul>
        </RevealSection>

        <div ref={ref} className={`rewards__grid ${isVisible ? 'is-revealed' : ''}`}>
          {t.rewards.items.map((r, i) => (
            <div key={i} className={`reward ${colors[i]} reveal-stagger`} style={{ '--i': i }}>
              <div className="reward__icon">{icons[i]}</div>
              <div className="reward__label">{r.label}</div>
              <div className="reward__desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Showcase = ({ t }) => {
  const shots = [
    { src: '/assets/screen-games.png', key: 'games' },
    { src: '/assets/screen-play.png', key: 'play' },
    { src: '/assets/screen-progress.png', key: 'progress' },
    { src: '/assets/screen-shop.png', key: 'shop' },
    { src: '/assets/screen-edit.png', key: 'edit' },
  ]
  const [ref, isVisible] = useReveal()
  return (
    <section className="section showcase">
      <RevealSection className="section__head">
        <span className="eyebrow">{t.showcase.eyebrow}</span>
        <h2>{t.showcase.title}</h2>
        <p className="section__sub">{t.showcase.sub}</p>
      </RevealSection>
      <div ref={ref} className={`showcase__rail ${isVisible ? 'is-revealed' : ''}`}>
        {shots.map((s, i) => (
          <figure key={s.key} className="showcase__card reveal-stagger" style={{ '--i': i }}>
            <img src={s.src} alt={t.showcase.captions[i]} />
            <figcaption>{t.showcase.captions[i]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const Parents = ({ t }) => {
  const dotColors = ['dot--primary', 'dot--accent', 'dot--success', 'dot--blue']
  return (
    <section className="section parents" id="parents">
      <div className="parents__wrap">
        <RevealSection className="parents__shotWrap" animation="reveal-left">
          <img src="/assets/screen-parent.png" alt="" className="parents__shot" />
          <div className="parents__floater parents__floater--a">
            <span>📊</span>
            <div>
              <strong>{t.parents.floaters[0].strong}</strong>
              <small>{t.parents.floaters[0].small}</small>
            </div>
          </div>
          <div className="parents__floater parents__floater--b">
            <span>✨</span>
            <div>
              <strong>{t.parents.floaters[1].strong}</strong>
              <small>{t.parents.floaters[1].small}</small>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="parents__copy" animation="reveal-right">
          <span className="eyebrow">{t.parents.eyebrow}</span>
          <h2>{t.parents.title}</h2>
          <p>{t.parents.sub}</p>
          <ul className="parents__list">
            {t.parents.list.map((item, i) => (
              <li key={i}><span className={`dot ${dotColors[i]}`} /> {item}</li>
            ))}
          </ul>
        </RevealSection>
      </div>
    </section>
  )
}

const Social = ({ t }) => {
  const avatars = ['👩🏻', '👨🏽', '👩🏽']
  const [ref, isVisible] = useReveal()
  return (
    <section className="section social">
      <RevealSection className="section__head">
        <span className="eyebrow">{t.social.eyebrow}</span>
        <h2>{t.social.title}</h2>
      </RevealSection>
      <div ref={ref} className={`social__grid ${isVisible ? 'is-revealed' : ''}`}>
        {t.social.items.map((q, i) => (
          <figure key={i} className="quote reveal-stagger" style={{ '--i': i }}>
            <div className="quote__stars" aria-label="5 stars">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={16} color="#FFD700" />
              ))}
            </div>
            <blockquote>"{q.quote}"</blockquote>
            <figcaption>
              <span className="quote__avatar" aria-hidden="true">{avatars[i]}</span>
              <span>
                <strong>{q.name}</strong>
                <small>{q.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const DownloadCTA = ({ t }) => (
  <RevealSection className="section cta" id="download" animation="reveal-scale">
    <div className="cta__card">
      <div className="cta__shapes" aria-hidden="true">
        <span className="shape shape--circle shape--c1" />
        <span className="shape shape--circle shape--c2" />
        <Sparkle className="shape shape--spark shape--cs1" size={22} color="#FFD700" />
        <Sparkle className="shape shape--spark shape--cs2" size={18} color="#FFFFFF" />
        <Star className="shape shape--star shape--cst1" size={18} color="#FFFFFF" />
      </div>

      <span className="eyebrow eyebrow--light">{t.cta.eyebrow}</span>
      <h2>{t.cta.title}</h2>
      <p>{t.cta.sub}</p>

      <div className="cta__badges">
        <AppStoreBadge dark t={t} />
        {/* <GooglePlayBadge dark t={t} /> */}
      </div>

      <div className="cta__fine">
        {t.cta.fine.map((f, i) => <span key={i}>{f}</span>)}
      </div>
    </div>
  </RevealSection>
)

const PrivacyPage = ({ t }) => (
  <section className="privacy">
    <div className="privacy__container">
      <h1 className="privacy__title">{t.privacy.title}</h1>
      <p className="privacy__updated">{t.privacy.lastUpdated}</p>

      {t.privacy.sections.map((section, i) => (
        <div key={i} className="privacy__section">
          <h2 className="privacy__heading">{section.heading}</h2>
          {section.content && <p className="privacy__text">{section.content}</p>}
          {section.extra && (
            <a href={`mailto:${section.extra}`} className="privacy__email">{section.extra}</a>
          )}
          {section.list && (
            <ul className="privacy__list">
              {section.list.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  </section>
)

const Footer = ({ t }) => (
  <footer className="footer">
    <div className="footer__bottom">
      <span>{t.footer.copyright}</span>
    </div>
  </footer>
)

/* ---------- Root ---------- */

export default function App() {
  const [lang, setLang] = useState('en')
  const [page, setPage] = useState(() => {
    return window.location.hash === '#/privacy' ? 'privacy' : 'home'
  })
  const t = translations[lang]

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash === '#/privacy' ? 'privacy' : 'home')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigateTo = (p) => {
    if (p === 'privacy') {
      window.location.hash = '#/privacy'
    } else {
      window.location.hash = ''
    }
    setPage(p)
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      <Nav t={t} lang={lang} setLang={setLang} page={page} setPage={navigateTo} />
      <main>
        {page === 'home' ? (
          <>
            <Hero t={t} />
            <Games t={t} />
            <Showcase t={t} />
            <Rewards t={t} />
            <Parents t={t} />
            <Social t={t} />
            <DownloadCTA t={t} />
          </>
        ) : (
          <PrivacyPage t={t} />
        )}
      </main>
      <Footer t={t} />
    </div>
  )
}
