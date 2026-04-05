import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

function createPrismaClient() {
  if (process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN) {
    const libsql = createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
    const adapter = new PrismaLibSQL(libsql);
    return new PrismaClient({ adapter });
  }
  return new PrismaClient();
}

const prisma = createPrismaClient();

const projects = [
  {
    slug: "declic-sobriete",
    title: "Déclic Sobriété",
    subtitle: "declic-sobriete.fr",
    description: "Portail d'information sur les addictions. Annuaire des centres, guides pratiques, accompagnement.",
    longDescription: "Déclic Sobriété est un portail d'information complet sur les addictions — alcool, drogues, médicaments, jeux, écrans. Le site propose un annuaire des centres de soins en France, des guides pratiques par addiction, un espace Q&A communautaire et des ressources pour les proches. Un projet né de la conviction que l'information et l'orientation sont les premiers pas vers le rétablissement.",
    tags: ["Website", "Santé", "Communauté"],
    year: "2025",
    status: "En ligne",
    type: "Website",
    link: "https://declic-sobriete.fr",
    gradient: "from-blue-600 via-teal-500 to-emerald-400",
    video: "/declic.mp4",
    features: ["Annuaire des centres de soins en France", "Guides pratiques par addiction", "Q&A communautaire", "Ressources pour les proches", "Référencement & SEO optimisé", "Design responsive & accessible"],
  },
  {
    slug: "sweet-music",
    title: "Sweet Music",
    subtitle: "sweetmusic.fr",
    description: "Plateforme de diffusion musicale électronique. 50M d'écoutes, 2500+ titres, 500K d'audience qualifiée.",
    longDescription: "Sweet Music est une plateforme de diffusion de musique électronique fondée en 2014. Pendant près de 10 ans, elle a été le point de rencontre entre les labels les plus influents de la scène électronique et une audience passionnée. Plus de 2500 titres mis en ligne, 50 millions d'écoutes cumulées, et une communauté de 500 000 auditeurs qualifiés.",
    tags: ["Website", "Streaming", "Musique"],
    year: "2014 — 2023",
    status: "En ligne",
    type: "Website",
    link: "https://sweetmusic.fr",
    gradient: "from-orange-500 via-pink-500 to-purple-600",
    video: "/sweet.mp4",
    features: ["Streaming de musique électronique", "Curation de labels internationaux", "Rédaction d'articles & communiqués", "Graphisme & développement complet", "500K d'audience qualifiée", "50M d'écoutes en 2024"],
  },
  {
    slug: "watch-music",
    title: "Watch Music",
    subtitle: "Extension Chrome",
    description: "Extension Chrome qui permet de télécharger facilement des vidéos YouTube.",
    longDescription: "Watch Music est une extension Chrome qui simplifie le téléchargement de vidéos YouTube. Interface minimaliste, un clic suffit. Pensée pour les DJs et les passionnés de musique qui veulent sauvegarder du contenu pour une écoute offline.",
    tags: ["Extension Chrome", "YouTube", "Téléchargement"],
    year: "2025",
    status: "En cours",
    type: "Extension Chrome",
    gradient: "from-red-500 via-rose-500 to-pink-500",
    video: "/watchmusic.mov",
    features: ["Téléchargement en un clic", "Interface minimaliste", "Conversion audio/vidéo", "Pensé pour les DJs & musiciens"],
  },
  {
    slug: "palam-me",
    title: "palam.me",
    subtitle: "Portfolio personnel",
    description: "Mon site portfolio. Toutes mes créations, mon parcours, mes projets — centralisés en un seul endroit.",
    longDescription: "palam.me est mon site portfolio personnel. Construit avec Next.js, Tailwind CSS et Framer Motion, il centralise tout ce que je crée : sites web, extensions, projets dev. Un hub pour montrer mon parcours de 20 ans dans la musique électronique et ma transition vers le développement avec l'IA. Designé et développé par moi-même avec l'aide de Claude AI.",
    tags: ["Website", "Portfolio", "Next.js"],
    year: "2025",
    status: "En ligne",
    type: "Website",
    link: "https://palam.me",
    gradient: "from-accent via-lime-400 to-emerald-500",
    video: "/palame.mp4",
    features: ["Design dark mode premium", "Animations fluides (Framer Motion)", "Preloader animé", "Cursor custom interactif", "Pages projet dédiées", "Responsive & optimisé"],
  },
  {
    slug: "booking-platform",
    title: "Booking Platform",
    subtitle: "Plateforme de réservation",
    description: "Plateforme de booking pour DJs et artistes. Gestion des dates, contrats et calendriers.",
    longDescription: "Plateforme de booking complète pour DJs et artistes de musique électronique.",
    tags: ["Web App", "Booking", "SaaS"],
    year: "2025",
    status: "En cours",
    type: "Web App",
    gradient: "from-purple-500 via-indigo-500 to-blue-600",
    features: ["Gestion de calendrier", "Contrats automatisés", "Dashboard artiste"],
  },
  {
    slug: "music-discovery",
    title: "Music Discovery",
    subtitle: "Découverte musicale IA",
    description: "Moteur de découverte musicale propulsé par l'IA. Recommandations personnalisées basées sur tes goûts.",
    longDescription: "Music Discovery utilise l'IA pour proposer des recommandations musicales personnalisées.",
    tags: ["IA", "Musique", "API"],
    year: "2025",
    status: "En cours",
    type: "Web App",
    gradient: "from-cyan-500 via-blue-500 to-violet-600",
    features: ["Recommandations IA", "Intégration Spotify", "Playlists automatiques"],
  },
  {
    slug: "event-manager",
    title: "Event Manager",
    subtitle: "Gestion événementielle",
    description: "Outil de gestion d'événements. Billetterie, guest lists, logistique en un seul dashboard.",
    longDescription: "Event Manager centralise toute la gestion événementielle.",
    tags: ["Web App", "Event", "Dashboard"],
    year: "2024",
    status: "En ligne",
    type: "Web App",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    features: ["Billetterie intégrée", "Guest lists", "Reporting"],
  },
  {
    slug: "vinyl-tracker",
    title: "Vinyl Tracker",
    subtitle: "Collection de vinyles",
    description: "App pour cataloguer et suivre sa collection de vinyles. Scan, wishlist, valeur estimée.",
    longDescription: "Vinyl Tracker permet de gérer et suivre sa collection de vinyles.",
    tags: ["Mobile", "Collection", "Musique"],
    year: "2024",
    status: "En ligne",
    type: "App Mobile",
    gradient: "from-stone-600 via-stone-500 to-amber-700",
    features: ["Scan de vinyles", "Estimation de valeur", "Wishlist communautaire"],
  },
  {
    slug: "sound-brand",
    title: "Sound Brand",
    subtitle: "Identité sonore",
    description: "Création d'identités sonores pour marques. Jingles, ambiances, sound design sur mesure.",
    longDescription: "Sound Brand propose des identités sonores complètes pour les marques.",
    tags: ["Audio", "Branding", "Création"],
    year: "2023",
    status: "En ligne",
    type: "Service",
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    features: ["Jingles sur mesure", "Ambiances sonores", "Sound design"],
  },
  {
    slug: "mix-archive",
    title: "Mix Archive",
    subtitle: "Archive de DJ sets",
    description: "Bibliothèque de DJ sets et podcasts. Archivage, streaming et partage de mixes.",
    longDescription: "Mix Archive est une plateforme d'archivage de DJ sets.",
    tags: ["Website", "Streaming", "Archive"],
    year: "2023",
    status: "En ligne",
    type: "Website",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    features: ["Streaming de mixes", "Archivage automatique", "Partage social"],
  },
];

async function main() {
  await prisma.project.deleteMany();

  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    await prisma.project.create({
      data: {
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        description: p.description,
        longDescription: p.longDescription,
        tags: JSON.stringify(p.tags),
        year: p.year,
        status: p.status,
        type: p.type,
        link: p.link || null,
        gradient: p.gradient,
        video: p.video || null,
        features: JSON.stringify(p.features),
        sortOrder: i,
      },
    });
  }

  console.log("Seeded", projects.length, "projects");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
