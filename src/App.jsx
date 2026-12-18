import './App.css'
import publicSpeakingImg from './assets/la prise de parole en publique.jpg'
import boundariesImg from './assets/learn to say no.jpg'
import runningImg from './assets/run for woman again.jpg'
import yogaImg from './assets/yoga and pilates.jpg'
import cybersecurityImg from './assets/cybersecurity.jpg'
import danceImg from './assets/develop my dances.jpg'
import healthyEatingImg from './assets/eat healthy.jpg'
import horseRidingImg from './assets/be a better horsegirl.jpg'
import catMomImg from './assets/be a good mom to my babies.jpg'
import rachelImg from './assets/me.jpg'

const dreams = [
  {
    id: 'speaking',
    eyebrow: 'Confidence',
    title: 'Let my voice be heard',
    description: 'I speak with courage, trust my voice, and grow beyond social anxiety.',
    image: publicSpeakingImg,
    imagePosition: 'center 65%',
    tilt: 'left',
  },
  {
    id: 'boundaries',
    eyebrow: 'Self-respect',
    title: 'No is a complete sentence',
    description: 'I say no without guilt, protect my boundaries, and let my confidence be seen.',
    image: boundariesImg,
    imageFit: 'contain',
    tilt: 'right',
  },
  {
    id: 'running',
    eyebrow: 'Pink October',
    title: 'Run for women again',
    description: 'I return to running—strong, joyful, and proud to run for women again.',
    image: runningImg,
    imagePosition: 'center 56%',
    tilt: 'none',
  },
  {
    id: 'movement',
    eyebrow: 'Mind & body',
    title: 'Move with intention',
    description: 'I deepen my yoga practice and make Pilates part of my rhythm again.',
    image: yogaImg,
    imagePosition: 'center 42%',
    tilt: 'left',
  },
  {
    id: 'love',
    eyebrow: 'Connection',
    title: 'Cherish my people',
    description: 'I notice, appreciate, and show up for the people who truly love me.',
    icon: '♡',
    palette: 'peach',
    shape: 'organic',
    tilt: 'right',
  },
  {
    id: 'cybersecurity',
    eyebrow: 'Cybersecurity',
    title: 'Hack, learn, evolve',
    description: 'I sharpen my ethical hacking skills and grow as a cybersecurity engineer.',
    image: cybersecurityImg,
    imagePosition: 'center 44%',
    tilt: 'none',
  },
  {
    id: 'dance',
    eyebrow: 'Creative movement',
    title: 'Dance with confidence',
    description: 'I train with discipline, move with confidence, and grow into a more expressive dancer.',
    image: danceImg,
    imagePosition: 'center 43%',
    tilt: 'left',
  },
  {
    id: 'nutrition',
    eyebrow: 'Nourishment',
    title: 'Eat well, feel good',
    description: 'I nourish my body with colorful, balanced food that gives me energy and feels good.',
    image: healthyEatingImg,
    imagePosition: 'center 48%',
    tilt: 'right',
  },
  {
    id: 'horse-riding',
    eyebrow: 'Equestrian life',
    title: 'Ride farther, grow stronger',
    description: 'I spend more time in the saddle, deepen my bond with horses, and become a more confident rider.',
    image: horseRidingImg,
    imagePosition: 'center 44%',
    tilt: 'none',
  },
  {
    id: 'cat-mom',
    eyebrow: 'Leo & Olaf',
    title: 'Be the best kitty mom',
    description: 'I give Leo and Olaf a safe, healthy, playful life filled with patience and love.',
    image: catMomImg,
    imagePosition: 'center 44%',
    tilt: 'left',
  },
  {
    id: 'self-love',
    eyebrow: 'Self-love',
    title: 'I really love me, hehehe',
    description: 'I celebrate who I am, speak to myself kindly, and never shrink my light.',
    image: rachelImg,
    imageClass: 'artwork__image--rotated',
    tilt: 'right',
  },
]

function Sparkle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 42 42" aria-hidden="true">
      <path d="M21 0c.8 13.3 7.7 20.2 21 21-13.3.8-20.2 7.7-21 21C20.2 28.7 13.3 21.8 0 21 13.3 20.2 20.2 13.3 21 0Z" />
    </svg>
  )
}

