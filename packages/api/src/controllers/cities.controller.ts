import { FastifyRequest, FastifyReply } from "fastify";

const cities = [
  { id: 1, name: "Madrid", country: "Spain", population: 3322416 },
  { id: 2, name: "Barcelona", country: "Spain", population: 1686208 },
  { id: 3, name: "Valencia", country: "Spain", population: 841169 },
  { id: 4, name: "Seville", country: "Spain", population: 686741 },
  { id: 5, name: "Bilbao", country: "Spain", population: 347342 },
  { id: 6, name: "Malaga", country: "Spain", population: 592346 },
  { id: 7, name: "Paris", country: "France", population: 2048472 },
  { id: 8, name: "London", country: "United Kingdom", population: 9800000 },
  { id: 9, name: "New York", country: "United States", population: 8478000 },
  { id: 10, name: "Tokyo", country: "Japan", population: 9878284 },
  { id: 11, name: "Berlin", country: "Germany", population: 3700000 },
  { id: 12, name: "Rome", country: "Italy", population: 2746984 },
  { id: 13, name: "Amsterdam", country: "Netherlands", population: 933680 },
  { id: 14, name: "Lisbon", country: "Portugal", population: 575739 },
  { id: 15, name: "Zurich", country: "Switzerland", population: 448664 },
  { id: 16, name: "Sydney", country: "Australia", population: 5557233 },
  { id: 17, name: "Toronto", country: "Canada", population: 2845621 },
  { id: 18, name: "Mexico City", country: "Mexico", population: 9209944 },
  { id: 19, name: "São Paulo", country: "Brazil", population: 11895578 },
  { id: 20, name: "Mumbai", country: "India", population: 12500000 },
];

const recommendations: Record<
  number,
  {
    restaurants: Array<{ name: string; rating: number; cuisine: string }>;
    bars: Array<{ name: string; rating: number; type: string }>;
    sightseeing: Array<{ name: string; description: string }>;
  }
