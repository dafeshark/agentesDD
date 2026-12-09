import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

type Level = "beginner" | "intermediate" | "advanced";
type Lang = "es" | "en" | "pt";

const categories = [
  { name: "Programación", slug: "programacion" },
  { name: "Datos", slug: "datos" },
  { name: "Negocios", slug: "negocios" },
  { name: "Diseño", slug: "diseno" },
  { name: "Idiomas", slug: "idiomas" },
  { name: "Marketing", slug: "marketing" },
];

// [titulo, categoria, nivel, idioma, precio en centavos, instructor]
const rows: [string, string, Level, Lang, number, string][] = [
  ["Introducción a JavaScript moderno", "programacion", "beginner", "es", 0, "Laura Méndez"],
  ["React desde cero con TypeScript", "programacion", "intermediate", "es", 4999, "Carlos Ruiz"],
  ["Node.js y APIs REST avanzadas", "programacion", "advanced", "es", 5999, "Andrés Salazar"],
  ["Python para principiantes", "programacion", "beginner", "es", 0, "Marta Gil"],
  ["Full Stack with Next.js", "programacion", "intermediate", "en", 6999, "Emily Carter"],
  ["Algoritmos e estruturas de dados", "programacion", "advanced", "pt", 4499, "Rafael Souza"],
  ["Git y GitHub para equipos", "programacion", "beginner", "es", 0, "Diego Herrera"],
  ["Análisis de datos con Pandas", "datos", "intermediate", "es", 3999, "Sofía Navarro"],
  ["SQL desde cero", "datos", "beginner", "es", 0, "Pablo Ortega"],
  ["Machine Learning Fundamentals", "datos", "intermediate", "en", 7999, "Daniel Brooks"],
  ["Visualização de dados com Power BI", "datos", "beginner", "pt", 3499, "Camila Ferreira"],
  ["Deep Learning con PyTorch", "datos", "advanced", "es", 8999, "Javier Molina"],
  ["Estadística aplicada para ciencia de datos", "datos", "intermediate", "es", 0, "Elena Vargas"],
  ["Gestión de proyectos con metodologías ágiles", "negocios", "beginner", "es", 2999, "Ricardo Peña"],
  ["Finanzas para emprendedores", "negocios", "beginner", "es", 0, "Lucía Fernández"],
  ["Strategic Leadership", "negocios", "advanced", "en", 9999, "Michael Turner"],
  ["Plano de negócios e startups", "negocios", "intermediate", "pt", 3999, "Beatriz Lima"],
  ["Negociación efectiva y toma de decisiones", "negocios", "intermediate", "es", 4499, "Alberto Cano"],
  ["Fundamentos de diseño UX/UI", "diseno", "beginner", "es", 0, "Valeria Rojas"],
  ["Figma: prototipado avanzado", "diseno", "advanced", "es", 5499, "Natalia Campos"],
  ["Graphic Design Essentials", "diseno", "beginner", "en", 3999, "Olivia Hughes"],
  ["Design de interfaces mobile", "diseno", "intermediate", "pt", 4999, "Thiago Almeida"],
  ["Inglés para el trabajo: nivel inicial", "idiomas", "beginner", "es", 0, "Karen Wilson"],
  ["Business English Communication", "idiomas", "intermediate", "en", 2999, "James Parker"],
  ["Português para falantes de espanhol", "idiomas", "beginner", "pt", 0, "Mariana Costa"],
  ["Preparación para el examen IELTS", "idiomas", "advanced", "es", 5999, "Sandra Ibarra"],
  ["Marketing digital: estrategia completa", "marketing", "beginner", "es", 3499, "Gabriela Torres"],
  ["SEO y posicionamiento web", "marketing", "intermediate", "es", 0, "Mateo Domínguez"],
  ["Content Marketing and Storytelling", "marketing", "intermediate", "en", 4499, "Hannah Lee"],
  ["Publicidad en redes sociais", "marketing", "advanced", "pt", 5499, "Bruno Martins"],
];

const descriptions: Record<Lang, string> = {
  es: "Aprende paso a paso con ejemplos prácticos, proyectos reales y ejercicios guiados por un instructor con experiencia en la industria.",
  en: "Learn step by step with hands-on examples, real-world projects and guided exercises from an industry-experienced instructor.",
  pt: "Aprenda passo a passo com exemplos práticos, projetos reais e exercícios guiados por um instrutor com experiência no mercado.",
};

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Pseudo-aleatorio determinista para que el seed sea reproducible
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

async function main() {
  const rand = rng(42);
  const catIds: Record<string, string> = {};
  for (const c of categories) {
    const cat = await db.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name },
      create: c,
    });
    catIds[c.slug] = cat.id;
  }

  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  for (const [title, cat, level, language, priceCents, instructorName] of rows) {
    const slug = slugify(title);
    const data = {
      title,
      description: descriptions[language],
      imageUrl: null,
      level,
      language,
      priceCents,
      rating: Math.round((3.5 + rand() * 1.5) * 10) / 10,
      ratingCount: 20 + Math.floor(rand() * 4000),
      enrollmentCount: 100 + Math.floor(rand() * 40000),
      instructorName,
      categoryId: catIds[cat],
      createdAt: new Date(now - Math.floor(rand() * 365) * day),
    };
    await db.course.upsert({ where: { slug }, update: data, create: { slug, ...data } });
  }

  console.log(
    `Seed OK: ${await db.category.count()} categorías, ${await db.course.count()} cursos`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
