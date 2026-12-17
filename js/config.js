// ════════════════════════════════════════════
//  SWILAN — Configuração central
//  Portfólio Imobiliário Privado Premium
// ════════════════════════════════════════════

const CONFIG = {
  whatsapp:   "351918536823",          // WhatsApp oficial
  webhook:    "https://hook.eu1.make.com/q7tshrxn5p2cxd2u66py67b4pbsi5oi7",   // Make — cenário SWILAN leads
  siteUrl:    "https://swilan.com/",

  // Mensagens WhatsApp por imóvel
  waMsgs: {
    gaiaC:    "Olá, tenho interesse na Fração C em Gaia. Gostaria de receber o dossier completo.",
    gaiaD:    "Olá, tenho interesse na Fração D em Gaia. Gostaria de receber o dossier completo.",
    axisT0:   "Olá, tenho interesse no Estúdio T0 do Áxis Residencial, em Gaia. Gostaria de receber o dossier completo.",
    axisT1:   "Olá, tenho interesse no Apartamento T1 do Áxis Residencial, em Gaia. Gostaria de receber o dossier completo.",
    raizesT0: "Olá, tenho interesse no Estúdio T0 do Raízes, em Fânzeres. Gostaria de receber o dossier completo.",
    raizesT1: "Olá, tenho interesse no Apartamento T1 do Raízes, em Fânzeres. Gostaria de receber o dossier completo.",
    geral:    "Olá, vi o portfólio da SWILAN e gostaria de receber mais informações.",
  },

  // Idiomas ativos: PT (default), EN, ES — via ?lang= (ver i18n.js)
  langAtivo:  true,

  // Páginas de agradecimento por página (data-page) — usadas para medir
  // conversões de campanha. Só redireciona após envio confirmado pelo serviço.
  obrigado: {},

  empresa: {
    nome:   "SWILAN",
    razao:  "Empreendimentos Imobiliários, Unipessoal Lda",
    nif:    "518637891",
    morada: "R. da Pedra do Cão 440, 5.º andar · 4400-396 Canidelo, V. N. Gaia",
    email:  "geral@swilan.com",
  },

  // Redes sociais
  redes: {
    instagram: "https://www.instagram.com/swilan.realestate/",
    facebook:  "https://www.facebook.com/profile.php?id=61591876264849",
  },

  // ── Portfólio (4 imóveis · Gaia) ──────────────────────────
  // estado: "pronto" | "construcao" | "obra" (entrega 2027) | "lifestyle"
  imoveis: [
    {
      id:        "gaia-c",
      emp:       "Sal D'Ouro Coast",
      estado:    "construcao",
      regiao:    "Gaia",
      foto:      "assets/gaia-c.jpg",
      fotoAlt:   "T2 Fração C, Sal D'Ouro Coast, Vila Nova de Gaia",
      nome:      "Gaia — Fração C",
      tipo:      "T2",
      local:     "Canidelo · Vila Nova de Gaia",
      preco:     "695.000 €",
      destaque:  "Entrega final 2026 · terraço privativo 136 m² · 2 lugares em box",
      area:      "238 m² área total",
      areaPriv:  "102 m²",
      terraco:   "136 m²",
      quartos:   "2",
      wc:        "3",
      box:       "2",
      certif:    "A",
      entrega:   "Final de 2026",
      dossier:   true,
      url:       "gaia-c.html",
    },
    {
      id:        "gaia-d",
      emp:       "Sal D'Ouro Coast",
      estado:    "construcao",
      regiao:    "Gaia",
      foto:      "assets/gaia-d.jpg",
      fotoAlt:   "T2 Fração D, Sal D'Ouro Coast, Vila Nova de Gaia",
      nome:      "Gaia — Fração D",
      tipo:      "T2",
      local:     "Canidelo · Vila Nova de Gaia",
      preco:     "725.000 €",
      destaque:  "Entrega final 2026 · terraço privativo 203 m² · sala/cozinha 47 m² · 2 lugares em box",
      area:      "310 m² área total",
      areaPriv:  "107 m²",
      terraco:   "203 m²",
      quartos:   "2",
      wc:        "2",
      box:       "2",
      certif:    "A",
      entrega:   "Final de 2026",
      dossier:   true,
      url:       "gaia-d.html",
    },
    {
      id:        "axis-t0",
      emp:       "Áxis Residencial",
      estado:    "obra",
      regiao:    "Gaia",
      foto:      "assets/axis-t0.jpg",
      fotoAlt:   "Estúdio T0, Áxis Residencial, Vila Nova de Gaia",
      nome:      "Áxis — Estúdio T0",
      tipo:      "T0",
      local:     "Rua de Vera Cruz · Vila Nova de Gaia",
      preco:     "Sob consulta",
      destaque:  "Entrega prevista abril 2027 · 32,90 m² · edifício de 1930 reabilitado",
      area:      "32,90 m²",
      entrega:   "Abril de 2027",
      dossier:   true,
      url:       "axis-t0.html",
    },
    {
      id:        "axis-t1",
      emp:       "Áxis Residencial",
      estado:    "obra",
      regiao:    "Gaia",
      foto:      "assets/axis-t1.jpg",
      fotoAlt:   "Apartamento T1, Áxis Residencial, Vila Nova de Gaia",
      nome:      "Áxis — Apartamento T1",
      tipo:      "T1",
      local:     "Rua de Vera Cruz · Vila Nova de Gaia",
      preco:     "Sob consulta",
      destaque:  "Entrega prevista abril 2027 · 32,30 m² · quarto de casal e escritório",
      area:      "32,30 m²",
      quartos:   "1",
      entrega:   "Abril de 2027",
      dossier:   true,
      url:       "axis-t1.html",
    },
    {
      id:        "raizes-t0",
      emp:       "Raízes",
      estado:    "projeto",
      regiao:    "Gondomar",
      foto:      "assets/raizes-t0.jpg",
      fotoAlt:   "Estúdio T0, Raízes, Fânzeres, Gondomar",
      nome:      "Raízes — Estúdio T0",
      tipo:      "T0",
      local:     "Fânzeres · Gondomar",
      preco:     "Sob consulta",
      destaque:  "2 frações iguais · 38 m² + varanda 4,80 m² · condomínio com piscina",
      area:      "38 m²",
      entrega:   "Escritura prevista 2.º semestre 2030",
      dossier:   true,
      url:       "raizes-t0.html",
    },
    {
      id:        "raizes-t1",
      emp:       "Raízes",
      estado:    "projeto",
      regiao:    "Gondomar",
      foto:      "assets/raizes-t1.jpg",
      fotoAlt:   "Apartamento T1, Raízes, Fânzeres, Gondomar",
      nome:      "Raízes — Apartamento T1",
      tipo:      "T1",
      local:     "Fânzeres · Gondomar",
      preco:     "Sob consulta",
      destaque:  "52 m² + varanda 4,50 m² · quarto de casal · condomínio com piscina",
      area:      "52 m²",
      quartos:   "1",
      entrega:   "Escritura prevista 2.º semestre 2030",
      dossier:   true,
      url:       "raizes-t1.html",
    },
  ],
};
