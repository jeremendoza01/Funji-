export const SPECIES_LIST = [
  {
    id: "reishi",
    label: "Reishi",
    activeTabClass: "border-reishi bg-reishi text-white",
    factIconClass: "text-reishi",
    latin: "Ganoderma lucidum · Adaptógeno e inmunomodulador",
    title: "Reishi, el hongo de la longevidad",
    paragraphs: [
      <>
        Conocido como <em>Lingzhi</em> en la fitoterapia oriental, el <strong className="text-ink">Reishi</strong> es un
        hongo políporo de textura leñosa y sabor amargo: no se consume en cocina, sino en{" "}
        <strong className="text-ink">extractos concentrados</strong>. Su eficacia está respaldada por dos grandes
        familias bioactivas: los <strong className="text-ink">polisacáridos β-(1→3)/(1→6)-glucanos</strong> (que
        interactúan con receptores inmunitarios como Dectin-1 en macrófagos y células NK) y los{" "}
        <strong className="text-ink">triterpenos (ácidos ganodéricos)</strong>, responsables de su perfil
        antiinflamatorio y hepatoprotector.
      </>,
      <>
        La evidencia clínica y preclínica destaca su rol como <strong className="text-ink">inmunomodulador</strong>{" "}
        (equilibra las defensas sin hiperestimularlas), <strong className="text-ink">adaptógeno</strong> frente al
        estrés crónico y el descanso nocturno, antioxidante y apoyo metabólico. En oncología integrativa (documentado en
        los resúmenes PDQ del Instituto Nacional del Cáncer), suele investigarse como complemento para la calidad de
        vida, siempre bajo supervisión médica.
      </>,
    ],
    facts: [
      {
        icon: "fa-solid fa-atom",
        label: "Compuestos clave:",
        text: "β-glucanos (ganoderán) y ácidos ganodéricos.",
      },
      {
        icon: "fa-solid fa-droplet",
        label: "Cómo se toma:",
        text: "Doble extracto hidroalcohólico (gotero 60 ml).",
      },
      {
        icon: "fa-solid fa-moon",
        label: "Foco funcional:",
        text: "Inmunidad, manejo del estrés, descanso y protección antioxidante.",
      },
      {
        icon: "fa-solid fa-triangle-exclamation",
        label: "Precaución:",
        text: "Consultar con médico si tomás anticoagulantes o inmunosupresores.",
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
    paragraphs: [
      <>
        De inconfundible apariencia blanca y cascada de espinas suaves,{" "}
        <strong className="text-ink">
          <em>Hericium erinaceus</em>
        </strong>{" "}
        combina una gastronomía delicada —su textura fibrosa y sabor suave recuerdan a frutos de mar al saltearlo— con
        una química única en el reino fungi. Contiene dos grupos de compuestos de bajo peso molecular capaces de
        atravesar la barrera hematoencefálica: <strong className="text-ink">hericenonas</strong> (en el cuerpo
        fructífero) y <strong className="text-ink">erinacinas</strong> (en el micelio).
      </>,
      <>
        Estudios experimentales y ensayos clínicos en adultos con deterioro cognitivo leve muestran que estos
        metabolitos estimulan la síntesis del <strong className="text-ink">Factor de Crecimiento Nervioso (NGF)</strong>,
        apoyando la neuroplasticidad, la memoria y la concentración. Además, sus polisacáridos se estudian por su acción
        protectora sobre la mucosa gástrica y el <strong className="text-ink">eje intestino-cerebro</strong>.
      </>,
    ],
    facts: [
      {
        icon: "fa-solid fa-brain",
        label: "Compuestos clave:",
        text: "Hericenonas, erinacinas y polisacáridos β-glucanos.",
      },
      {
        icon: "fa-solid fa-utensils",
        label: "Uso dual:",
        text: "Exquisito en cocina (a la plancha o manteca) y en extracto funcional.",
      },
      {
        icon: "fa-solid fa-lightbulb",
        label: "Foco funcional:",
        text: "Claridad mental, memoria, salud digestiva y sistema nervioso.",
      },
      {
        icon: "fa-solid fa-tree",
        label: "Cultivo:",
        text: "Crece sobre aserrín de maderas duras suplementado con alta humedad.",
      },
    ],
  },
  {
    id: "shiitake",
    label: "Shiitake",
    activeTabClass: "border-amber bg-amber text-on-accent",
    factIconClass: "text-amber-light",
    latin: "Lentinula edodes · Gastronomía umami y salud cardiovascular",
    title: "Shiitake, intensidad culinaria y nutracéutica",
    paragraphs: [
      <>
        Es la segunda seta más cultivada del planeta y un pilar de la cocina asiática gracias a su profundo sabor{" "}
        <strong className="text-ink">umami</strong> (rico en glutamatos y guanilato naturales). En nutrición funcional
        sobresale por el <strong className="text-ink">lentinano</strong>, un β-glucano de alto peso molecular
        ampliamente estudiado por su modulación de linfocitos T y células <em>natural killer</em>, aprobado en Japón como
        coadyuvante inmunológico en ámbito hospitalario.
      </>,
      <>
        Además contiene <strong className="text-ink">eritadenina</strong> —un compuesto estudiado científicamente por
        favorecer el metabolismo del colesterol plasmático— junto a cobre, selenio, zinc, vitaminas del complejo B y{" "}
        <strong className="text-ink">ergosterol</strong>, que al exponerse a luz UV se convierte en{" "}
        <strong className="text-ink">vitamina D2</strong> biodisponible.{" "}
        <strong className="text-ink">Dato de seguridad:</strong> debe consumirse siempre bien cocido (nunca crudo), ya
        que el lentinano termolábil puede provocar una reacción cutánea pasajera en personas sensibles.
      </>,
    ],
    facts: [
      {
        icon: "fa-solid fa-shield-heart",
        label: "Compuestos clave:",
        text: "Lentinano (β-glucano), eritadenina y ergosterol (precursor vit. D2).",
      },
      {
        icon: "fa-solid fa-bowl-food",
        label: "En cocina:",
        text: "Salteados, risottos, caldos intensos y nuestra conserva en aceite de oliva.",
      },
      {
        icon: "fa-solid fa-fire-burner",
        label: "Regla clave:",
        text: "Cocinar siempre por completo (más de 10 min) para liberar sabor y evitar sensibilidad.",
      },
      {
        icon: "fa-solid fa-seedling",
        label: "Minerales:",
        text: "Fuente destacada de selenio, cobre, zinc y fibra prebiótica.",
      },
    ],
  },
  {
    id: "gris",
    label: "Gírgola Gris",
    activeTabClass: "border-moss bg-moss text-on-accent",
    factIconClass: "text-moss-light",
    latin: "Pleurotus ostreatus · Seta ostra clásica y proteína vegetal",
    title: "Gírgola Gris, versátil, nutritiva y sustentable",
    paragraphs: [
      <>
        La <strong className="text-ink">gírgola gris u ostra</strong> es la especie insignia de la fungicultura
        agroecológica argentina, respaldada por décadas de investigación del{" "}
        <strong className="text-ink">CONICET y el INTA</strong>. Aporta entre un{" "}
        <strong className="text-ink">20% y 30% de proteína en base seca</strong> con buena digestibilidad, muy bajo
        sodio, fibra dietética, hierro, potasio, fósforo y vitaminas del complejo B (B1, B2, B3 y B5).
      </>,
      <>
        Desde el punto de vista funcional destaca por el <strong className="text-ink">pleurán</strong> (un
        β-(1→3)/(1→6)-glucano evaluado en ensayos clínicos por su apoyo frente a infecciones respiratorias recurrentes),
        el antioxidante <strong className="text-ink">ergotioneína</strong> y trazas naturales de{" "}
        <strong className="text-ink">lovastatina</strong>, asociadas al equilibrio lipídico. Su carne tierna absorbe
        especias de maravilla y es base de milanesas, pastas, tacos y conservas.
      </>,
    ],
    facts: [
      {
        icon: "fa-solid fa-dumbbell",
        label: "Perfil nutricional:",
        text: "20–30% proteína (peso seco), fibra prebiótica y muy bajo sodio.",
      },
      {
        icon: "fa-solid fa-lungs",
        label: "Compuestos clave:",
        text: "Pleurán (β-glucano), ergotioneína y trazas de lovastatina natural.",
      },
      {
        icon: "fa-solid fa-temperature-low",
        label: "Fructificación:",
        text: "Clima templado-fresco (14–22 °C) sobre paja o viruta pasteurizada.",
      },
      {
        icon: "fa-solid fa-leaf",
        label: "Huella ambiental:",
        text: "Alta eficiencia biológica aprovechando residuos vegetales locales.",
      },
    ],
  },
  {
    id: "rosada",
    label: "Gírgola Rosada",
    activeTabClass: "border-rosada bg-rosada text-on-accent",
    factIconClass: "text-rosada",
    latin: "Pleurotus djamor · Especie neotropical rica en antioxidantes",
    title: "Gírgola Rosada, color coral y sabor crocante",
    paragraphs: [
      <>
        Pariente subtropical de la gírgola ostra,{" "}
        <strong className="text-ink">
          <em>Pleurotus djamor</em>
        </strong>{" "}
        sorprende por su intenso color coral-salmón y su asombrosa velocidad de colonización en climas cálidos (22–28
        °C). Estudios bromatológicos confirman su aporte de{" "}
        <strong className="text-ink">25% a 30% de proteínas sobre base seca</strong> —incluyendo aminoácidos esenciales
        como triptófano y fenilalanina—, fibra prebiótica y bajo tenor graso con predominio de ácidos grasos insaturados
        (oleico y linoleico).
      </>,
      <>
        Investigaciones fitoquímicas resaltan su elevada <strong className="text-ink">capacidad antioxidante</strong>{" "}
        gracias a compuestos fenólicos, flavonoides y fitoesteroles. Aunque al cocinarse su color rosado se suaviza a un
        dorado cálido, desarrolla una <strong className="text-ink">textura firme y crocante</strong> con notas ahumadas
        que muchos eligen como alternativa vegetal al panceta.
      </>,
    ],
    facts: [
      {
        icon: "fa-solid fa-wand-magic-sparkles",
        label: "Capacidad antioxidante:",
        text: "Alta concentración de fenoles, flavonoides y fitoesteroles.",
      },
      {
        icon: "fa-solid fa-sun",
        label: "Clima cálido:",
        text: "Coloniza y fructifica rápido entre 22 y 28 °C con 85–95% de humedad.",
      },
      {
        icon: "fa-solid fa-fire",
        label: "En la sartén:",
        text: "Dorada a fuego fuerte logra bordes crocantes y notas ligeramente ahumadas.",
      },
      {
        icon: "fa-solid fa-clock",
        label: "Frescura:",
        text: "Especie delicada; ideal consumir pronto o conservar en aceite de oliva.",
      },
    ],
  },
];
