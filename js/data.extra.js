/* ===========================================================
   DADOS COMPLEMENTARES — Product Signature
   Tudo aqui vem do currículo em PDF (Cv.Alex_Fernandes_Aires_27.pdf) ou
   é derivado literalmente dos textos já existentes em data.js.
   data.js permanece intacto (é a fonte oficial); este arquivo só acrescenta
   ou sobrescreve campos pontuais. Para reverter uma divergência, apague o campo daqui.
   =========================================================== */

/* Logotipos reais das empresas: copie os arquivos para assets/img/logos/ e liste o nome aqui.
   Enquanto o arquivo não estiver listado, o site mostra o nome da empresa em tipografia. */
window.LOGO_FILES = ["globo.png", "almap.png", "infoglobo.png", "oi.png", "africa.png"];   // ex.: ["globo.png", "oi.png", "almap.png", "infoglobo.png", "africa.png"]

window.SITE_X = {
  pt: {
    resumoCompleto: [
      "Atuação na definição de estratégia de produto, roadmaps, priorização, Product Discovery, Product Analytics e liderança de squads multidisciplinares, conectando objetivos de negócio às necessidades dos usuários para construir produtos escaláveis e orientados por dados.",
      "Experiência em iniciativas de monetização que geraram mais de R$ 30 milhões em receita, otimizações com aumento de 13% no volume de assinantes e evolução de produtos digitais com ganhos de conversão e usuários ativos. Conhecimento em Product Discovery, Product Analytics, experimentação, dados e liderança de iniciativas multidisciplinares. Atualmente, desenvolvo produtos próprios e exploro aplicações de IA generativa em discovery, análise e automação."
    ],
    capEmpresas: [["Admira Web"], ["Compra-facil.com", "África", "Oi"], ["Infoglobo", "Globo"], ["Globo", "Oi"], []],
    /* Resultados reportados em cada experiência (mesma ordem de SITE.experiencia) — todos citados nos textos originais */
    expResultados: [
      [["+15%", "conversão em e-commerce, em um dos projetos"]],
      [["R$ 30 mi+", "em receita (formatos publicitários, projetos especiais e patrocínio)"], ["1 bi+", "de pageviews em três meses no Cartola FC"]],
      [],
      [["+13%", "no volume de assinantes (reportado)"]],
      [["+8%", "em conversão no Oi Play"], ["+12%", "em usuários ativos no Oi Play"]],
      [["+15%", "na geração de leads (IBMEC)"], ["Cannes", "mensuração da campanha Tweet Censurado, premiada"]],
      []
    ],
    /* Acréscimo do PDF ao texto da Globo (data.js omitia o dado de pageviews) */
    globoCartola: "Desenvolvimento de iniciativas de monetização e formatos omnichannel para o Cartola FC, produto que registrou mais de 1 bilhão de pageviews em três meses, ampliando o potencial de exploração comercial e aproveitamento do inventário publicitário",
    projetoDestaque: "Projetos em destaque: LIA — Ligando Informação ao Apoio | Product Builder",
    grupos: [
      ["Product Management", "Estratégia de produto, Product Discovery, roadmap, priorização, OKRs, gestão de backlog, gestão de stakeholders, desenvolvimento de produtos digitais, Scrum, Kanban e Jira."],
      ["Growth & Product Analytics", "Funis de conversão, comportamento do usuário, teste A/B, MVP, KPIs, experimentação, testes A/B, otimização de jornadas, aquisição, conversão e engajamento."],
      ["Data & Analytics", "GA4 (especialista), Google Tag Manager, BigQuery, SQL, Python, Power BI, Looker Studio (especialista), Amplitude, Mixpanel, Hotjar, PostHog e Snowflake."],
      ["Monetization & Digital Business", "Estratégia de monetização, receita publicitária, patrocínios, programática, Salesforce, streaming e análise de performance comercial."],
      ["AI Product Development", "LLMs, prototipagem de produtos, Product Discovery assistido por IA, automação de workflows, agentes de IA, Make, n8n, Cursor e ferramentas de desenvolvimento assistido."]
    ],
    /* Ferramentas do PDF que não estavam em data.js */
    ferramentasExtra: { "Analytics e dados": ["Snowflake"], "IA aplicada": ["LLMs", "Make", "n8n", "Cursor"] },
    formacao: [
      { t: "Pós-graduação Lato Sensu em IA e Negócios: Estratégia, Inovação e Resultados", i: "PUC-Rio", s: "cursando" },
      { t: "Pós-graduação em Digital Product Management — Estratégia, Liderança e Criação de Produtos com IA", i: "FIAP", s: "cursando" },
      { t: "Curso (48 hrs): Big Data & Data Science", i: "FGV", s: "" },
      { t: "Pós-graduação em Marketing Digital", i: "ESPM", s: "" },
      { t: "Graduação em Gestão de Marketing", i: "UGF", s: "" }
    ],
    idiomas: [
      ["Inglês", "Avançado · C1"],
      ["Espanhol", "Avançado · C1"]
    ],
    telefone: "21 - 98382-2720"
  },
  en: {
    resumoCompleto: [
      "My work spans product strategy, roadmaps, prioritization, Product Discovery, Product Analytics and leading multidisciplinary squads, connecting business goals to user needs to build scalable, data-driven products.",
      "Experience in monetization initiatives that generated more than R$ 30 million in revenue, optimizations with a 13% increase in subscriber volume, and the evolution of digital products with gains in conversion and active users. Knowledge of Product Discovery, Product Analytics, experimentation, data and leadership of multidisciplinary initiatives. Today I develop my own products and explore applications of generative AI in discovery, analysis and automation."
    ],
    expResultados: [
      [["+15%", "conversion in e-commerce, in one of the projects"]],
      [["R$ 30M+", "in revenue (advertising formats, special projects and sponsorship)"], ["1B+", "pageviews in three months on Cartola FC"]],
      [],
      [["+13%", "in subscriber volume (reported)"]],
      [["+8%", "in conversion on Oi Play"], ["+12%", "in active users on Oi Play"]],
      [["+15%", "in lead generation (IBMEC)"], ["Cannes", "measurement for the award-winning Tweet Censurado campaign"]],
      []
    ],
    globoCartola: "Monetization initiatives and omnichannel formats for Cartola FC, a product that recorded more than 1 billion pageviews in three months, expanding commercial exploitation potential and the use of advertising inventory",
    projetoDestaque: "Featured projects: LIA — Ligando Informação ao Apoio | Product Builder",
    grupos: [
      ["Product Management", "Product strategy, Product Discovery, roadmap, prioritization, OKRs, backlog management, stakeholder management, digital product development, Scrum, Kanban and Jira."],
      ["Growth & Product Analytics", "Conversion funnels, user behavior, A/B testing, MVP, KPIs, experimentation, journey optimization, acquisition, conversion and engagement."],
      ["Data & Analytics", "GA4 (specialist), Google Tag Manager, BigQuery, SQL, Python, Power BI, Looker Studio (specialist), Amplitude, Mixpanel, Hotjar, PostHog and Snowflake."],
      ["Monetization & Digital Business", "Monetization strategy, advertising revenue, sponsorships, programmatic, Salesforce, streaming and commercial performance analysis."],
      ["AI Product Development", "LLMs, product prototyping, AI-assisted Product Discovery, workflow automation, AI agents, Make, n8n, Cursor and assisted-development tools."]
    ],
    formacao: [
      { t: "Lato Sensu Postgraduate Program in AI and Business: Strategy, Innovation and Results", i: "PUC-Rio", s: "in progress" },
      { t: "Postgraduate Program in Digital Product Management — Strategy, Leadership and AI Product Creation", i: "FIAP", s: "in progress" },
      { t: "Course (48 hrs): Big Data & Data Science", i: "FGV", s: "" },
      { t: "Postgraduate degree in Digital Marketing", i: "ESPM", s: "" },
      { t: "Bachelor's degree in Marketing Management", i: "UGF", s: "" }
    ],
    idiomas: [
      ["English", "Advanced · C1"],
      ["Spanish", "Advanced · C1"]
    ],
    telefone: "21 - 98382-2720"
  }
};

