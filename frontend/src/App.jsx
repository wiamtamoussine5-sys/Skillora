import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Compass, Menu, MessageCircle, Search, Sparkles, Users, X } from 'lucide-react'
import Brand from './components/Brand'
import { categories, members, skillNames } from './data/landing'
import { filterCatalog } from './utils/catalog'
import { AddVideo, SkillVideos } from './pages/SkillVideos'
import { Profile, Registration } from './pages/Registration'
import { readProfile } from './services/localProfile'
import studio from './assets/exchange-studio.svg'

const nav = [
  ['Accueil', '/'], ['Explorer les compétences', '/explorer'],
  ['Comment ça marche ?', '/#fonctionnement'], ['Skillora AI', '/#skillora-ai'], ['À propos', '/#apropos'],
]

function Header({ onAccount, profile }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  return <header className="site-header">
    <div className="header-inner wrap">
      <Link to="/" className="brand-link" aria-label="Skillora, accueil" onClick={() => setOpen(false)}><Brand /></Link>
      <button className="menu-toggle" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div className={`header-content ${open ? 'is-open' : ''}`}>
        <nav aria-label="Navigation principale">
          {nav.map(([label, path]) => <Link key={label} to={path} onClick={() => setOpen(false)} className={(path === '/' && pathname === '/') || (path === '/explorer' && pathname === '/explorer') ? 'active' : ''}>{label}</Link>)}
        </nav>
        <div className="account-actions">
          {profile ? <Link className="button button-small" to="/profil" onClick={() => setOpen(false)}>Mon profil <ArrowUpRight size={16}/></Link> : <>
            <button className="text-button" onClick={() => { setOpen(false); onAccount('Connexion') }}>Se connecter</button>
            <button className="button button-small" onClick={() => { setOpen(false); onAccount('Créer un compte') }}>Créer un compte <ArrowUpRight size={16}/></button>
          </>}
        </div>
      </div>
    </div>
  </header>
}

function ScrollToSection() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo(0, 0)
    }, 30)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])
  return null
}

function SectionHeading({ eyebrow, title, description, children }) {
  return <div className="section-heading">
    <div><div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {children}
  </div>
}