> = {
  1: {
    restaurants: [
      { name: "DiverXO", rating: 4.8, cuisine: "Creative" },
      { name: "Sobrino de Botín", rating: 4.6, cuisine: "Spanish" },
      { name: "Casa Lucio", rating: 4.4, cuisine: "Spanish" },
      { name: "Punto MX", rating: 4.5, cuisine: "Mexican" },
      { name: "Ramón Freixa Madrid", rating: 4.7, cuisine: "Mediterranean" },
      { name: "La Bola Taberna", rating: 4.3, cuisine: "Spanish" },
      { name: "Casa Mono", rating: 4.4, cuisine: "Italian" },
      { name: "StreetXo", rating: 4.5, cuisine: "Asian Fusion" },
      { name: "Ten Con Ten", rating: 4.6, cuisine: "Mediterranean" },
      { name: "La Terraza del Casino", rating: 4.7, cuisine: "Creative" },
    ],
    bars: [
      { name: "Salmon Guru", rating: 4.7, type: "Cocktail Bar" },
      { name: "1862 Dry Bar", rating: 4.6, type: "Cocktail Bar" },
      { name: "The Passenger", rating: 4.5, type: "Cocktail Bar" },
      { name: "1862 Dry Bar", rating: 4.6, type: "Cocktail Bar" },
      { name: "La Venencia", rating: 4.4, type: "Sherry Bar" },
      { name: "Del Diego", rating: 4.5, type: "Cocktail Bar" },
      { name: "Museo Chicote", rating: 4.4, type: "Historic Bar" },
      { name: "1862 Dry Bar", rating: 4.5, type: "Cocktail Bar" },
      { name: "La Bodega de la Ardosa", rating: 4.4, type: "Wine Bar" },
      { name: "Toma Café", rating: 4.6, type: "Café/Bar" },
    ],
    sightseeing: [
      {
        name: "Prado Museum",
        description:
          "Renowned art museum featuring European art, 12th-20th-century works, plus Spanish masters like Goya and Velázquez.",
      },
      {
        name: "Royal Palace of Madrid",
        description:
          "18th-century, ridge-top palace for state occasions, with tours of rooms full of art and antiques.",
      },
      {
        name: "Retiro Park",
        description:
          "Large, 125-acre park with a boating lake, rose garden, and many sculptures, plus a glass palace.",
      },
      {
        name: "Plaza Mayor",
        description:
          "Grand 17th-century square with 237 balconies, now a major meeting point with cafes and restaurants.",
      },
      {
        name: "Santiago Bernabéu Stadium",
        description:
          "Home of Real Madrid FC, offering stadium tours including the field, dugout, and trophy room.",
      },
      {
        name: "Temple of Debod",
        description:
          "Ancient Egyptian temple, dismantled and rebuilt in Madrid's Parque del Oeste, with scenic city views.",
      },
      {
        name: "Gran Vía",
        description:
          "Bustling street known for grand early 20th-century architecture, shopping, and entertainment.",
      },
      {
        name: "Mercado de San Miguel",
        description:
          "Historic covered market with gourmet food stalls and tapas bars, popular for its lively atmosphere.",
      },
      {
        name: "Thyssen-Bornemisza Museum",
        description:
          "Major art museum with a vast collection from the 13th to 20th centuries, from Renaissance to Pop Art.",
      },
      {
        name: "Sobrino de Botín",
        description:
          "Historic restaurant from 1725, known for its roast suckling pig and lamb, and frequented by Hemingway.",
      },
    ],
  },
  2: {
    restaurants: [
      { name: "Disfrutar", rating: 4.9, cuisine: "Creative Mediterranean" },
      { name: "Lasarte", rating: 4.7, cuisine: "Contemporary" },
      { name: "Can Culleretes", rating: 4.4, cuisine: "Catalan" },
      { name: "Cal Pep", rating: 4.5, cuisine: "Tapas" },
      { name: "El Nacional", rating: 4.4, cuisine: "Multi-cuisine" },
    ],
    bars: [
      { name: "Paradiso", rating: 4.7, type: "Cocktail Bar" },
      { name: "Dr. Stravinsky", rating: 4.6, type: "Cocktail Bar" },
      { name: "Boadas", rating: 4.5, type: "Cocktail Bar" },
      { name: "El Xampanyet", rating: 4.5, type: "Cava/Spanish Bar" },
      { name: "Old Fashioned", rating: 4.4, type: "Cocktail Bar" },
    ],
    sightseeing: [
      {
        name: "Sagrada Família",
        description:
          "Basílica icónica de Gaudí, aún en construcción, con fachadas y vitrales espectaculares.",
      },
      {
        name: "Park Güell",
        description:
          "Parque modernista con mosaicos, arquitectura de cuento y vistas a la ciudad.",
      },
      {
        name: "Casa Batlló",
        description: "Obra maestra de Gaudí con fachada ondulante y colorida.",
      },
      {
        name: "La Rambla",
        description:
          "Paseo emblemático que conecta Plaza Catalunya con el puerto.",
      },
      {
        name: "Montjuïc",
        description: "Colina con castillo, fuentes mágicas, museos y jardines.",
      },
    ],
  },

  3: {
    restaurants: [
      { name: "Ricard Camarena", rating: 4.7, cuisine: "Contemporary" },
      { name: "El Poblet", rating: 4.6, cuisine: "Modern Spanish" },
      { name: "La Pepica", rating: 4.3, cuisine: "Rice/Paella" },
      { name: "Casa Montaña", rating: 4.5, cuisine: "Tapas" },
      {
        name: "Central Bar (Ricard Camarena)",
        rating: 4.4,
        cuisine: "Market/Spanish",
      },
    ],
    bars: [
      { name: "Café de las Horas", rating: 4.4, type: "Cocktail Bar" },
      { name: "Radio City", rating: 4.3, type: "Live Music/Bar" },
      { name: "Apotheke Valencia", rating: 4.5, type: "Speakeasy" },
      { name: "Ubik Café", rating: 4.3, type: "Book Café/Bar" },
      { name: "Hawaika", rating: 4.4, type: "Tiki Bar" },
    ],
    sightseeing: [
      {
        name: "Ciudad de las Artes y las Ciencias",
        description: "Complejo futurista con museos, ópera y acuario.",
      },
      {
        name: "Oceanogràfic",
        description:
          "El acuario más grande de Europa, con ecosistemas del mundo.",
      },
      {
        name: "La Lonja de la Seda",
        description: "Edificio gótico Patrimonio de la Humanidad.",
      },
      {
        name: "Jardín del Turia",
        description:
          "Jardín lineal en el antiguo cauce del río, ideal para pasear.",
      },
      {
        name: "Mercado Central",
        description: "Mercado modernista con productos locales y delicatessen.",
      },
    ],
  },

  4: {
    restaurants: [
      { name: "El Rinconcillo", rating: 4.4, cuisine: "Andalusian/Tapas" },
      { name: "Eslava", rating: 4.6, cuisine: "Modern Tapas" },
      { name: "Abantal", rating: 4.6, cuisine: "Contemporary" },
      { name: "La Brunilda", rating: 4.5, cuisine: "Tapas" },
      { name: "La Azotea", rating: 4.4, cuisine: "Spanish" },
    ],
    bars: [
      { name: "El Garlochi", rating: 4.4, type: "Themed Cocktail Bar" },
      { name: "The Second Room", rating: 4.4, type: "Cocktail Bar" },
      { name: "Terraza Hotel Doña María", rating: 4.4, type: "Rooftop Bar" },
      { name: "La Carbonería", rating: 4.3, type: "Flamenco/Bar" },
      { name: "Premier Gin & Cocktail", rating: 4.5, type: "Cocktail Bar" },
    ],
    sightseeing: [
      {
        name: "Real Alcázar",
        description: "Palacio mudéjar y jardines exuberantes.",
      },
      {
        name: "Catedral y Giralda",
        description:
          "Catedral gótica con torre emblemática para vistas panorámicas.",
      },
      {
        name: "Plaza de España",
        description: "Plaza monumental con azulejos y canal.",
      },
      {
        name: "Metropol Parasol",
        description: "Estructura de madera con mirador urbano.",
      },
      {
        name: "Barrio de Santa Cruz",
        description: "Calles estrechas, patios y encanto histórico.",
      },
    ],
  },

  5: {
    restaurants: [
      { name: "Azurmendi", rating: 4.8, cuisine: "Basque/Contemporary" },
      { name: "Nerua Guggenheim", rating: 4.6, cuisine: "Basque/Contemporary" },
      { name: "MINA", rating: 4.6, cuisine: "Creative Basque" },
      { name: "La Viña del Ensanche", rating: 4.5, cuisine: "Tapas/Basque" },
      { name: "Bistró Guggenheim Bilbao", rating: 4.4, cuisine: "Modern" },
    ],
    bars: [
      { name: "Café Bar Bilbao", rating: 4.4, type: "Traditional Bar" },
      { name: "El Globo", rating: 4.5, type: "Pintxos Bar" },
      { name: "Residence", rating: 4.5, type: "Whisky/Beer Bar" },
      { name: "Kubrick Bar", rating: 4.3, type: "Cocktail/Indie Bar" },
      { name: "Taberna de los Mundos", rating: 4.3, type: "Casual Bar" },
    ],
    sightseeing: [
      {
        name: "Museo Guggenheim",
        description: "Icono arquitectónico de Gehry con arte contemporáneo.",
      },
      {
        name: "Casco Viejo",
        description: "Siete Calles históricas con bares de pintxos.",
      },
      { name: "Zubizuri", description: "Puente peatonal curvo de Calatrava." },
      {
        name: "Azkuna Zentroa",
        description: "Centro cultural en antigua alhóndiga.",
      },
      {
        name: "Funicular de Artxanda",
        description: "Vistas de Bilbao desde el monte.",
      },
    ],
  },

  6: {
    restaurants: [
      { name: "José Carlos García", rating: 4.6, cuisine: "Contemporary" },
      { name: "El Pimpi", rating: 4.4, cuisine: "Andalusian" },
      { name: "Mesón Mariano", rating: 4.4, cuisine: "Traditional Spanish" },
      { name: "KGB Málaga", rating: 4.4, cuisine: "Creative Tapas" },
      { name: "El Tintero", rating: 4.3, cuisine: "Seafood" },
    ],
    bars: [
      {
        name: "Antigua Casa de Guardia",
        rating: 4.4,
        type: "Wine/ Vermouth Bar",
      },
      { name: "The Pharmacy", rating: 4.5, type: "Speakeasy" },
      { name: "La Tranca", rating: 4.5, type: "Tapas/Bar" },
      { name: "La Terraza de Valeria", rating: 4.4, type: "Rooftop Bar" },
      { name: "ZZ Pub", rating: 4.3, type: "Live Music Bar" },
    ],
    sightseeing: [
      {
        name: "Alcazaba",
        description: "Fortaleza palaciega de época musulmana.",
      },
      {
        name: "Castillo de Gibralfaro",
        description: "Restos de castillo con vistas a la bahía.",
      },
      {
        name: "Museo Picasso Málaga",
        description: "Obras del artista nacido en la ciudad.",
      },
      {
        name: "Catedral de Málaga",
        description: "Renacentista, apodada 'La Manquita'.",
      },
      {
        name: "Muelle Uno",
        description: "Paseo marítimo con tiendas y restaurantes.",
      },
    ],
  },

  7: {
    restaurants: [
      { name: "Le Comptoir du Relais", rating: 4.5, cuisine: "Bistro French" },
      { name: "Septime", rating: 4.7, cuisine: "Contemporary" },
      { name: "Bistrot Paul Bert", rating: 4.5, cuisine: "Bistro" },
      { name: "Breizh Café", rating: 4.4, cuisine: "Crêperie" },
      { name: "L'Ambroisie", rating: 4.6, cuisine: "Fine Dining" },
    ],
    bars: [
      { name: "Little Red Door", rating: 4.7, type: "Cocktail Bar" },
      { name: "Le Syndicat", rating: 4.6, type: "Cocktail Bar" },
      {
        name: "Harry's New York Bar",
        rating: 4.5,
        type: "Classic Cocktail Bar",
      },
      { name: "Experimental Cocktail Club", rating: 4.5, type: "Cocktail Bar" },
      { name: "Bar Hemingway", rating: 4.6, type: "Hotel Bar" },
    ],
    sightseeing: [
      { name: "Louvre", description: "Museo de arte más visitado del mundo." },
      { name: "Torre Eiffel", description: "Símbolo de París con miradores." },
      {
        name: "Musée d'Orsay",
        description: "Arte impresionista y postimpresionista.",
      },
      {
        name: "Montmartre & Sacré-Cœur",
        description: "Barrio bohemio y basílica blanca.",
      },
      {
        name: "Notre-Dame",
        description: "Catedral gótica en la Île de la Cité.",
      },
    ],
  },

  8: {
    restaurants: [
      { name: "Dishoom", rating: 4.6, cuisine: "Indian" },
      { name: "St. JOHN", rating: 4.5, cuisine: "British Nose-to-Tail" },
      { name: "Padella", rating: 4.4, cuisine: "Italian" },
      { name: "Gymkhana", rating: 4.6, cuisine: "Indian Fine Dining" },
      {
        name: "Sketch (Lecture Room & Library)",
        rating: 4.7,
        cuisine: "Contemporary",
      },
    ],
    bars: [
      { name: "Connaught Bar", rating: 4.8, type: "Hotel Cocktail Bar" },
      { name: "Tayēr + Elementary", rating: 4.7, type: "Cocktail Bar" },
      { name: "Nightjar", rating: 4.6, type: "Speakeasy" },
      { name: "Swift", rating: 4.6, type: "Cocktail Bar" },
      { name: "Gordon's Wine Bar", rating: 4.5, type: "Wine Bar" },
    ],
    sightseeing: [
      {
        name: "British Museum",
        description: "Colecciones globales de arqueología y arte.",
      },
      {
        name: "Tower of London",
        description: "Fortaleza histórica y Joyas de la Corona.",
      },
      {
        name: "Westminster Abbey",
        description: "Abadía gótica de coronaciones.",
      },
      {
        name: "National Gallery",
        description: "Maestros europeos en Trafalgar Square.",
      },
      { name: "Borough Market", description: "Mercado gourmet icónico." },
    ],
  },

  9: {
    restaurants: [
      { name: "Le Bernardin", rating: 4.8, cuisine: "Seafood Fine Dining" },
      { name: "Katz's Delicatessen", rating: 4.5, cuisine: "Deli" },
      { name: "Xi'an Famous Foods", rating: 4.4, cuisine: "Chinese" },
      { name: "Peter Luger", rating: 4.4, cuisine: "Steakhouse" },
      { name: "Carbone", rating: 4.5, cuisine: "Italian-American" },
    ],
    bars: [
      { name: "The Dead Rabbit", rating: 4.6, type: "Cocktail Bar" },
      { name: "Dante", rating: 4.7, type: "Cocktail Bar" },
      { name: "PDT (Please Don't Tell)", rating: 4.6, type: "Speakeasy" },
      { name: "Employees Only", rating: 4.5, type: "Cocktail Bar" },
      { name: "Attaboy", rating: 4.6, type: "Cocktail Bar" },
    ],
    sightseeing: [
      {
        name: "Central Park",
        description: "Pulmón verde con lagos y senderos.",
      },
      {
        name: "Statue of Liberty & Ellis Island",
        description: "Símbolos de la inmigración y libertad.",
      },
      {
        name: "MoMA",
        description: "Arte moderno y contemporáneo de referencia.",
      },
      {
        name: "High Line",
        description: "Parque elevado sobre antigua vía ferroviaria.",
      },
      { name: "Times Square", description: "Centro de neones y espectáculos." },
    ],
  },

  10: {
    restaurants: [
      { name: "Sukiyabashi Jiro", rating: 4.7, cuisine: "Sushi" },
      { name: "Narisawa", rating: 4.7, cuisine: "Innovative Japanese" },
      { name: "Kyubey", rating: 4.6, cuisine: "Sushi" },
      { name: "Ichiran", rating: 4.4, cuisine: "Ramen" },
      { name: "Afuri", rating: 4.4, cuisine: "Ramen" },
    ],
    bars: [
      { name: "Bar High Five", rating: 4.8, type: "Cocktail Bar" },
      { name: "The SG Club", rating: 4.7, type: "Cocktail Bar" },
      { name: "Gen Yamamoto", rating: 4.7, type: "Cocktail Tasting Bar" },
      { name: "Zoetrope", rating: 4.5, type: "Whisky Bar" },
      { name: "Golden Gai (área)", rating: 4.5, type: "Bar District" },
    ],
    sightseeing: [
      {
        name: "Sensō-ji (Asakusa)",
        description: "Templo budista más antiguo de Tokio.",
      },
      {
        name: "Meiji Jingu",
        description: "Santuario sintoísta en bosque urbano.",
      },
      {
        name: "Shibuya Crossing",
        description: "Cruce peatonal más famoso del mundo.",
      },
      { name: "Tokyo Skytree", description: "Torre con mirador de 360°." },
      {
        name: "Mercado exterior de Tsukiji/Toyosu",
        description: "Zona de comida y pescados frescos.",
      },
    ],
  },

  11: {
    restaurants: [
      { name: "Restaurant Tim Raue", rating: 4.7, cuisine: "Asian/Modern" },
      {
        name: "Nobelhart & Schmutzig",
        rating: 4.6,
        cuisine: "Local/Contemporary",
      },
      { name: "Mustafa's Gemüse Kebap", rating: 4.3, cuisine: "Street Food" },
      { name: "Curry 36", rating: 4.3, cuisine: "Street Food" },
      { name: "Monsieur Vuong", rating: 4.4, cuisine: "Vietnamese" },
    ],
    bars: [
      { name: "Buck and Breck", rating: 4.6, type: "Speakeasy" },
      { name: "Green Door", rating: 4.5, type: "Cocktail Bar" },
      { name: "Prater Garten", rating: 4.4, type: "Beer Garden" },
      { name: "Klunkerkranich", rating: 4.4, type: "Rooftop/Alt" },
      { name: "Bar Tausend", rating: 4.4, type: "Cocktail Bar" },
    ],
    sightseeing: [
      {
        name: "Puerta de Brandeburgo",
        description: "Monumento neoclásico y símbolo de la reunificación.",
      },
      {
        name: "Cúpula del Reichstag",
        description: "Parlamento con cúpula de vidrio visitable.",
      },
      {
        name: "East Side Gallery",
        description: "Tramo del Muro con murales al aire libre.",
      },
      {
        name: "Isla de los Museos",
        description: "Conjunto de museos Patrimonio UNESCO.",
      },
      {
        name: "Memorial del Holocausto",
        description: "Monumento con estelas de hormigón.",
      },
    ],
  },

  12: {
    restaurants: [
      { name: "Roscioli", rating: 4.5, cuisine: "Roman/Italian" },
      { name: "Armando al Pantheon", rating: 4.6, cuisine: "Roman" },
      { name: "Da Enzo al 29", rating: 4.5, cuisine: "Trattoria" },
      { name: "Pizzarium Bonci", rating: 4.5, cuisine: "Pizza al taglio" },
      { name: "La Pergola", rating: 4.7, cuisine: "Fine Dining" },
    ],
    bars: [
      { name: "Jerry Thomas Speakeasy", rating: 4.6, type: "Speakeasy" },
      { name: "Salotto 42", rating: 4.4, type: "Cocktail Bar" },
      { name: "Freni e Frizioni", rating: 4.4, type: "Aperitivo/Cocktail" },
      { name: "Cul de Sac", rating: 4.4, type: "Wine Bar" },
      { name: "Stravinskij Bar", rating: 4.5, type: "Hotel Bar" },
    ],
    sightseeing: [
      { name: "Coliseo", description: "Anfiteatro romano icónico." },
      {
        name: "Vaticano (Museos y San Pedro)",
        description: "Arte y fe en la Ciudad del Vaticano.",
      },
      { name: "Panteón", description: "Templo romano mejor conservado." },
      { name: "Fontana di Trevi", description: "Famosa fuente barroca." },
      {
        name: "Foro Romano",
        description: "Ruinas del corazón de la antigua Roma.",
      },
    ],
  },

  13: {
    restaurants: [
      { name: "De Kas", rating: 4.6, cuisine: "Farm-to-Table" },
      { name: "Restaurant Greetje", rating: 4.5, cuisine: "Dutch" },
      { name: "BAK", rating: 4.5, cuisine: "Modern European" },
      { name: "Foodhallen (varios puestos)", rating: 4.4, cuisine: "Market" },
      { name: "Café de Klos", rating: 4.4, cuisine: "Grill" },
    ],
    bars: [
      {
        name: "Hiding in Plain Sight (HPS)",
        rating: 4.6,
        type: "Cocktail Bar",
      },
      { name: "Wynand Fockink", rating: 4.5, type: "Genever Tasting" },
      { name: "Vesper", rating: 4.5, type: "Cocktail Bar" },
      { name: "Brouwerij 't IJ", rating: 4.5, type: "Brewery/Bar" },
      { name: "Door 74", rating: 4.4, type: "Speakeasy" },
    ],
    sightseeing: [
      {
        name: "Casa de Ana Frank",
        description: "Museo sobre la vida de Ana Frank.",
      },
      {
        name: "Rijksmuseum",
        description: "Maestros holandeses como Rembrandt y Vermeer.",
      },
      { name: "Museo Van Gogh", description: "Mayor colección de Van Gogh." },
      {
        name: "Crucero por los canales",
        description: "La mejor forma de ver la ciudad histórica.",
      },
      { name: "Jordaan", description: "Barrio con tiendas, galerías y cafés." },
    ],
  },

  14: {
    restaurants: [
      { name: "Cervejaria Ramiro", rating: 4.6, cuisine: "Seafood" },
      { name: "Belcanto", rating: 4.7, cuisine: "Contemporary" },
      { name: "Time Out Market", rating: 4.4, cuisine: "Market/Multi" },
      { name: "Taberna da Rua das Flores", rating: 4.5, cuisine: "Portuguese" },
      { name: "A Cevicheria", rating: 4.4, cuisine: "Peruvian/Seafood" },
    ],
    bars: [
      { name: "Red Frog", rating: 4.6, type: "Speakeasy" },
      { name: "Pensão Amor", rating: 4.4, type: "Cocktail Bar" },
      { name: "Park Bar", rating: 4.5, type: "Rooftop Bar" },
      { name: "Foxtrot", rating: 4.4, type: "Classic Bar" },
      { name: "A Ginjinha", rating: 4.4, type: "Liqueur Bar" },
    ],
    sightseeing: [
      { name: "Torre de Belém", description: "Torre defensiva junto al Tajo." },
      {
        name: "Mosteiro dos Jerónimos",
        description: "Joyas del estilo manuelino.",
      },
      {
        name: "Tranvía 28",
        description: "Recorrido clásico por barrios históricos.",
      },
      {
        name: "Castelo de São Jorge",
        description: "Fortaleza con vistas panorámicas.",
      },
      { name: "Alfama", description: "Barrio de fado y miradores." },
    ],
  },

  15: {
    restaurants: [
      { name: "Kronenhalle", rating: 4.5, cuisine: "Swiss/European" },
      { name: "Zeughauskeller", rating: 4.4, cuisine: "Traditional Swiss" },
      { name: "Hiltl", rating: 4.5, cuisine: "Vegetarian" },
      { name: "Restaurant Pavillon", rating: 4.6, cuisine: "Fine Dining" },
      { name: "Haus Hiltl", rating: 4.5, cuisine: "Vegetarian Buffet" },
    ],
    bars: [
      { name: "Widder Bar", rating: 4.6, type: "Hotel Bar" },
      { name: "Old Crow", rating: 4.6, type: "Cocktail/Whisky Bar" },
      { name: "Raygrodski", rating: 4.4, type: "Cocktail Bar" },
      { name: "Frau Gerolds Garten", rating: 4.4, type: "Outdoor/Bar" },
      { name: "Clouds Bar", rating: 4.4, type: "Rooftop Bar" },
    ],
    sightseeing: [
      {
        name: "Lago de Zúrich",
        description: "Paseos, baños y vistas alpinas.",
      },
      {
        name: "Altstadt (Casco antiguo)",
        description: "Calles medievales y tiendas.",
      },
      { name: "Uetliberg", description: "Monte con mirador sobre la ciudad." },
      {
        name: "Kunsthaus Zürich",
        description: "Museo de bellas artes de referencia.",
      },
      { name: "Bahnhofstrasse", description: "Avenida comercial de lujo." },
    ],
  },

  16: {
    restaurants: [
      { name: "Quay", rating: 4.7, cuisine: "Contemporary Australian" },
      { name: "Bennelong", rating: 4.6, cuisine: "Modern Australian" },
      { name: "Mr. Wong", rating: 4.5, cuisine: "Cantonese" },
      { name: "Tetsuya's", rating: 4.6, cuisine: "Japanese/Fusion" },
      { name: "Nomad", rating: 4.5, cuisine: "Mediterranean/Grill" },
    ],
    bars: [
      { name: "Maybe Sammy", rating: 4.8, type: "Cocktail Bar" },
      { name: "Opera Bar", rating: 4.5, type: "Waterfront Bar" },
      { name: "The Baxter Inn", rating: 4.6, type: "Whisky/Cocktail Bar" },
      { name: "Bulletin Place", rating: 4.6, type: "Cocktail Bar" },
      { name: "The Lobo", rating: 4.4, type: "Rum Bar" },
    ],
    sightseeing: [
      {
        name: "Sydney Opera House",
        description: "Icono arquitectónico frente a la bahía.",
      },
      {
        name: "Harbour Bridge",
        description: "Puente con caminatas y escalada.",
      },
      {
        name: "Bondi to Coogee Walk",
        description: "Ruta costera con acantilados.",
      },
      { name: "Taronga Zoo", description: "Zoo con vistas al puerto." },
      { name: "Royal Botanic Garden", description: "Jardines junto al agua." },
    ],
  },

  17: {
    restaurants: [
      { name: "Alo", rating: 4.7, cuisine: "Contemporary" },
      { name: "Buca", rating: 4.5, cuisine: "Italian" },
      { name: "Richmond Station", rating: 4.5, cuisine: "Canadian" },
      { name: "Canoe", rating: 4.6, cuisine: "Modern Canadian" },
      { name: "PAI", rating: 4.4, cuisine: "Thai" },
    ],
    bars: [
      { name: "BarChef", rating: 4.6, type: "Cocktail Bar" },
      { name: "Civil Liberties", rating: 4.7, type: "Cocktail Bar" },
      { name: "Bar Raval", rating: 4.5, type: "Tapas/Bar" },
      {
        name: "The Communist's Daughter",
        rating: 4.4,
        type: "Neighborhood Bar",
      },
      {
        name: "Nickel 9 Distillery (Bar)",
        rating: 4.3,
        type: "Distillery/Bar",
      },
    ],
    sightseeing: [
      {
        name: "CN Tower",
        description: "Torre con suelo de cristal y mirador.",
      },
      {
        name: "St. Lawrence Market",
        description: "Mercado histórico gourmet.",
      },
      {
        name: "Royal Ontario Museum",
        description: "Museo de cultura y ciencias naturales.",
      },
      {
        name: "Distillery District",
        description: "Zona peatonal de ladrillo con galerías.",
      },
      {
        name: "Toronto Islands",
        description: "Parques y playas con vistas al skyline.",
      },
    ],
  },

  18: {
    restaurants: [
      { name: "Pujol", rating: 4.8, cuisine: "Contemporary Mexican" },
      { name: "Quintonil", rating: 4.7, cuisine: "Modern Mexican" },
      { name: "Contramar", rating: 4.6, cuisine: "Seafood" },
      { name: "El Cardenal", rating: 4.5, cuisine: "Traditional Mexican" },
      { name: "El Hidalguense", rating: 4.5, cuisine: "Barbacoa" },
    ],
    bars: [
      { name: "Licorería Limantour", rating: 4.8, type: "Cocktail Bar" },
      { name: "Hanky Panky", rating: 4.7, type: "Speakeasy" },
      { name: "Baltra Bar", rating: 4.6, type: "Cocktail Bar" },
      { name: "Xaman Bar", rating: 4.5, type: "Cocktail Bar" },
      { name: "Fiera", rating: 4.4, type: "Cocktail Bar" },
    ],
    sightseeing: [
      {
        name: "Zócalo",
        description: "Plaza principal rodeada de edificios históricos.",
      },
      {
        name: "Museo Nacional de Antropología",
        description: "Colecciones prehispánicas de primer nivel.",
      },
      {
        name: "Museo Frida Kahlo (Casa Azul)",
        description: "Casa-museo en Coyoacán.",
      },
      {
        name: "Castillo de Chapultepec",
        description: "Residencia histórica con vistas del bosque.",
      },
      {
        name: "Teotihuacán",
        description: "Zona arqueológica con pirámides (excursión cercana).",
      },
    ],
  },

  19: {
    restaurants: [
      { name: "D.O.M.", rating: 4.7, cuisine: "Brazilian Contemporary" },
      { name: "A Casa do Porco", rating: 4.7, cuisine: "Brazilian/Grill" },
      { name: "Maní", rating: 4.6, cuisine: "Contemporary" },
      { name: "Mocotó", rating: 4.5, cuisine: "Northeastern Brazilian" },
      { name: "Figueira Rubaiyat", rating: 4.5, cuisine: "Steakhouse" },
    ],
    bars: [
      { name: "SubAstor", rating: 4.6, type: "Cocktail Bar" },
      { name: "Frank Bar", rating: 4.6, type: "Hotel Bar" },
      { name: "Riviera Bar", rating: 4.4, type: "Classic Bar" },
      { name: "Boca de Ouro", rating: 4.4, type: "Cocktail Bar" },
      { name: "High Line Bar", rating: 4.3, type: "Rooftop/Bar" },
    ],
    sightseeing: [
      {
        name: "Avenida Paulista",
        description: "Eje cultural y financiero con museos.",
      },
      {
        name: "Mercadão (Mercado Municipal)",
        description: "Famoso por el sándwich de mortadela.",
      },
      {
        name: "Parque Ibirapuera",
        description: "Pulmón verde con museos y lagos.",
      },
      { name: "MASP", description: "Museo de arte con arquitectura icónica." },
      {
        name: "Beco do Batman",
        description: "Callejón de grafitis y arte urbano.",
      },
    ],
  },

  20: {
    restaurants: [
      { name: "Wasabi by Morimoto", rating: 4.6, cuisine: "Japanese" },
      { name: "Trishna", rating: 4.5, cuisine: "Seafood/Indian" },
      { name: "The Table", rating: 4.5, cuisine: "Global/Contemporary" },
      { name: "Bademiya", rating: 4.3, cuisine: "Street Kebab" },
      { name: "The Bombay Canteen", rating: 4.5, cuisine: "Modern Indian" },
    ],
    bars: [
      { name: "AER Lounge", rating: 4.6, type: "Rooftop Bar" },
      {
        name: "The Dome (InterContinental)",
        rating: 4.4,
        type: "Rooftop/Hotel Bar",
      },
      { name: "Toto's Garage", rating: 4.3, type: "Pub" },
      { name: "Leopold Café & Bar", rating: 4.3, type: "Cafe/Bar" },
      { name: "Social (Colaba)", rating: 4.4, type: "Bar/Cowork" },
    ],
    sightseeing: [
      {
        name: "Gateway of India",
        description: "Arco monumental frente al mar.",
      },
      {
        name: "CSMT (VT Station)",
        description: "Estación Patrimonio UNESCO de estilo gótico victoriano.",
      },
      {
        name: "Cuevas de Elephanta",
        description: "Templos rupestres en isla cercana.",
      },
      {
        name: "Marine Drive",
        description: "Paseo marítimo conocido como 'Queen’s Necklace'.",
      },
      {
        name: "Dhobi Ghat",
        description: "Lavadero al aire libre más grande del mundo.",
      },
    ],
  },
};

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