/* Textos fixos da interface do novo design (os de I18N em data.js continuam valendo) */
window.I18N_X = {
  pt: {
    nav: ["Início", "Trajetória", "Experiência", "Competências", "Formação", "Cases", "Contato"],
    skip: "Ir para o conteúdo", menu: "Menu", closeMenu: "Fechar menu", cv: "Currículo em PDF", lang: "Idioma",
    ctaStory: "Explorar minha trajetória", ctaExp: "Conhecer minhas experiências", ctaCases: "Visualizar Cases", scroll: "Role",
    brandTag: "Digital Career Experience", openH: "Aberto a oportunidades em", openAreas: ["Product Manager", "Product Owner", "Product Analytics", "Growth e Monetização de produtos digitais", "Analytics e Business Intelligence"],
    euNote: "🇵🇹 Cidadão português · Disponibilidade para oportunidades em Portugal e na União Europeia.",
    profile: "Perfil", resumeH: "Resumo profissional", skillsH: "Competências técnicas · Stack & métodos", keySkills: "Competências-chave",
    toolsH: "Ferramentas & stack", impactH: "Resultados profissionais", impactSub: "Indicadores reportados ao longo da carreira.",
    years: "Anos de experiência", yearsSub: "em produtos digitais, growth, analytics e monetização.",
    eduH: "Formação & idiomas", langsH: "Idiomas", contactH: "Contato", contactSub: "Product Manager · Growth · Monetização · Product Analytics",
    phone: "Telefone", email: "E-mail", download: "Baixar currículo (PDF)", top: "Voltar ao início",
    related: "Empresas relacionadas", developed: "Competências desenvolvidas", reported: "Resultados reportados", more: "Outros resultados reportados",
    casesH: "Cases", casesIntro: "Apresentações completas dos projetos, abertas em PDF.", inCompany: "Atuação em", open: "Acessar case",
    prev: "Experiências anteriores", chapterWord: "Capítulo", visual: "Composição visual abstrata", mainResults: "Principais resultados",
    ctxRev: "Receita gerada por iniciativas de monetização, na Globo (ge.globo).", ctxSub: "Crescimento no volume de assinantes associado às otimizações, na Infoglobo (O Globo).", ctxYears: "Trajetória iniciada em 2008, do marketing digital à estratégia de produto e à IA."
  },
  en: {
    nav: ["Home", "Journey", "Experience", "Skills", "Education", "Cases", "Contact"],
    skip: "Skip to content", menu: "Menu", closeMenu: "Close menu", cv: "Resume (PDF)", lang: "Language",
    ctaStory: "Explore my journey", ctaExp: "See my experience", ctaCases: "View Cases", scroll: "Scroll",
    brandTag: "Digital Career Experience", openH: "Open to opportunities in", openAreas: ["Product Manager", "Product Owner", "Product Analytics", "Growth and Monetization of digital products", "Analytics and Business Intelligence"],
    euNote: "🇵🇹 Portuguese citizen · Open to opportunities in Portugal and the European Union.",
    profile: "Profile", resumeH: "Professional summary", skillsH: "Technical skills · Stack & methods", keySkills: "Key skills",
    toolsH: "Tools & stack", impactH: "Professional results", impactSub: "Reported indicators across my career.",
    years: "Years of experience", yearsSub: "in digital products, growth, analytics and monetization.",
    eduH: "Education & languages", langsH: "Languages", contactH: "Contact", contactSub: "Product Manager · Growth · Monetization · Product Analytics",
    phone: "Phone", email: "Email", download: "Download resume (PDF)", top: "Back to top",
    related: "Related companies", developed: "Skills developed", reported: "Reported results", more: "Other reported results",
    casesH: "Cases", casesIntro: "Full project presentations, opened as PDF.", inCompany: "Role at", open: "Open case",
    prev: "Previous experience", chapterWord: "Chapter", visual: "Abstract visual composition", mainResults: "Key results",
    ctxRev: "Revenue generated by monetization initiatives, at Globo (ge.globo).", ctxSub: "Growth in subscriber volume associated with the optimizations, at Infoglobo (O Globo).", ctxYears: "Career started in 2008, from digital marketing to product strategy and AI."
  }
};
