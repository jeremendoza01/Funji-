export const SPECIES_LIST = [
  {
    id: "reishi",
    label: "Reishi",
    activeTabClass: "border-reishi bg-reishi text-white",
    factIconClass: "text-reishi",
    latin: "Ganoderma lucidum · Adaptógeno e inmunomodulador",
    title: "Reishi, el hongo de la longevidad",
    summary: (
      <>
        De textura leñosa y sabor amargo, se toma en <strong className="text-ink">doble extracto</strong> para
        aprovechar sus <strong className="text-ink">β-glucanos</strong> y{" "}
        <strong className="text-ink">triterpenos</strong>. Es el adaptógeno de referencia para equilibrar defensas,
        bajar el estrés y acompañar el descanso nocturno.
      </>
    ),
    paper: {
      label: "Food Sci Nutr (2025) · Revisión de bioactivos de Ganoderma lucidum",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12256279/",
    },
    facts: [
      { icon: "fa-solid fa-atom", label: "Bioactivos:", text: "β-glucanos y ácidos ganodéricos." },
      { icon: "fa-solid fa-droplet", label: "Formato:", text: "Doble extracto en gotero de 60 ml." },
      { icon: "fa-solid fa-moon", label: "Foco:", text: "Inmunidad, estrés, descanso y antioxidantes." },
      {
        icon: "fa-solid fa-triangle-exclamation",
        label: "Cuidado:",
        text: "Consultar si tomás anticoagulantes o inmunosupresores.",
      },
    ],
  },
  {
    id: "melena",
    label: "Melena de León",
    activeTabClass: "border-cream bg-cream text-on-accent",
    factIconClass: "text-cream",
    latin: "Hericium erinaceus · Neurotrófico y comestible gourmet",
    title: "Melena de León, aliado del sistema nervioso",
    summary: (
      <>
        Combina una cocina delicada (textura fibrosa similar a frutos de mar) con{" "}
        <strong className="text-ink">hericenonas y erinacinas</strong>, compuestos estudiados por estimular el{" "}
        <strong className="text-ink">Factor de Crecimiento Nervioso (NGF)</strong>, la memoria y la salud digestiva.
      </>
    ),
    paper: {
      label: "Nutrients (2025) · Potencial neuroprotector de Hericium erinaceus",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12030463/",
    },
    facts: [
      { icon: "fa-solid fa-brain", label: "Bioactivos:", text: "Hericenonas, erinacinas y β-glucanos." },
      { icon: "fa-solid fa-utensils", label: "Uso dual:", text: "Exquisito a la plancha y en extracto." },
      { icon: "fa-solid fa-lightbulb", label: "Foco:", text: "Memoria, claridad mental y eje digestivo." },
      { icon: "fa-solid fa-tree", label: "Sustrato:", text: "Aserrín de maderas duras con alta humedad." },
    ],
  },
  {
    id: "shiitake",
    label: "Shiitake",
    activeTabClass: "border-amber bg-amber text-on-accent",
    factIconClass: "text-amber-light",
    latin: "Lentinula edodes · Gastronomía umami y salud cardiovascular",
    title: "Shiitake, intensidad umami y nutracéutica",
    summary: (
      <>
        Clásico de sabor profundo y carnoso, destaca por el <strong className="text-ink">lentinano</strong>{" "}
        (inmunomodulador), la <strong className="text-ink">eritadenina</strong> (perfil lipídico) y el{" "}
        <strong className="text-ink">ergosterol</strong> (precursor de vitamina D2). Debe consumirse siempre bien
        cocido.
      </>
    ),
    paper: {
      label: "Int J Mol Sci (2022) · Polisacáridos inmunomoduladores de Lentinula edodes",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9409024/",
    },
    facts: [
      { icon: "fa-solid fa-shield-heart", label: "Bioactivos:", text: "Lentinano, eritadenina y ergosterol (vit. D2)." },
      { icon: "fa-solid fa-bowl-food", label: "En cocina:", text: "Salteados, caldos intensos y conserva en oliva." },
      { icon: "fa-solid fa-fire-burner", label: "Regla clave:", text: "Cocinar siempre +10 min (nunca crudo)." },
      { icon: "fa-solid fa-seedling", label: "Minerales:", text: "Selenio, cobre, zinc y fibra prebiótica." },
    ],
  },
  {
    id: "gris",
    label: "Gírgola Gris",
    activeTabClass: "border-moss bg-moss text-on-accent",
    factIconClass: "text-moss-light",
    latin: "Pleurotus ostreatus · Seta ostra clásica y proteína vegetal",
    title: "Gírgola Gris, versátil, nutritiva y sustentable",
    summary: (
      <>
        Insignia de la fungicultura agroecológica argentina (CONICET/INTA): aporta{" "}
        <strong className="text-ink">20–30% de proteína en peso seco</strong>, bajo sodio,{" "}
        <strong className="text-ink">pleurán</strong> y antioxidantes. Su carne tierna se luce en milanesas, pastas y
        conservas.
      </>
    ),
    paper: {
      label: "Nutrients (2020) · Revisión clínica de Pleurotus ostreatus",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7230384/",
    },
    facts: [
      { icon: "fa-solid fa-dumbbell", label: "Nutrición:", text: "20–30% proteína (peso seco) y bajo sodio." },
      { icon: "fa-solid fa-lungs", label: "Bioactivos:", text: "Pleurán (β-glucano) y ergotioneína." },
      { icon: "fa-solid fa-temperature-low", label: "Clima:", text: "Templado-fresco (14–22 °C) sobre paja." },
      { icon: "fa-solid fa-leaf", label: "Impacto:", text: "Alta eficiencia aprovechando residuos locales." },
    ],
  },
  {
    id: "rosada",
    label: "Gírgola Rosada",
    activeTabClass: "border-rosada bg-rosada text-on-accent",
    factIconClass: "text-rosada",
    latin: "Pleurotus djamor · Especie cálida rica en antioxidantes",
    title: "Gírgola Rosada, color coral y sabor crocante",
    summary: (
      <>
        Pariente subtropical de rápido crecimiento (22–28 °C), rica en{" "}
        <strong className="text-ink">proteínas (25–30% peso seco)</strong> y{" "}
        <strong className="text-ink">antioxidantes fenólicos</strong>. Dorada a fuego fuerte logra bordes crocantes y
        suaves notas ahumadas.
      </>
    ),
    paper: {
      label: "Scientific Reports (2025) · Potencial terapéutico de Pleurotus djamor",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12122881/",
    },
    facts: [
      { icon: "fa-solid fa-wand-magic-sparkles", label: "Antioxidantes:", text: "Alta densidad de fenoles y flavonoides." },
      { icon: "fa-solid fa-sun", label: "Clima cálido:", text: "Fructifica rápido entre 22 y 28 °C." },
      { icon: "fa-solid fa-fire", label: "En la sartén:", text: "Bordes crocantes con notas ahumadas." },
      { icon: "fa-solid fa-clock", label: "Frescura:", text: "Ideal consumir pronto o conservar en oliva." },
    ],
  },
];
