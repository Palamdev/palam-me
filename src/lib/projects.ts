export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  year: string;
  status: string;
  type: string;
  link?: string;
  gradient: string;
  video?: string;
  screenshot?: string;
  metrics?: { value: string; label: string }[];
  features: string[];
  visibility?: string;
}

export const projects: Project[] = [
  {
    slug: "declic-sobriete",
    title: "Déclic Sobriété",
    subtitle: "declic-sobriete.fr",
    description:
      "Portail d'information sur les addictions. Annuaire des centres, guides pratiques, accompagnement.",
    longDescription:
      "Déclic Sobriété est un portail d'information complet sur les addictions — alcool, drogues, médicaments, jeux, écrans. Le site propose un annuaire des centres de soins en France, des guides pratiques par addiction, un espace Q&A communautaire et des ressources pour les proches.",
    tags: ["Website", "Santé", "Communauté"],
    year: "2025",
    status: "En ligne",
    type: "Website",
    link: "https://declic-sobriete.fr",
    gradient: "from-blue-600 via-teal-500 to-emerald-400",
    video: "/declic.mp4",
    screenshot: "/screenshots/declic-sobriete.png",
    features: [
      "Annuaire des centres de soins en France",
      "Guides pratiques par addiction",
      "Q&A communautaire",
      "Ressources pour les proches",
      "Référencement & SEO optimisé",
      "Design responsive & accessible",
    ],
  },
  {
    slug: "azzur-music",
    title: "Azzur Music",
    subtitle: "azzur-music.com",
    description:
      "Site officiel du label Azzur. Un label marseillais devenu une référence mondiale de la scène électronique, porté par Meloko et Konvex.",
    longDescription:
      "Azzur est un label de musique électronique fondé à Marseille par Meloko et Konvex, devenu mondialement connu et respecté dans la scène. Full of emotion, made for the dancefloor. J'ai eu le plaisir de concevoir et développer leur site internet et d'être leur label manager pendant 3 ans — gestion des releases, contrats, relations artistes et communication digitale.",
    tags: ["Website", "Label", "Musique", "WordPress"],
    year: "2022 — 2024",
    status: "En ligne",
    type: "Website",
    link: "https://azzur-music.com",
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    screenshot: "/screenshots/azzur-music.png",
    metrics: [
      { value: "3", label: "ans label manager" },
      { value: "∞", label: "emotion" },
    ],
    features: ["Design & développement WordPress", "Releases & discographie", "Crew & artistes", "Podcast intégré", "News & actualités"],
  },
  {
    slug: "sweet-music",
    title: "Sweet Music",
    subtitle: "sweetmusic.fr",
    description:
      "Plateforme de diffusion musicale électronique. 50M d'écoutes, 2500+ titres, 500K d'audience qualifiée.",
    longDescription:
      "Sweet Music est une plateforme de diffusion de musique électronique fondée en 2014. Pendant près de 10 ans, elle a été le point de rencontre entre les labels les plus influents de la scène électronique et une audience passionnée.",
    tags: ["Website", "Streaming", "Musique"],
    year: "2014 — 2023",
    status: "En ligne",
    type: "Website",
    link: "https://sweetmusic.fr",
    gradient: "from-orange-500 via-pink-500 to-purple-600",
    video: "/sweet.mp4",
    screenshot: "/screenshots/sweet-music.png",
    metrics: [
      { value: "50M", label: "écoutes" },
      { value: "2500+", label: "titres" },
      { value: "500K", label: "audience" },
    ],
    features: [
      "Streaming de musique électronique",
      "Curation de labels internationaux",
      "Graphisme & développement complet",
    ],
  },
  {
    slug: "palam-me",
    title: "palam.me",
    subtitle: "Portfolio personnel",
    description:
      "Mon site portfolio. Toutes mes créations, mon parcours, mes projets — centralisés en un seul endroit.",
    longDescription:
      "palam.me est mon site portfolio personnel. Construit avec Next.js, Tailwind CSS et Framer Motion, il centralise tout ce que je crée. Designé et développé par moi-même avec l'aide de Claude AI.",
    tags: ["Website", "Portfolio", "Next.js"],
    year: "2025",
    status: "En ligne",
    type: "Website",
    link: "https://palam.me",
    gradient: "from-blue-500 via-violet-500 to-purple-600",
    video: "/palame.mp4",
    screenshot: "/screenshots/palam-me.png",
    features: [
      "Design Vercel + Apple",
      "Animations Framer Motion",
      "Dark/Light mode",
      "Cursor custom",
    ],
  },
  {
    slug: "dpitch",
    title: "Dpitch",
    subtitle: "dpitch.fr",
    description:
      "Outil web + extension Chrome pour pitcher/dépitcher de la musique. Colle un lien YouTube, ajuste le pitch, redécouvre.",
    longDescription:
      "Dpitch est un outil musical unique : dans un monde où la musique électronique accélère, Dpitch propose de ralentir pour redécouvrir. L'utilisateur colle un lien YouTube, le son se lance, il ajuste le pitch avec un fader. Inclut une extension Chrome qui injecte le pitch fader directement dans YouTube. Radio, News, et Tool réunis dans une SPA élégante.",
    tags: ["Web App", "Extension", "YouTube", "Musique"],
    year: "2025",
    status: "En cours",
    type: "Web App + Extension",
    gradient: "from-[#0E2845] via-[#C8A44E] to-[#2D8B78]",
    screenshot: "/screenshots/dpitch.png",
    features: ["Pitch fader ±8/±16%", "Extension Chrome YouTube", "Détection BPM auto", "Partage via URL", "Radio & News intégrées"],
  },
  {
    slug: "watch-music",
    title: "Watch Music",
    subtitle: "App Desktop",
    description:
      "App desktop pour télécharger et organiser la musique depuis YouTube. Morceau ou playlist entière, en un clic.",
    longDescription:
      "Watch Music est une app desktop qui simplifie le téléchargement de musique depuis YouTube. Interface minimaliste, téléchargement de morceaux ou playlists complètes. Pensée pour les DJs et les passionnés de musique qui veulent sauvegarder du contenu pour une écoute offline.",
    tags: ["App Desktop", "YouTube", "Musique"],
    year: "2025",
    status: "En cours",
    type: "App Desktop",
    gradient: "from-red-500 via-rose-500 to-pink-500",
    video: "/watchmusic.mov",
    screenshot: "/screenshots/watch-music.png",
    features: [
      "Téléchargement en un clic",
      "Playlists entières",
      "Historique & collection",
      "Pensé pour les DJs",
    ],
  },
  {
    slug: "music-uploader",
    title: "Music Uploader",
    subtitle: "app.sweetmusic.fr",
    description:
      "Plateforme pour blogs musicaux. Upload simultané sur SoundCloud, YouTube et WordPress en un clic. Back-office complet.",
    longDescription:
      "Music Uploader est une plateforme conçue pour les blogs musicaux qui permet de publier un morceau sur 3 plateformes en même temps — SoundCloud, YouTube et WordPress. Back-office admin avec dashboard, gestion des soumissions, scheduler, overlay automatique des covers, conversion audio, et pages clients dédiées. Déployé sur Railway avec volume persistant.",
    tags: ["Web App", "SaaS", "Musique", "Node.js"],
    year: "2025",
    status: "En ligne",
    type: "Web App",
    link: "https://app.sweetmusic.fr",
    gradient: "from-pink-500 via-rose-500 to-red-500",
    metrics: [
      { value: "3", label: "plateformes" },
      { value: "1", label: "clic" },
    ],
    features: ["Upload SoundCloud + YouTube + WordPress", "Back-office admin", "Pages clients dédiées", "Overlay cover automatique", "Conversion audio auto", "Scheduler intégré"],
  },
  {
    slug: "event-booking",
    title: "Event Promoter & Booking Manager",
    subtitle: "Gestion événementielle & bookings",
    description:
      "Organisation d'événements et gestion des bookings pour clubs. Logistique, artistes, calendriers.",
    longDescription:
      "Outil de gestion complet pour l'organisation d'événements et le booking d'artistes pour des clubs. Calendrier partagé, gestion des contrats, coordination logistique, suivi des dates et des confirmations.",
    tags: ["Web App", "Event", "Booking", "Clubs"],
    year: "2024 — 2025",
    status: "En cours",
    type: "Web App",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    metrics: [
      { value: "200+", label: "événements" },
      { value: "10+", label: "clubs" },
    ],
    features: ["Calendrier bookings", "Gestion des contrats", "Logistique événementielle", "Dashboard club"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
