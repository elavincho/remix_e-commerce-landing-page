export type Language = 'es' | 'en';
export type FinishId = 'sage' | 'basalt' | 'glacier';

export interface ShowcaseStageCopy {
  alt: string;
  title: string;
  sub: string;
}

export interface TranslationContent {
  meta: {
    description: string;
  };
  nav: {
    brandAria: string;
    primaryAria: string;
    showcase: string;
    specs: string;
    langAria: string;
    themeAria: string;
    themeTitle: string;
    bagAria: string;
  };
  hero: {
    title: string;
    sub: string;
    shopCta: string;
    exploreCta: string;
    imgAlt: string;
    swatchesAria: string;
    finishAria: (name: string) => string;
  };
  finishes: Record<FinishId, string>;
  showcase: {
    dotsAria: string;
    angleAria: (index: number) => string;
    stages: ShowcaseStageCopy[];
  };
  thermal: {
    hotAlt: string;
    coldAlt: string;
    sliderAria: string;
    title: string;
    sub: string;
    tablistAria: string;
    coldTab: string;
    hotTab: string;
    coldLabel: string;
    hotLabel: string;
  };
  craft: {
    title: string;
    lidAlt: string;
    lidTitle: string;
    lidSub: string;
    coatAlt: string;
    coatTitle: string;
    coatSub: string;
    specsTitle: string;
    specsSub: string;
    specsBadge: string;
  };
  order: {
    previewAlt: string;
    title: string;
    finishLabel: string;
    capacityLabel: string;
    insulationKey: string;
    insulationVal: string;
    steelKey: string;
    steelVal: string;
    warrantyKey: string;
    warrantyVal: string;
    addToBag: (price: number) => string;
  };
  footer: {
    tag: string;
  };
  drawer: {
    title: string;
    closeAria: string;
    emptyText: string;
    emptyCta: string;
    decreaseAria: string;
    increaseAria: string;
    total: string;
    checkout: string;
    confirmed: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  es: {
    meta: {
      description:
        'Página interactiva de Material Flask con contornos alpinos en WebGL, galería inmersiva, comparador térmico y configurador de acabados.',
    },
    nav: {
      brandAria: 'Inicio de Material Flask',
      primaryAria: 'Navegación principal',
      showcase: 'Galería',
      specs: 'Detalles',
      langAria: 'Seleccionar idioma',
      themeAria: 'Cambiar tema de color',
      themeTitle: 'Cambiar entre tema claro y oscuro',
      bagAria: 'Abrir bolsa de pedido',
    },
    hero: {
      title: 'Diseñada para la altura.',
      sub: 'Una botella resistente de acero inoxidable pensada para largas jornadas en la montaña y tus traslados diarios, manteniendo tus bebidas frías o calientes sin condensación.',
      shopCta: 'Comprar',
      exploreCta: 'Explorar',
      imgAlt:
        'Material Flask de 950 ml en acabado verde salvia mate con tapa negra de flujo rápido',
      swatchesAria: 'Seleccionar acabado de la botella',
      finishAria: (name: string) => `Acabado ${name}`,
    },
    finishes: {
      sage: 'Salvia Alpina',
      basalt: 'Negro Basalto',
      glacier: 'Plata Glaciar',
    },
    showcase: {
      dotsAria: 'Ángulos de la galería',
      angleAria: (index: number) => `Ángulo ${index + 1}`,
      stages: [
        {
          alt: 'Material Flask sobre pizarra de basalto oscuro pulido en un estudio arquitectónico',
          title: 'Salvia Alpina Mate',
          sub: 'Acero inoxidable 18/8 con recubrimiento en polvo',
        },
        {
          alt: 'Material Flask sobre una mesa de cedro soleada junto a un río de montaña cristalino',
          title: 'Hecha para el exterior',
          sub: 'Cero condensación desde senderos matutinos hasta orillas soleadas',
        },
        {
          alt: 'Material Flask apoyada sobre una roca de granito iluminada por el sol frente a praderas alpinas',
          title: 'Cuello de acero mecanizado',
          sub: 'Tapa hermética antiderrames hecha para resistir impactos',
        },
        {
          alt: 'Material Flask en un muelle de piedra junto al lago al atardecer frente a aguas tranquilas',
          title: 'Para todo el día',
          sub: 'Diseñada para acompañarte de la cumbre al campamento nocturno',
        },
      ],
    },
    thermal: {
      hotAlt: 'Material Flask bajo la cálida luz del amanecer alpino',
      coldAlt:
        'Material Flask seca sobre una cornisa alpina cubierta de escarcha bajo cero',
      sliderAria: 'Comparar aislamiento térmico frío y calor',
      title: 'Helada o bien caliente.',
      sub: 'El acero de doble pared gruesa mantiene el agua helada por 24 horas y el café caliente por 12, mientras el exterior permanece completamente seco.',
      tablistAria: 'Rendimiento térmico',
      coldTab: '24h Frío',
      hotTab: '12h Calor',
      coldLabel: 'Retención de frío',
      hotLabel: 'Retención de calor',
    },
    craft: {
      title: 'Diseñada para durar.',
      lidAlt:
        'Primer plano de tapa negra roscada de flujo rápido y cuello de acero cepillado',
      lidTitle: 'Tapa hermética',
      lidSub: 'Sellado de doble rosca con asa de transporte integrada',
      coatAlt:
        'Acabado mate verde salvia con recubrimiento en polvo sobre madera de sendero al sol',
      coatTitle: 'Recubrimiento en polvo',
      coatSub: 'Agarre mate táctil que no resbala incluso mojado',
      specsTitle: '950 ml',
      specsSub: '520 g de peso en vacío',
      specsBadge: 'Acero 18/8',
    },
    order: {
      previewAlt: 'Vista previa en tres cuartos de Material Flask configurada',
      title: 'Material Flask',
      finishLabel: 'Acabado',
      capacityLabel: 'Capacidad',
      insulationKey: 'Aislamiento',
      insulationVal: '24h frío, 12h calor',
      steelKey: 'Acero',
      steelVal: 'Doble pared 18/8 grado profesional',
      warrantyKey: 'Garantía',
      warrantyVal: 'Reemplazo de por vida',
      addToBag: (price: number) => `Agregar a la bolsa - $${price}`,
    },
    footer: {
      tag: 'Diseñada para la altura.',
    },
    drawer: {
      title: 'Bolsa',
      closeAria: 'Cerrar bolsa',
      emptyText: 'Tu bolsa está vacía.',
      emptyCta: 'Elegir botella',
      decreaseAria: 'Disminuir cantidad',
      increaseAria: 'Aumentar cantidad',
      total: 'Total',
      checkout: 'Finalizar compra',
      confirmed: 'Pedido confirmado',
    },
  },
  en: {
    meta: {
      description:
        'Interactive product landing page for Material Flask featuring WebGL alpine contours, pinned 4K angle showcase, thermal comparison slider, and finish configurator.',
    },
    nav: {
      brandAria: 'Material Flask Home',
      primaryAria: 'Primary',
      showcase: 'Showcase',
      specs: 'Specs',
      langAria: 'Select language',
      themeAria: 'Toggle color theme',
      themeTitle: 'Switch light or dark theme',
      bagAria: 'Open order bag',
    },
    hero: {
      title: 'Built for altitude.',
      sub: 'A sturdy stainless steel bottle made for long trail days and everyday commutes, keeping drinks cold or steaming without ever sweating in your bag.',
      shopCta: 'Shop Flask',
      exploreCta: 'Explore',
      imgAlt:
        'Material Flask 950 ml in matte olive-sage green powder coat with black chug lid',
      swatchesAria: 'Select flask finish',
      finishAria: (name: string) => `${name} finish`,
    },
    finishes: {
      sage: 'Alpine Sage',
      basalt: 'Basalt Black',
      glacier: 'Glacier Silver',
    },
    showcase: {
      dotsAria: 'Showcase angles',
      angleAria: (index: number) => `Angle ${index + 1}`,
      stages: [
        {
          alt: 'Material Flask standing on honed dark basalt slate in an architectural studio',
          title: 'Alpine Sage Matte',
          sub: 'Powder-coated 18/8 stainless steel',
        },
        {
          alt: 'Material Flask on a sunlit cedar picnic table beside a clear mountain river',
          title: 'Made for the Outside',
          sub: 'Zero condensation from morning trails to sunny riverbanks',
        },
        {
          alt: 'Material Flask resting on a sunlit granite boulder overlooking golden alpine meadows',
          title: 'Machined Steel Collar',
          sub: 'Leakproof chug lid built to take a knock',
        },
        {
          alt: 'Material Flask on a stone lakeside dock at dusk overlooking calm alpine water',
          title: 'All-Day Carry',
          sub: 'Built to go from sunny ridge hikes to quiet evening camp',
        },
      ],
    },
    thermal: {
      hotAlt: 'Material Flask in warm alpine sunrise light',
      coldAlt:
        'Material Flask dry on frost-covered alpine ledge in sub-zero air',
      sliderAria: 'Compare cold and hot insulation',
      title: 'Icy cold or piping hot.',
      sub: 'Thick double-wall steel keeps water icy for 24 hours and morning coffee steaming for 12, while the outside stays completely dry.',
      tablistAria: 'Thermal performance',
      coldTab: '24h Cold',
      hotTab: '12h Hot',
      coldLabel: 'Cold retention',
      hotLabel: 'Heat retention',
    },
    craft: {
      title: 'Engineered to endure.',
      lidAlt: 'Close-up of threaded black chug cap and brushed steel neck',
      lidTitle: 'Leakproof Chug Lid',
      lidSub: 'Dual-threaded seal with integrated carry loop',
      coatAlt:
        'Matte olive-sage green powder coat resting on sunlit trail timber',
      coatTitle: 'Powder Coat',
      coatSub: 'Tactile matte grip that never slips wet',
      specsTitle: '950 ml',
      specsSub: '520 g empty weight',
      specsBadge: '18/8 Steel',
    },
    order: {
      previewAlt: 'Configured Material Flask three-quarter preview',
      title: 'Material Flask',
      finishLabel: 'Finish',
      capacityLabel: 'Capacity',
      insulationKey: 'Insulation',
      insulationVal: '24h cold, 12h hot',
      steelKey: 'Steel',
      steelVal: '18/8 pro-grade double wall',
      warrantyKey: 'Warranty',
      warrantyVal: 'Lifetime replacement',
      addToBag: (price: number) => `Add to Bag - $${price}`,
    },
    footer: {
      tag: 'Built for altitude.',
    },
    drawer: {
      title: 'Bag',
      closeAria: 'Close bag',
      emptyText: 'Your bag is empty.',
      emptyCta: 'Select Flask',
      decreaseAria: 'Decrease quantity',
      increaseAria: 'Increase quantity',
      total: 'Total',
      checkout: 'Checkout',
      confirmed: 'Order Confirmed',
    },
  },
};
