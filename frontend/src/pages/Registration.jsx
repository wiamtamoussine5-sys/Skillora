import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, UserRound } from 'lucide-react'
import { categories } from '../data/landing'
import { writeProfile } from '../services/localProfile'

export function Registration({ profile, onSave }) {
  const navigate = useNavigate()
  const [name, setName] = useState(profile?.name || '')
  const [email, setEmail] = useState(profile?.email || '')
  const [city, setCity] = useState(profile?.city || '')
  const [interest, setInterest] = useState(profile?.interest || '')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    setError('')
    if (!profile && password !== confirmation) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }
    if (!name.trim() || !city.trim()) {
      setError('Renseignez votre nom et votre ville.')
      return
    }
    const next = { name: name.trim(), email: email.trim(), city: city.trim(), interest }
    try {
      writeProfile(next)
      onSave(next)
      setPassword('')
      setConfirmation('')
      navigate('/profil')
    } catch {
      setError('Impossible d’enregistrer le profil dans ce navigateur.')
    }
  }

  return <main className="wrap registration-page">
    <Link className="back-link" to="/"><ArrowLeft size={16}/> Retour à l’accueil</Link>
    <div className="registration-layout">
      <div className="registration-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> REJOINDRE SKILLORA</div>
        <h1>{profile ? 'Modifier mon profil' : 'Créer mon profil'}</h1>
        <p>Présentez-vous et choisissez le domaine que vous souhaitez explorer.</p>
        <div className="registration-note"><UserRound size={20}/><span>Profil de démonstration enregistré dans ce navigateur. Le mot de passe saisi n’est pas conservé.</span></div>
      </div>
      <form className="video-form registration-form" onSubmit={submit}>
        <h2>{profile ? 'Informations du profil' : 'Formulaire d’inscription'}</h2>
        <label>Nom complet<input value={name} onChange={e => setName(e.target.value)} placeholder="Votre nom complet" maxLength={100} required/></label>
        <label>Adresse e-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vous@exemple.fr" maxLength={254} required/></label>
        {!profile && <div className="registration-pair">
          <label>Mot de passe<input type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required autoComplete="new-password"/></label>
          <label>Confirmer le mot de passe<input type="password" value={confirmation} onChange={e => setConfirmation(e.target.value)} minLength={8} required autoComplete="new-password"/></label>
        </div>}
        <label>Ville<input value={city} onChange={e => setCity(e.target.value)} placeholder="Votre ville" maxLength={100} required/></label>
        <label>Domaine d’intérêt<select value={interest} onChange={e => setInterest(e.target.value)} required><option value="">Choisir un domaine</option>{categories.map(category => <option key={category.name}>{category.name}</option>)}</select></label>
        {!profile && <small>Utilisez au moins 8 caractères pour cette démonstration. Aucun mot de passe n’est enregistré.</small>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="button">{profile ? 'Enregistrer les modifications' : 'Créer mon profil'} <ArrowRight size={17}/></button>
      </form>
    </div>
  </main>
}

export function Profile({ profile }) {
  if (!profile) return <main className="wrap empty-state"><h1>Aucun profil local</h1><Link className="button" to="/inscription">Créer mon profil</Link></main>
  return <main className="wrap registration-page">
    <Link className="back-link" to="/"><ArrowLeft size={16}/> Retour à l’accueil</Link>
    <div className="eyebrow"><span className="eyebrow-line"/> PROFIL LOCAL</div>
    <h1>Bonjour, {profile.name}</h1>
    <div className="registration-note"><Check size={20}/> Votre profil est enregistré dans ce navigateur.</div>
    <div className="profile-summary">
      <p><strong>Adresse e-mail</strong><span>{profile.email}</span></p>
      <p><strong>Ville</strong><span>{profile.city}</span></p>
      <p><strong>Domaine d’intérêt</strong><span>{profile.interest}</span></p>
    </div>
    <div className="hero-actions"><Link className="button" to="/inscription">Modifier le profil <ArrowRight size={17}/></Link><Link className="button button-outline" to="/explorer">Explorer les compétences</Link></div>
  </main>
}