function Home({ onAccount, onAI }) {
  return <main>
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="status-dot"/> LA COMMUNAUTÉ DU SAVOIR PARTAGÉ</div>
        <h1>Et si votre prochain talent venait <span>d’une rencontre ?</span></h1>
        <p>Découvrez une nouvelle façon d’apprendre. Partagez vos compétences, rencontrez des passionnés et évoluez ensemble grâce à l’échange de connaissances.</p>
        <div className="hero-actions">
          <Link className="button" to="/explorer">Explorer les compétences <ArrowRight size={19}/></Link>
          <button className="button button-outline" onClick={() => onAccount('Rejoindre Skillora')}>Rejoindre Skillora <ArrowUpRight size={17}/></button>
        </div>
        <div className="hero-note"><span className="note-icon"><Check size={14}/></span> Des échanges de savoirs, sans transaction financière.</div>
      </div>
      <div className="hero-art">
        <div className="art-top"><span>SKILLORA / STUDIO</span><span>FIG. 01</span></div>
        <img src={studio} alt="Deux personnes partagent leurs connaissances autour d’une table et d’un ordinateur."/>
        <div className="art-label art-label-left"><span className="label-dot"/> Je partage</div>
        <div className="art-label art-label-right"><span className="label-dot"/> J’apprends</div>
        <div className="art-bottom"><span>ÉCHANGE DE COMPÉTENCES</span><span>↗</span></div>
      </div>
    </section>
    <div className="principles"><div className="wrap principles-inner">
      <span className="principles-intro">L’esprit Skillora</span>
      <span><Users size={18}/> Une communauté engagée</span>
      <span><BookOpen size={18}/> Un apprentissage mutuel</span>
      <span><Sparkles size={18}/> Des parcours personnalisés</span>
    </div></div>
    <section className="section wrap" id="competences">
      <SectionHeading eyebrow="01 / EXPLORER" title="Des compétences à découvrir" description="Explorez les univers qui vous inspirent et trouvez votre prochain sujet d’échange.">
        <Link className="inline-link" to="/explorer">Toutes les compétences <ArrowRight size={17}/></Link>
      </SectionHeading>
      <div className="category-grid">
        {categories.slice(0, 4).map(({ name, icon: Icon, description }, index) => <Link to={`/explorer?categorie=${encodeURIComponent(name)}`} className="category-card" key={name}>
          <div className="category-card-top"><span className="category-icon"><Icon size={23} strokeWidth={1.7}/></span><span className="card-number">0{index + 1}</span></div>
          <h3>{name}</h3><p>{description}</p><ArrowUpRight className="card-arrow" size={18}/>
        </Link>)}
      </div>
    </section>
    <section className="section section-tinted" id="fonctionnement"><div className="wrap">
      <SectionHeading eyebrow="02 / LE PRINCIPE" title="Comment ça marche ?" description="Trois étapes pour transformer vos connaissances en rencontres utiles."/>
      <div className="steps">
        {[
          ['Présentez votre profil', 'Indiquez ce que vous savez partager et ce que vous souhaitez apprendre.'],
          ['Trouvez votre partenaire', 'Découvrez des profils aux compétences complémentaires.'],
          ['Échangez et progressez', 'Convenez d’un échange et avancez ensemble à votre rythme.'],
        ].map(([title, description], i) => <div className="step" key={title}><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></div>)}
      </div>
    </div></section>
    <section className="section wrap" id="membres">
      <SectionHeading eyebrow="03 / LA COMMUNAUTÉ" title="Membres à découvrir" description="Aperçu de profils fictifs pour illustrer les échanges possibles."/>
      <div className="member-grid">{members.map(member => <article className="member-card" key={member.name}>
        <div className={`avatar ${member.color}`}>{member.initials}</div><div><h3>{member.name}</h3><p>{member.city} · Profil de démonstration</p></div>
        <div className="member-tags"><span>Propose · {member.offers}</span><span>Recherche · {member.seeks}</span></div>
      </article>)}</div>
    </section>
    <section className="section section-tinted" id="skillora-ai"><div className="wrap ai-banner">
      <div className="ai-symbol"><Sparkles size={32}/></div>
      <div><div className="eyebrow"><span className="eyebrow-line"/>04 / L’ASSISTANT</div><h2>Skillora AI</h2><p>Votre assistant intelligent pour explorer des pistes d’apprentissage et préparer votre parcours.</p></div>
      <button className="button button-outline" onClick={onAI}>Découvrir l’aperçu <ArrowRight size={18}/></button>
    </div></section>
    <section className="section wrap" id="apropos">
      <SectionHeading eyebrow="05 / À PROPOS" title="Le savoir grandit quand on le partage." description="Skillora imagine un espace où étudiants, professionnels et curieux peuvent apprendre les uns des autres."/>
      <div className="about-grid">
        <article><h3>Une communauté en chiffres</h3><p>Exemple de présentation des statistiques</p><div className="demo-stats"><span><strong>10</strong> domaines</span><span><strong>3</strong> profils fictifs</span></div><small>Données de démonstration, sans activité réelle.</small></article>
        <article><h3>Voix de la communauté</h3><blockquote>« J’aimerais partager mes bases en photographie tout en découvrant le marketing. »</blockquote><small>Témoignage fictif de démonstration</small></article>
      </div>
    </section>
    <section className="cta-section"><div className="wrap cta-inner"><div><div className="eyebrow"><span className="eyebrow-line"/> À VOUS DE JOUER</div><h2>Votre prochain échange commence ici.</h2></div><button className="button" onClick={() => onAccount('Rejoindre Skillora')}>Rejoindre Skillora <ArrowRight size={18}/></button></div></section>
  </main>
}

