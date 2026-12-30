import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Film, Plus, Upload } from 'lucide-react'
import lessons from '../data/lessons.json'
import { skillNames } from '../data/landing'
import { listVideos, saveVideo } from '../services/videoStore'

function demoVideo(skill) {
  const number = Object.keys(lessons).indexOf(skill) + 1
  return `/lessons/${String(number).padStart(2, '0')}.mp4`
}

export function SkillVideos() {
  const { id } = useParams()
  const skill = skillNames[Number(id)]
  if (!skill) return <main className="wrap empty-state"><h1>Compétence introuvable</h1><Link className="button" to="/explorer">Retour au catalogue</Link></main>
  return <VideoDetail key={skill} skill={skill}/>
}

function VideoDetail({ skill }) {
  const [videos, setVideos] = useState([])
  const [selected, setSelected] = useState(null)
  const player = useRef(null)
  const [error, setError] = useState('')
  const [playError, setPlayError] = useState(false)
  useEffect(() => {
    let active = true
    listVideos(skill).then(items => { if (active) setVideos(items) })
      .catch(err => { if (active) setError(err.message) })
    return () => { active = false }
  }, [skill])
  useEffect(() => {
    if (!selected) return
    const url = URL.createObjectURL(selected.file)
    const element = player.current
    if (element) element.src = url
    return () => URL.revokeObjectURL(url)
  }, [selected])
  function selectVideo(video) {
    setPlayError(false)
    setSelected(video)
  }
  return <main className="wrap video-page">
    <Link className="back-link" to="/explorer"><ArrowLeft size={16}/> Retour au catalogue</Link>
    <div className="eyebrow"><span className="eyebrow-line"/> VIDÉOS PÉDAGOGIQUES</div>
    <div className="video-heading"><div><h1>{skill}</h1><p className="page-intro">Retrouvez les leçons et vidéos associées à cette compétence.</p></div>
      <Link className="button" to={`/videos/ajouter?competence=${encodeURIComponent(skill)}`}><Plus size={18}/> Ajouter une vidéo</Link></div>
    <div className="video-layout">
      <section>
        <video key={selected?.id || 'demo'} ref={player} className="lesson-player" controls playsInline preload="metadata" src={selected ? undefined : demoVideo(skill)} onError={() => setPlayError(true)}>
          Votre navigateur ne peut pas lire cette vidéo.
        </video>
        {playError && <p className="form-error" role="alert">Cette vidéo ne peut pas être lue dans ce navigateur.</p>}
        <h2 className="video-title">{selected ? selected.title : `${skill} · Les bases`}</h2>
        <p className="page-intro">{selected ? selected.description : 'Micro-leçon originale de démonstration, avec narration française.'}</p>
        {!selected && <div className="lesson-notes"><h3>Contenu de la leçon</h3><ol>{lessons[skill].map(([title, body]) => <li key={title}><strong>{title}</strong><span>{body}</span></li>)}</ol></div>}
      </section>
      <aside className="video-list"><h2>Vidéos disponibles</h2>
        <button className={!selected ? 'selected' : ''} onClick={() => selectVideo(null)}><Film size={20}/><span><strong>Les bases</strong><small>Leçon Skillora · Narration française</small></span></button>
        {videos.map(video => <button key={video.id} className={selected?.id === video.id ? 'selected' : ''} onClick={() => selectVideo(video)}><Film size={20}/><span><strong>{video.title}</strong><small>Vidéo locale</small></span></button>)}
        <p>Les vidéos ajoutées sont conservées dans ce navigateur.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
      </aside>
    </div>
  </main>
}

export function AddVideo() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const initial = params.get('competence') || ''
  const [skill, setSkill] = useState(skillNames.includes(initial) ? initial : '')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  async function submit(event) {
    event.preventDefault()
    setError('')
    if (!skillNames.includes(skill) || !title.trim() || !file) {
      setError('Renseignez la compétence, le titre et le fichier vidéo.')
      return
    }
    if (!['video/mp4', 'video/webm', 'video/ogg'].includes(file.type)) {
      setError('Choisissez un fichier MP4, WebM ou Ogg.')
      return
    }
    if (file.size > 100 * 1024 * 1024) {
      setError('La vidéo ne doit pas dépasser 100 Mo.')
      return
    }
    setSaving(true)
    try {
      await saveVideo({ skill, title: title.trim(), description: description.trim(), file, createdAt: Date.now() })
      navigate(`/competences/${skillNames.indexOf(skill)}`, { replace: true })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }
  return <main className="wrap video-page">
    <Link className="back-link" to={skillNames.includes(skill) ? `/competences/${skillNames.indexOf(skill)}` : '/explorer'}><ArrowLeft size={16}/> Retour</Link>
    <div className="eyebrow"><span className="eyebrow-line"/> CONTRIBUTION</div>
    <h1>Ajouter une vidéo</h1>
    <p className="page-intro">Associez une vidéo pédagogique à une compétence. Le fichier sera enregistré uniquement dans ce navigateur.</p>
    <form className="video-form" onSubmit={submit}>
      <label>Compétence<select value={skill} onChange={e => setSkill(e.target.value)} required><option value="">Choisir une compétence</option>{skillNames.map(name => <option key={name}>{name}</option>)}</select></label>
      <label>Titre de la vidéo<input value={title} onChange={e => setTitle(e.target.value)} maxLength={100} placeholder="Ex. Créer son premier composant" required/></label>
      <label>Description<textarea value={description} onChange={e => setDescription(e.target.value)} maxLength={500} rows={4} placeholder="Que va apprendre le lecteur ?"/></label>
      <label className="file-label"><Upload size={19}/> Fichier vidéo<input type="file" accept="video/mp4,video/webm,video/ogg,.mp4,.webm,.ogv" onChange={e => setFile(e.target.files?.[0] || null)} required/><small>MP4, WebM ou Ogg · 100 Mo maximum</small></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button" disabled={saving} type="submit">{saving ? 'Enregistrement…' : 'Enregistrer la vidéo'} <ArrowRight size={17}/></button>
    </form>
  </main>
}
