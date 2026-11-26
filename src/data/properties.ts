export type Phase = "lancamento" | "em-construcao" | "pronto-para-morar" | "portfolio";

export const phaseLabel: Record<Phase, string> = {
  lancamento: "Lançamento",
  "em-construcao": "Em construção",
  "pronto-para-morar": "Pronto para morar",
  portfolio: "Entregue",
};

export const phaseOrder: Phase[] = ["lancamento", "em-construcao", "pronto-para-morar", "portfolio"];

export type Video = {
  /** YouTube video id from the company's official pages. */
  id: string;
  title: string;
  /** "filme": launch or presentation film. "obra": construction progress update. */
  kind: "filme" | "obra";
}

export type Property = {
  slug: string;
  name: string;
  phase: Phase;
  city?: string;
  neighborhood?: string;
  bedrooms?: number;
  suites?: number;
  area?: number[]; // m²
  areaLabel?: string;
  summary: string;
  cover: string;
  /** High-resolution image for full-bleed use; covers are only ~680px wide. */
  hero?: string;
  /** Optional short muted clip (mp4/webm in /public/videos). Falls back to the hero/cover image. */
  video?: string;
  /** Official YouTube videos linked from the original site. */
  videos?: Video[];
  gallery?: string[];
  floorPlan?: string;
  amenities?: string[];
  highlights?: string[];
  featured?: boolean;
  registry?: string;
};

const img = (f: string) => `/images/properties/${f}`;
const seq = (prefix: string, n: number, ext = "jpg") =>
  Array.from({ length: n }, (_, i) => img(`${prefix}-${String(i + 1).padStart(2, "0")}.${ext}`));

