export const especies = [
    {
        id: 0,
        code: "000",

        // Identificação
        name: "Tubarão-branco",
        scientificName: "Carcharodon carcharias",

        // Classificação
        order: "Lamniformes",
        family: "Lamnidae",
        class: "Chondrichthyes",

        // Conservação
        iucn: {
            status: "VU",
            label: "Vulnerável"
        },

        cms: {
            appendix: "Apêndice II"
        },

        // Características
        size: {
            maxLength: 6.1,      // metros
            maxWeight: 2268      // kg
        },

        speed: {
            max: 56,             // km/h
            note: "Em sprints curtas"
        },

        depth: {
            max: 1200,           // metros
            zone: "Zona mesopelágica"
        },

        lifespan: {
            average: 70          // anos
        },

        // Resumo
        overview:
            "O tubarão-branco é um dos maiores predadores marinhos existentes. Possui distribuição mundial, alta capacidade migratória e adaptações únicas que permitem manter temperatura corporal elevada mesmo em águas frias.",

        // Habitat
        habitat: {
            description:
                "Zonas costeiras e oceânicas temperadas e tropicais, prefere águas entre temperaturas de 12°C e 24°C.",

            environments: [
                "Zona costeira",
                "Águas tropicais",
                "Zona mesopelágica"
            ]
        },

        // Distribuição
        distribution: {
            description:
                "Distribuição cosmopolita, presente em todos os oceanos do mundo, especialmente em águas costeiras temperadas.",

            regions: [
                "Atlântico Norte",
                "Atlântico Sul",
                "Mediterrâneo",
                "Pacífico Norte",
                "Oceano Índico",
                "Austrália",
                "África do Sul"
            ]
        },

        // Alimentação
        diet: {
            description:
                "Predador de topo com alimentação variada conforme a região.",

            foods: [
                "Peixes ósseos",
                "Focas",
                "Leões-marinhos",
                "Golfinhos",
                "Tartarugas",
                "Aves marinhas"
            ]
        },

        // Reprodução
        reproduction: {
            type: "Vivíparo",
            gestation: "12 meses",
            offspring: "2–17",
            interval: "2–3 anos",
            maleMaturity: "9–10 anos",
            femaleMaturity: "14–33 anos"
        },

        // Curiosidades
        facts: [
            {
                title: "Mais quente que a água ao seu redor",
                description:
                    "O tubarão-branco é um dos poucos tubarões conhecidos como endotérmicos regionais, conseguindo manter partes do corpo mais quentes que a água ao redor. Essa adaptação permite que nade em águas frias e tenha maior velocidade e desempenho durante a caça."
            }
        ],

        factsCount: 25,

        // Galeria
        media: {
            images: [
                "assets/images/sharks/carcharodon_carcharias/gallery/01.webp",
                "assets/images/sharks/carcharodon_carcharias/gallery/02.webp",
                "assets/images/sharks/carcharodon_carcharias/gallery/03.webp",
                "assets/images/sharks/carcharodon_carcharias/gallery/04.webp",
                "assets/images/sharks/carcharodon_carcharias/gallery/05.webp"
            ],

            total: 365
        },

        // Arquivos
        imageCard: "assets/images/sharks/carcharodon_carcharias/card.jpg",
        imageMap: "../../assets/images/sharks/carcharodon_carcharias/map.png"
    },
{
    id: 1,
    code: "001",

    // Identificação
    name: "Tubarão-touro",
    scientificName: "Carcharias taurus",

    // Classificação
    order: "Lamniformes",
    family: "Carchariidae",
    class: "Chondrichthyes",

    // Conservação
    iucn: {
        status: "VU",
        label: "Vulnerável"
    },

    cms: {
        appendix: "Apêndice II"
    },

    // Características
    size: {
        maxLength: 4.3,      // metros (registro não confirmado)
        maxWeight: 232      // sem dado confiável no texto
    },

    speed: {
        max: 25,
        note: "Nadador lento, porém forte"
    },

    depth: {
        max: 232,            // metros
        zone: "Zona costeira e recifes"
    },

    lifespan: {
        average: 30          // anos em cativeiro; natureza 15–17 anos
    },

    teeth: {
        upper: "36–54",
        lower: "32–46"
    },

    // Resumo
    overview:
        "O tubarão-touro é um grande tubarão costeiro conhecido pelos dentes longos e pontiagudos, corpo robusto e comportamento social. Apesar de sua aparência ameaçadora, é uma espécie geralmente dócil e frequentemente mantida em aquários públicos.",

    // Habitat
    habitat: {
        description:
            "Habita águas costeiras tropicais e temperadas quentes, desde zonas rasas próximas à arrebentação até recifes e cavernas submarinas. Geralmente permanece próximo ao fundo, mas pode ocupar a meia-água.",

        environments: [
            "Zona costeira",
            "Recifes de coral",
            "Cavernas submarinas",
            "Canais rochosos",
            "Águas rasas"
        ]
    },

    // Distribuição
    distribution: {
        description:
            "Encontrado nos oceanos Atlântico, Índico e Pacífico ocidental, além do Mediterrâneo. Não possui registros confirmados no Pacífico central e oriental.",

        regions: [
            "Atlântico",
            "Oceano Índico",
            "Pacífico Ocidental",
            "Mediterrâneo",
            "África do Sul",
            "Austrália"
        ]
    },

    // Alimentação
    diet: {
        description:
            "Predador oportunista que se alimenta principalmente de peixes e diversos invertebrados marinhos.",

        foods: [
            "Peixes ósseos",
            "Peixes cartilaginosos",
            "Lulas",
            "Crustáceos",
            "Outros invertebrados"
        ]
    },

    // Reprodução
    reproduction: {
        type: "Ovovivíparo",
        gestation: "9–12 meses",
        offspring: "2 filhotes",
        interval: "2 anos",
        maleMaturity: "6–7 anos",
        femaleMaturity: "9–10 anos"
    },

    // Curiosidades
    facts: [
        {
            title: "Flutuabilidade usando ar no estômago",
            description:
                "O tubarão-touro consegue engolir ar e armazená-lo no estômago, permitindo alcançar flutuabilidade neutra e permanecer praticamente imóvel na meia-água."
        },
        {
            title: "Canibalismo intrauterino",
            description:
                "Durante o desenvolvimento embrionário, os filhotes maiores consomem ovos e outros embriões menores dentro do útero, resultando normalmente em apenas um filhote sobrevivente por útero."
        },
        {
            title: "Comportamento social",
            description:
                "Pode formar grupos de dezenas de indivíduos e apresenta comportamentos sociais complexos, incluindo cooperação durante alimentação e reprodução."
        }
    ],

    factsCount: 20,

    // Galeria
    media: {
        images: [
            "assets/images/sharks/carcharias_taurus/gallery/01.webp",
            "assets/images/sharks/carcharias_taurus/gallery/02.webp",
            "assets/images/sharks/carcharias_taurus/gallery/03.webp",
            "assets/images/sharks/carcharias_taurus/gallery/04.webp",
            "assets/images/sharks/carcharias_taurus/gallery/05.webp"
        ],

        total: 365
    },

    // Arquivos
    imageCard: "assets/images/sharks/carcharias_taurus/card.jpg",
    imageMap: "../../assets/images/sharks/carcharias_taurus/map.png",
    imageBanner: "banner.jpg"
}
];