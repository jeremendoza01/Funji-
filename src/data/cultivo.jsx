export const CULTIVO_STEPS = [
  {
    icon: "fa-solid fa-microscope",
    title: "Cepa pura y semilla",
    desc: (
      <>
        Aislamos y mantenemos cepas viables en ambiente estéril para inocular granos esterilizados (trigo, mijo o
        centeno) y obtener <em>spawn</em> (micelio activo).
      </>
    ),
  },
  {
    icon: "fa-solid fa-wheat-awn",
    title: "Sustrato vegetal",
    desc: "Preparamos subproductos lignocelulósicos —paja de cereales, viruta o aserrín de maderas duras— hidratados al 60–65% para darle agua y nutrientes al micelio.",
  },
  {
    icon: "fa-solid fa-temperature-high",
    title: "Tratamiento térmico",
    desc: (
      <>
        Pasteurizamos (65–75 °C para <em>Pleurotus</em>) o esterilizamos en autoclave (121 °C para bloques suplementados
        de Reishi, Melena y Shiitake) sin fungicidas.
      </>
    ),
  },
  {
    icon: "fa-solid fa-clock-rotate-left",
    title: "Incubación",
    desc: "Sembramos el micelio en cámara limpia y lo dejamos colonizar en oscuridad a 22–26 °C durante 2 a 6 semanas hasta cubrir por completo el bloque.",
  },
  {
    icon: "fa-solid fa-cloud-rain",
    title: "Fructificación",
    desc: "Activamos la brotación con microclima controlado: 80–95% de humedad relativa, aire fresco constante (control de CO₂), luz difusa y cosecha manual a punto.",
  },
];

export const CULTIVO_SPECS = [
  {
    name: "Reishi",
    latin: "Ganoderma lucidum",
    substrate: "Aserrín de maderas duras suplementado",
    temp: "22 – 28 °C",
    humidity: "85 – 95%",
    cycle: "60 – 90 días",
    destination: "Doble extracto adaptógeno",
  },
  {
    name: "Melena de León",
    latin: "Hericium erinaceus",
    substrate: "Aserrín de latifoliadas + salvado",
    temp: "16 – 22 °C",
    humidity: "85 – 95%",
    cycle: "30 – 45 días",
    destination: "Gourmet y extracto funcional",
  },
  {
    name: "Shiitake",
    latin: "Lentinula edodes",
    substrate: "Troncos o bloques de madera dura",
    temp: "14 – 20 °C",
    humidity: "80 – 90%",
    cycle: "60 – 90 días",
    destination: "Gourmet umami y conservas",
  },
  {
    name: "Gírgola Gris",
    latin: "Pleurotus ostreatus",
    substrate: "Paja de trigo o viruta pasteurizada",
    temp: "14 – 22 °C",
    humidity: "80 – 90%",
    cycle: "21 – 30 días",
    destination: "Fresco de estación y conservas",
  },
  {
    name: "Gírgola Rosada",
    latin: "Pleurotus djamor",
    substrate: "Paja de cereales / residuos agrícolas",
    temp: "22 – 28 °C",
    humidity: "85 – 95%",
    cycle: "15 – 25 días",
    destination: "Fresco cálido y conservas",
  },
];

export const KITCHEN_TIPS = [
  {
    icon: "fa-solid fa-droplet-slash",
    title: "No los laves bajo la canilla",
    desc: "Los hongos son porosos y absorben agua rápido, perdiendo sabor y textura. Limpialos en seco con un paño húmedo o cepillo suave.",
  },
  {
    icon: "fa-solid fa-fire-burner",
    title: "Siempre bien cocidos",
    desc: (
      <>
        El calor rompe la <strong className="text-ink">quitina</strong> celular, hace digeribles sus proteínas y
        β-glucanos, y garantiza el consumo seguro del Shiitake.
      </>
    ),
  },
  {
    icon: "fa-solid fa-box-archive",
    title: "Guardalos en papel",
    desc: "En la heladera duran de 3 a 5 días dentro de una bolsa de papel madera (no en plástico cerrado) para evitar humedad excesiva.",
  },
];