export const properties: Property[] = [
  {
    slug: "solar-das-acacias",
    name: "Solar das Acácias",
    phase: "lancamento",
    city: "Vila Serena",
    neighborhood: "Acácias Bairro-Parque",
    bedrooms: 2,
    suites: 1,
    area: [44, 54],
    areaLabel: "44 e 54 m²",
    summary:
      "Plantas de 2 ou 3 quartos (1 suíte) em um condomínio clube completo, dentro do primeiro bairro-parque de Vale do Sol.",
    cover: img("solar-acacias-cover.png"),
    hero: img("solar-acacias-02.jpg"),
    gallery: seq("solar-acacias", 11),
    floorPlan: img("solar-acacias-planta.jpg"),
    amenities: [
      "Piscina com hidromassagem",
      "Quadra poliesportiva",
      "Academia",
      "Salão de festas",
      "Pet place com pet wash",
      "Espaço para salão de jogos",
      "Brinquedoteca",
      "Playground",
      "Terraço gourmet",
    ],
    highlights: [
      "Localização no Acácias Bairro-Parque",
      "Segurança e organização urbana",
      "Acesso rápido à Avenida Central e à PE-15",
      "Próximo ao Norte Center Shopping",
    ],
    registry: "Memorial de incorporação R-13 da matrícula 00.001, 2º Ofício de Registro de Imóveis de Vila Serena/UF, em 15/07/2026.",
  },
  {
    slug: "marina-boulevard",
    name: "Marina Boulevard",
    phase: "lancamento",
    city: "Porto Azul",
    bedrooms: 3,
    suites: 1,
    area: [73],
    areaLabel: "73 m²",
    summary: "Três quartos (1 suíte) entre a Zona Norte e a Zona Sul do Porto Azul.",
    cover: img("marina-boulevard-cover.png"),
    neighborhood: "Ilha Verde",
    hero: img("marina-boulevard-01.jpg"),
    gallery: [img("marina-boulevard-01.jpg"), img("marina-boulevard-02.jpg"), img("marina-boulevard-03.jpg"), img("marina-boulevard-04.jpg"), img("marina-boulevard-05.jpg"), img("marina-boulevard-06.jpg"), img("marina-boulevard-07.jpg"), img("marina-boulevard-08.jpg")],
    amenities: ["Piscina adulto e infantil", "Hidromassagem", "Quadra de tênis", "Quadra de beach tennis", "Academia", "Espaço gourmet", "Salão de festas", "Pet place", "Playground", "Espaço para brinquedoteca", "Espaço para salão de jogos", "Espaço para mini market"],
  },
  {
    slug: "mirante-das-palmeiras",
    name: "Mirante das Palmeiras",
    phase: "lancamento",
    city: "Vila Serena",
    neighborhood: "Acácias Bairro-Parque",
    bedrooms: 3,
    suites: 1,
    area: [71],
    areaLabel: "71 m²",
    featured: true,
    summary:
      "Mais do que um apartamento, um novo jeito de morar: qualidade de vida e valorização em um condomínio clube completo.",
    cover: img("mirante-palmeiras-cover.jpg"),
    hero: img("mirante-palmeiras-03.jpg"),
    gallery: seq("mirante-palmeiras", 14),
    floorPlan: img("mirante-palmeiras-planta.png"),
    amenities: [
      "Academia",
      "Churrasqueira",
      "Brinquedoteca",
      "Salão de jogos",
      "Pet place",
      "Playground",
      "Praça de convivência",
      "Salão de festas",
      "Terraço gourmet",
      "Quadra",
    ],
    highlights: [
      "Mall integrado",
      "Segurança e organização urbana",
      "Acesso rápido à Avenida Central",
      "Próximo ao Norte Center Shopping",
    ],
    registry: "Memorial de incorporação R-12 da matrícula 00.002, 2º Serventia Registral de Vila Serena/UF, em 31/03/2026.",
  },
  {
    slug: "jardim-boulevard",
    name: "Jardim Boulevard",
    phase: "em-construcao",
    city: "Porto Azul",
    neighborhood: "Boa Vista",
    bedrooms: 3,
    suites: 1,
    area: [73],
    areaLabel: "73 m²",
    summary: "Três quartos (1 suíte) no centro do Porto Azul, com obras avançadas.",
    cover: img("jardim-boulevard-cover.png"),
    hero: img("jardim-boulevard-01.jpg"),
    gallery: [img("jardim-boulevard-01.jpg"), img("jardim-boulevard-02.jpg"), img("jardim-boulevard-03.jpg"), img("jardim-boulevard-04.jpg"), img("jardim-boulevard-05.jpg"), img("jardim-boulevard-06.jpg"), img("jardim-boulevard-07.jpg"), img("jardim-boulevard-08.jpg")],
    amenities: ["Piscina adulto e infantil", "Prainha", "Hidromassagem", "Deck gourmet", "Quadra poliesportiva", "Academia com mezanino", "Salão de festas", "Bar", "Pet place", "Playground", "Espaço para coworking", "Sala de leitura", "Espaço para mini market", "Terraço"],
  },
  {
    slug: "vista-concept",
    name: "Vista Concept",
    phase: "em-construcao",
    city: "Monte Claro",
    bedrooms: 3,
    suites: 1,
    area: [71],
    areaLabel: "71 m²",
    summary: "Três quartos (1 suíte) em Monte Claro, com obras avançadas.",
    cover: img("vista-concept-cover.jpg"),
    hero: img("vista-concept-01.jpg"),
    gallery: [img("vista-concept-01.jpg"), img("vista-concept-02.jpg"), img("vista-concept-03.jpg"), img("vista-concept-04.jpg"), img("vista-concept-05.jpg"), img("vista-concept-06.jpg"), img("vista-concept-07.jpg"), img("vista-concept-08.jpg"), img("vista-concept-09.jpg")],
    amenities: ["Piscina adulto e infantil", "Hidromassagem", "Deck piscina", "Quadra de beach tennis", "Quadra poliesportiva", "Espaço gourmet", "Fire place", "Salão de festas", "Espaço kids", "Pet place", "Playground", "Espaço para academia", "Espaço para mini market"],
  },
  {
    slug: "bosque-boulevard",
    city: "Porto Azul",
    name: "Bosque Boulevard",
    phase: "em-construcao",
    bedrooms: 3,
    suites: 1,
    area: [73],
    areaLabel: "73 m²",
    summary: "Três quartos (1 suíte), com obras avançadas e com selo de eficiência energética.",
    cover: img("bosque-cover.png"),
    neighborhood: "Vila Nova",
    hero: img("bosque-01.jpg"),
    gallery: [img("bosque-01.jpg"), img("bosque-02.jpg"), img("bosque-03.jpg"), img("bosque-04.jpg"), img("bosque-05.jpg"), img("bosque-06.jpg"), img("bosque-07.jpg"), img("bosque-08.jpg"), img("bosque-09.jpg")],
    amenities: ["Piscina com raia semiolímpica de 25 m", "Piscina infantil", "Quadra de beach tennis", "Quadra poliesportiva", "Campo de futebol", "Academia com cardio e musculação", "Redário", "Rooftop de convivência", "Salão de festas", "Espaço gourmet e grill", "Pet place", "Playground", "Horta coletiva", "Bicicletário com mais de 200 vagas"],
  },
  {
    slug: "mirante-dos-ipes",
    city: "Vila Serena",
    name: "Mirante dos Ipês",
    phase: "pronto-para-morar",
    bedrooms: 3,
    suites: 1,
    area: [70],
    areaLabel: "70 m²",
    summary: "Três quartos (1 suíte) em três edifícios, pronto para morar e com selo de eficiência energética.",
    cover: img("mirante-ipes-cover.jpg"),
    neighborhood: "Jardim Norte",
    hero: img("mirante-ipes-06.jpg"),
    gallery: [img("mirante-ipes-02.jpg"), img("mirante-ipes-03.jpg"), img("mirante-ipes-04.jpg"), img("mirante-ipes-05.jpg"), img("mirante-ipes-06.jpg"), img("mirante-ipes-07.jpg")],
    amenities: ["Piscina adulto, infantil, prainha e deck", "Hidromassagem", "Quadra de beach tennis", "Quadra poliesportiva", "Academia", "Sport bar", "Espaço gourmet", "Salão de festas", "Espaço kids", "Pet place", "Playground", "Espaço para coworking"],
  },
  {
    slug: "nova-torre-lago-azul",
    city: "Vila Serena",
    name: "Nova Torre Lago Azul",
    phase: "pronto-para-morar",
    bedrooms: 3,
    suites: 1,
    area: [64],
    areaLabel: "64 m²",
    summary: "Três quartos (1 suíte), pronto para morar.",
    cover: img("nova-torre-lago-azul-cover.png"),
    neighborhood: "Centro Novo",
    gallery: [img("nova-torre-lago-azul-01.jpg"), img("nova-torre-lago-azul-02.jpg"), img("nova-torre-lago-azul-03.jpg"), img("nova-torre-lago-azul-04.jpg"), img("nova-torre-lago-azul-05.jpg")],
    amenities: ["Piscina", "Quadra poliesportiva", "Campo gramado", "Playground", "Salão de festas equipado"],
  },
  { slug: "mirante-do-vale-residence",
    name: "Mirante do Vale Residence", phase: "portfolio", summary: "Obra entregue. Rendeu à empresa o Troféu Master no 12º Prêmio Construir Bem.", cover: img("mirante-do-vale-residence-photo.jpg"), hero: img("mirante-do-vale-residence-photo.jpg"), },
  { slug: "norte-park-residence",
    name: "Norte Park Residence", phase: "portfolio", city: "Vila Serena", summary: "Obra entregue em Vila Serena.", cover: img("norte-park-residence-01.jpg"), hero: img("norte-park-residence-01.jpg"), gallery: [img("norte-park-residence-01.jpg"), img("norte-park-residence-02.jpg"), img("norte-park-residence-03.jpg"), img("norte-park-residence-04.jpg"), img("norte-park-residence-05.jpg"), img("norte-park-residence-06.jpg"), img("norte-park-residence-07.jpg")], },
  { slug: "alameda-verde",
    name: "Alameda Verde Condomínio Clube", phase: "portfolio", summary: "Obra entregue.", cover: img("alameda-verde-01.jpg"), hero: img("alameda-verde-01.jpg"), gallery: [img("alameda-verde-01.jpg"), img("alameda-verde-02.jpg"), img("alameda-verde-03.jpg"), img("alameda-verde-04.jpg"), img("alameda-verde-05.jpg"), img("alameda-verde-06.jpg")], },
  { slug: "vila-verde",
    name: "Vila Verde Condomínio Clube", phase: "portfolio", summary: "Obra entregue.", cover: img("vila-verde-01.jpg"), hero: img("vila-verde-01.jpg"), gallery: [img("vila-verde-01.jpg"), img("vila-verde-02.jpg"), img("vila-verde-03.jpg"), img("vila-verde-04.jpg"), img("vila-verde-05.jpg"), img("vila-verde-06.jpg")], },
  { slug: "jardins-do-lago",
    name: "Jardins do Lago Condomínio Clube", phase: "portfolio", summary: "Obra entregue.", cover: img("jardins-do-lago-01.jpg"), gallery: [img("jardins-do-lago-01.jpg"), img("jardins-do-lago-02.jpg"), img("jardins-do-lago-03.jpg"), img("jardins-do-lago-04.jpg")], },
  { slug: "norte-center-shopping",
    name: "Norte Center Shopping", phase: "portfolio", city: "Vila Serena", summary: "Shopping center com cerca de 55 mil m² de área construída.", cover: img("norte-center-shopping-photo.jpg"), hero: img("norte-center-shopping-photo.jpg"), },
  { slug: "green-village", name: "Green Village", phase: "portfolio", summary: "Obra entregue.", cover: img("green-village-photo.jpg"), hero: img("green-village-photo.jpg"), },
  { slug: "jardins-da-serra", name: "Jardins da Serra Condomínio Clube", phase: "portfolio", summary: "Obra entregue.", cover: img("jardins-da-serra-01.jpg"), hero: img("jardins-da-serra-01.jpg"), gallery: [img("jardins-da-serra-01.jpg"), img("jardins-da-serra-02.jpg"), img("jardins-da-serra-03.jpg")], },
  { slug: "park-vila-nova", name: "Park Vila Nova", phase: "portfolio", summary: "Obra entregue.", cover: img("park-vila-nova-photo.jpg"), hero: img("park-vila-nova-photo.jpg"), },
  { slug: "porto-marina", name: "Porto Marina", phase: "portfolio", summary: "Obra entregue.", cover: img("porto-marina-photo.jpg") },
  { slug: "porto-solar", name: "Porto Solar", phase: "portfolio", summary: "Obra entregue.", cover: img("porto-solar-photo.jpg") },
  { slug: "porto-dourado", name: "Porto Dourado", phase: "portfolio", summary: "Obra entregue.", cover: img("porto-dourado-photo.jpg") },
  { slug: "porto-brisa", name: "Porto Brisa", phase: "portfolio", summary: "Obra entregue.", cover: img("porto-brisa-photo.jpg"), hero: img("porto-brisa-photo.jpg"), },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
export const byPhase = (phase: Phase) => properties.filter((p) => p.phase === phase);
export const cities = [...new Set(properties.map((p) => p.city).filter(Boolean))] as string[];

/** Dot colour per phase, shared by every listing. */
export const phaseDot: Record<Phase, string> = {
  lancamento: "bg-blossom",
  "em-construcao": "bg-teal",
  "pronto-para-morar": "bg-leaf",
  portfolio: "bg-ink-soft",
};

export function specList(p: Property) {
  return [
    { k: "Área", v: p.areaLabel },
    { k: "Quartos", v: p.slug === "solar-das-acacias" ? "2 ou 3" : p.bedrooms?.toString() },
    { k: "Suíte", v: p.suites?.toString() },
    { k: "Cidade", v: p.city },
  ].filter((s): s is { k: string; v: string } => Boolean(s.v));
}

/** Shot list for a project's reel: the hero first, then the gallery, without repeats. */
export function shotsOf(p: Pick<Property, "hero" | "cover" | "gallery">, max = 6) {
  return [...new Set([p.hero ?? p.cover, ...(p.gallery ?? [])])].slice(0, max);
}