function DreamArtwork({ dream }) {
  if (dream.image) {
    return (
      <div className={`artwork artwork--photo artwork--${dream.id}`}>
        <img
          className={dream.imageClass || ''}
          src={dream.image}
          alt={dream.title}
          style={{ objectFit: dream.imageFit || 'cover', objectPosition: dream.imagePosition || 'center' }}
        />
        <span className="artwork__grain" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className={`artwork artwork--${dream.palette}`} role="img" aria-label={`${dream.title} illustration`}>
      <div className={`artwork__shape artwork__shape--${dream.shape}`}>
        <span>{dream.icon}</span>
      </div>
      <span className="artwork__caption">Rachel’s 2027</span>
      <span className="artwork__grain" aria-hidden="true" />
    </div>
  )
}

function DreamCard({ dream, index }) {
  return (
    <article className={`dream-card dream-card--${dream.tilt}`} style={{ '--delay': `${index * 70}ms` }}>
      <span className="tape" aria-hidden="true" />
      <DreamArtwork dream={dream} />
      <div className="dream-card__copy">
        <span className="dream-card__eyebrow">{dream.eyebrow}</span>
        <h3>{dream.title}</h3>
        <p>{dream.description}</p>
      </div>
    </article>
  )
}

function App() {
  const scrollToBoard = () => {
    document.querySelector('#vision-board')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="My 2027 vision board home">
          <span className="brand__dot" />
          Rachel’s dreambook
        </a>
        <div className="topbar__links">
          <a href="#vision-board">My vision</a>
          <a href="#promise">My promise</a>
        </div>
        <span className="year-pill">2027</span>
      </nav>

      <section className="hero" id="top">
        <div className="hero__doodle hero__doodle--one" aria-hidden="true">good things<br />are coming</div>
        <Sparkle className="sparkle sparkle--one" />
        <Sparkle className="sparkle sparkle--two" />
        <div className="hero__content">
          <span className="kicker">Rachel’s year in full bloom</span>
          <h1>
            Becoming everything
            <em>I dream about.</em>
          </h1>
          <p className="hero__intro">My little corner of the internet for finding my voice, protecting my peace, moving with strength, and becoming the engineer I dream of being.</p>
          <button type="button" className="primary-button" onClick={scrollToBoard}>
            Explore my 2027
          </button>
        </div>

        <div className="hero__collage" aria-hidden="true">
          <div className="mini-photo mini-photo--back">
            <span className="mini-photo__moon">☾</span>
          </div>
          <div className="mini-photo mini-photo--front">
            <div className="mini-photo__flower">✿</div>
            <span>this is the year</span>
          </div>
        <div className="note">Rachel,<br /><strong>make it happen!</strong><span>♡</span></div>
        </div>

        <div className="scroll-note" aria-hidden="true">
          <span />
          keep scrolling
        </div>
      </section>

      <section className="manifesto" aria-label="2027 affirmation">
        <div className="manifesto__flower" aria-hidden="true">✽</div>
        <p>In 2027, Rachel chooses</p>
        <h2>her voice, her boundaries,<br />her strength & her people.</h2>
        <span className="manifesto__signature">— a promise to myself</span>
      </section>

      <section className="board" id="vision-board">
        <div className="section-heading">
          <div>
            <span className="kicker">The vision</span>
            <h2>Pieces of my dream life</h2>
          </div>
          <p>Every picture holds an intention.<br />Every intention brings me closer.</p>
        </div>

        <div className="dream-grid">
          {dreams.map((dream, index) => (
            <DreamCard dream={dream} index={index} key={dream.id} />
          ))}
        </div>
      </section>

      <section className="promise" id="promise">
        <div className="promise__stars" aria-hidden="true">✦ &nbsp;·&nbsp; ✦</div>
        <span className="kicker">A note for future me</span>
        <blockquote>
          “Rachel, keep showing up for the confident, strong woman you are becoming.”
        </blockquote>
        <div className="promise__line" />
        <p>Open this whenever you need to remember where you’re going.</p>
      </section>

      <footer>
        <span>Made with hope, courage & a little magic</span>
        <span className="footer__mark">Rachel’s vision · 2027 ✿</span>
      </footer>
    </main>
  )
}

export default App
