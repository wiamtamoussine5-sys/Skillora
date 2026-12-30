import { Code2, PenTool, LayoutTemplate, Megaphone, Camera, Languages, FileSpreadsheet, BriefcaseBusiness, MessagesSquare, ListChecks } from 'lucide-react'

export const categories = [
  { name: 'Développement Web', icon: Code2, description: 'Du code aux interfaces web.', skills: ['HTML & CSS', 'JavaScript', 'React'] },
  { name: 'Design Graphique', icon: PenTool, description: 'Identité visuelle et création.', skills: ['Illustration', 'Identité visuelle', 'Typographie'] },
  { name: 'UI/UX Design', icon: LayoutTemplate, description: 'Des expériences centrées sur l’humain.', skills: ['Figma', 'Recherche utilisateur', 'Prototypage'] },
  { name: 'Marketing Digital', icon: Megaphone, description: 'Stratégie, contenu et visibilité.', skills: ['Référencement naturel', 'Stratégie de contenu', 'Réseaux sociaux'] },
  { name: 'Photographie', icon: Camera, description: 'Prise de vue et retouche.', skills: ['Portrait', 'Composition', 'Retouche photo'] },
  { name: 'Langues', icon: Languages, description: 'Pratiquer une langue ensemble.', skills: ['Anglais', 'Espagnol', 'Français'] },
  { name: 'Bureautique', icon: FileSpreadsheet, description: 'Les outils du quotidien.', skills: ['Excel', 'PowerPoint'] },
  { name: 'Entrepreneuriat', icon: BriefcaseBusiness, description: 'Transformer une idée en projet.', skills: ['Modèle économique', 'Lancement de projet'] },
  { name: 'Communication', icon: MessagesSquare, description: 'Mieux transmettre ses idées.', skills: ['Prise de parole', 'Rédaction'] },
  { name: 'Gestion de projets', icon: ListChecks, description: 'Organiser le travail collectif.', skills: ['Méthodes agiles', 'Planification'] },
]

export const members = [
  { name: 'Lina Mansouri', initials: 'LM', city: 'Paris', offers: 'UI/UX Design', seeks: 'React', color: 'sage' },
  { name: 'Hugo Bernard', initials: 'HB', city: 'Lyon', offers: 'Développement Web', seeks: 'Photographie', color: 'sand' },
  { name: 'Amira Diallo', initials: 'AD', city: 'Lille', offers: 'Photographie', seeks: 'Marketing Digital', color: 'plum' },
]

export const skillNames = categories.flatMap(category => category.skills)
