# Alex Fernandes — Product Signature (Luxury Editorial · Digital Career Experience)

Site estático (HTML, CSS e JavaScript puros), sem build e sem dependências externas. Fontes (Sora + Plus Jakarta Sans) são auto-hospedadas em `assets/fonts/`.

## Testar localmente
`python3 -m http.server` na pasta e abra http://localhost:8000.

## Onde editar
- `js/data.js` — **fonte oficial** de conteúdo (PT/EN, capítulos, experiências, ferramentas, Cases). Inalterado em relação ao original.
- `js/data.extra.js` — complementos vindos do PDF (MBA FIAP, idiomas B2, Snowflake/Make/n8n/Cursor, grupos de competências, resultados por experiência). Apague um campo ali para voltar ao valor de `data.js`.
- `LOGO_FILES` em `data.extra.js` — logotipos das empresas. Copie os PNG/SVG para `assets/img/logos/` (globo.png, oi.png, almap.png, infoglobo.png, africa.png) e liste os nomes.
- `css/style.css` — tokens de design no topo (`:root`).
- `assets/docs/Cv_Alex_Fernandes_Aires_27.pdf` — currículo em PDF usado nos botões.
- `_original/` — cópia recuperável do projeto anterior (index.html, style.css, app.js, data.js).

## Estrutura
Início (hero + perfil) · Trajetória (5 capítulos) · Experiência · Competências & Stack · Formação · Cases · Contato.
Rotas antigas (`#/curriculo`, `#/cases`, `#/cases/<id>`) redirecionam para as âncoras.