function Explorer() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('categorie') || ''
  const [query, setQuery] = useState('')
  const setCategory = value => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('categorie', value)
    else next.delete('categorie')
    setSearchParams(next, { replace: true })
  }
  const results = filterCatalog(categories, category, query)
  return <main className="explorer wrap">
    <Link className="back-link" to="/"><ArrowLeft size={16}/> Retour à l’accueil</Link>
    <div className="eyebrow"><span className="eyebrow-line"/> CATALOGUE</div>
    <h1>Explorer les compétences</h1><p className="page-intro">Parcourez les domaines et les compétences proposés dans ce catalogue de démonstration.</p>
    <div className="filter-bar">
      <label className="search-field"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher une compétence" aria-label="Rechercher une compétence"/></label>
      <label className="select-field"><span className="sr-only">Catégorie</span><select value={category} onChange={e => setCategory(e.target.value)}><option value="">Toutes les catégories</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select><ChevronDown size={17}/></label>
    </div>
    <p className="result-count">{results.length} domaine{results.length !== 1 ? 's' : ''} trouvé{results.length !== 1 ? 's' : ''}</p>
    <div className="explorer-grid">{results.map(({ name, icon: Icon, description, skills }) => <article className="explorer-card" key={name}>
      <span className="category-icon"><Icon size={23}/></span><h2>{name}</h2><p>{description}</p><div className="skill-tags">{skills.map(s => <Link key={s} to={`/competences/${skillNames.indexOf(s)}`}>{s} <ArrowUpRight size={12}/></Link>)}</div>
    </article>)}</div>
    {!results.length && <div className="empty-state"><Compass size={28}/><h2>Aucun résultat</h2><p>Essayez une autre recherche ou réinitialisez les filtres.</p><button className="button button-outline" onClick={() => { setQuery(''); setCategory('') }}>Réinitialiser</button></div>}
  </main>
}

function Dialog({ kind, close }) {
  const ref = useRef(null)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  function demoAnswer(value) {
    if (!value.trim()) return
    setQuestion(value)
    setAnswer('Pour construire votre parcours, commencez par définir un objectif précis. Consacrez ensuite une séance à la découverte des bases, une à un exercice pratique et une à la revue de vos acquis. Un échange avec un partenaire peut vous aider à consolider votre progression.')
  }
  return <dialog ref={ref} className="dialog" onCancel={close} onClick={e => { if (e.target === e.currentTarget) close() }}>
    <button className="dialog-close" aria-label="Fermer" onClick={close}><X size={20}/></button>
    {kind === 'ai' ? <>
      <span className="category-icon"><Sparkles size={22}/></span><h2>Skillora AI</h2>
      <p>Aperçu simulé de l’assistant. Les réponses sont préparées à l’avance et aucun service d’IA n’est connecté.</p>
      <form onSubmit={e => { e.preventDefault(); demoAnswer(question) }}><label htmlFor="question">Votre question</label><input id="question" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Comment organiser mon apprentissage ?" required maxLength={300}/><button className="button" type="submit">Voir la réponse <ArrowRight size={16}/></button></form>
      {answer && <div className="demo-answer"><strong>Réponse de démonstration</strong><p>{answer}</p></div>}
    </> : <>
      <span className="category-icon"><MessageCircle size={22}/></span><h2>{kind}</h2>
      <p>La gestion des comptes sera disponible à la prochaine phase. Vous pouvez déjà découvrir le catalogue de compétences.</p>
      <Link className="button" to="/explorer" onClick={close}>Explorer le catalogue <ArrowRight size={16}/></Link>
    </>}
  </dialog>
}

function Footer() {
  return <footer className="footer"><div className="wrap footer-inner"><div><Link to="/" className="brand-link"><Brand/></Link><p>Apprenez, partagez et évoluez ensemble.</p></div><div className="footer-links"><Link to="/explorer">Explorer</Link><Link to="/#fonctionnement">Comment ça marche ?</Link><Link to="/#skillora-ai">Skillora AI</Link></div><small>© Skillora · Projet de démonstration</small></div></footer>
}

export default function App() {
  const [dialog, setDialog] = useState(null)
  const [profile, setProfile] = useState(readProfile)
  const navigate = useNavigate()
  function openAccount(kind) {
    if (kind === 'Connexion') setDialog(kind)
    else navigate(profile ? '/profil' : '/inscription')
  }
  return <><ScrollToSection/><Header onAccount={openAccount} profile={profile}/><Routes>
    <Route path="/" element={<Home onAccount={openAccount} onAI={() => setDialog('ai')}/>}/>
    <Route path="/explorer" element={<Explorer/>}/>
    <Route path="/competences/:id" element={<SkillVideos/>}/>
    <Route path="/videos/ajouter" element={<AddVideo/>}/>
    <Route path="/inscription" element={<Registration profile={profile} onSave={setProfile}/>}/>
    <Route path="/profil" element={<Profile profile={profile}/>}/>
    <Route path="*" element={<main className="wrap empty-state"><h1>Page introuvable</h1><Link className="button" to="/">Retour à l’accueil <ArrowDown size={16}/></Link></main>}/>
  </Routes><Footer/>{dialog && <Dialog key={dialog} kind={dialog} close={() => setDialog(null)}/>}</>
}
