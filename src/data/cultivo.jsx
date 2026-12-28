export const CULTIVO_STEPS = [
  {
    icon: "fa-solid fa-microscope",
    title: "Cepa y semilla",
    desc: (
      <>
        Inoculamos granos estériles con cepa pura para obtener <em>spawn</em> (micelio activo).
      </>
    ),
  },
  {
    icon: "fa-solid fa-wheat-awn",
    title: "Sustrato vegetal",
    desc: "Hidratamos paja, viruta o aserrín de madera dura al 60–65% como nutriente limpio.",
  },
  {
    icon: "fa-solid fa-temperature-high",
    title: "Tratamiento térmico",
    desc: "Pasteurizamos o esterilizamos en autoclave (121 °C), sin fungicidas ni químicos.",
  },
  {
    icon: "fa-solid fa-clock-rotate-left",
    title: "Incubación",
    desc: "El micelio coloniza cada bloque en oscuridad (22–26 °C) durante 2 a 6 semanas.",
  },
  {
    icon: "fa-solid fa-cloud-rain",
    title: "Fructificación",
    desc: "80–95% de humedad, aire fresco, luz difusa y cosecha manual en su punto justo.",
  },
];

export const CULTIVO_SPECS = [
  {
    name: "Reishi",
    latin: "Ganoderma lucidum",
    substrate: "Aserrín de madera dura",
    temp: "22 – 28 °C",
    humidity: "85 – 95%",
    cycle: "60 – 90 días",
    destination: "Doble extracto",
  },
  {
    name: "Melena de León",
    latin: "Hericium erinaceus",
    substrate: "Madera dura + salvado",
    temp: "16 – 22 °C",
    humidity: "85 – 95%",
    cycle: "30 – 45 días",
    destination: "Gourmet y extracto",
  },
  {
    name: "Shiitake",
    latin: "Lentinula edodes",
    substrate: "Troncos o bloques",
    temp: "14 – 20 °C",
    humidity: "80 – 90%",
    cycle: "60 – 90 días",
    destination: "Gourmet y conservas",
  },
  {
    name: "Gírgola Gris",
    latin: "Pleurotus ostreatus",
    substrate: "Paja o viruta",
    temp: "14 – 22 °C",
    humidity: "80 – 90%",
    cycle: "21 – 30 días",
    destination: "Fresco y conservas",
  },
  {
    name: "Gírgola Rosada",
    latin: "Pleurotus djamor",
    substrate: "Paja de cereales",
    temp: "22 – 28 °C",
    humidity: "85 – 95%",
    cycle: "15 – 25 días",
    destination: "Fresco y conservas",
  },
];

export const KITCHEN_TIPS = [
  {
    icon: "fa-solid fa-droplet-slash",
    title: "No los laves bajo la canilla",
    desc: "Absorben agua y pierden sabor; limpialos en seco con un paño húmedo o cepillo suave.",
  },
  {
    icon: "fa-solid fa-fire-burner",
    title: "Siempre bien cocidos",
    desc: (
      <>
        El calor rompe la <strong className="text-ink">quitina</strong>, mejora la digestión y hace seguro el Shiitake.
      </>
    ),
  },
  {
    icon: "fa-solid fa-box-archive",
    title: "Guardalos en papel",
    desc: "Duran 3 a 5 días en heladera dentro de bolsa de papel madera (no plástico cerrado).",
  },
];