type SearchQuery = {
  q?: string;
  limit?: string | number;
  mode?: "contains" | "prefix";
  country?: string;
};

const search = async (
  request: FastifyRequest<{ Querystring: SearchQuery }>,
  reply: FastifyReply
) => {
  const { q, limit = 10, mode = "contains", country } = request.query ?? {};

  if (!q || !q.trim()) {
    return reply.status(400).send({ error: "Query param 'q' is required" });
  }

  const qn = norm(q);
  const max = Math.min(50, Math.max(1, Number(limit) || 10));
  const countryNorm = country ? norm(country) : null;

  const results = cities.filter((c) => {
    if (countryNorm && norm(c.country) !== countryNorm) return false;

    const name = norm(c.name);
    const ctry = norm(c.country);

    if (mode === "prefix") {
      return name.startsWith(qn) || ctry.startsWith(qn);
    }

    return name.includes(qn) || ctry.includes(qn);
  });

  results.sort((a, b) => {
    const an = norm(a.name);
    const bn = norm(b.name);
    const aw = an.startsWith(qn) ? 0 : 1;
    const bw = bn.startsWith(qn) ? 0 : 1;
    return aw - bw || an.localeCompare(bn);
  });

  return reply.send(results.slice(0, max));
};

const getRecommendations = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply
) => {
  try {
    const cityId = parseInt(request.params.id, 10);

    if (isNaN(cityId)) {
      return reply.status(400).send({ error: "Invalid city ID" });
    }

    const city = cities.find((c) => c.id === cityId);
    if (!city) {
      return reply.status(404).send({ error: "City not found" });
    }

    const cityRecommendations = recommendations[cityId] || {
      restaurants: [],
      bars: [],
      sightseeing: [],
    };

    reply.send({
      city: {
        id: city.id,
        name: city.name,
        country: city.country,
      },
      recommendations: cityRecommendations,
      modelUsed: "gpt-4",
    });
  } catch (error: unknown) {
    console.error("Error in getReccommendations:", error);
    const errorResponse = { error: "Failed to fetch recommendations" };
    reply.status(500).send(errorResponse);
  }
};

const getAll = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    reply.send(cities);
  } catch (error: any) {
    console.error("Error in getAll:", error);
    reply.status(500).send({
      error: "Internal Server Error",
      message: error?.message || "Unexpected error",
    });
  }
};

export default {
  getAll,
  getRecommendations,
  search,
};
