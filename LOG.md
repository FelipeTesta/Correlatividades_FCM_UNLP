# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Datas de finais 2027 via Cartelera (2026-12-22)

### Added
+ `APP/finales/finales.json` — **147 datas de fevereiro–abril de 2027** raspadas das publicações das próprias cátedras na Cartelera UNLP (cartelera.med.unlp.edu.ar): 31 chaves de cátedra em 21 matérias — Anatomía B, Bioquímica y Biología Molecular, Biología, Ciencias Exactas (Regular + Libre só a mesa de fevereiro "regulares y libres"), Ciencias Sociales, Cirugía A/C/E, Dermatología, Farmacología Básica, Fisiología, Infectología, Informática Médica, Inglés Médico (Reg + Libre), Inmunología (Reg + Libre), Medicina Interna A–F, Microbiología, Neurología, Otorrinolaringología, Patología B, Pediatría A, Toxicología e Trasplante de Órganos (só Regular). Labels `DD/MM` (convenção do `fetch-finales.js`); todos os dias da semana conferidos contra os explicitados nas publicações. Merge idempotente via `tools/add-cartelera-2027.js` (dataset documentado no próprio script, com a publicação de origem de cada cátedra).
+ `tools/scan-cartelera.js` — varre as 69 páginas de cátedra da Cartelera e faz dump das publicações (recon).
+ `tools/scan-final-sweep.js` — varredura exaustiva: busca o corpo de toda publicação finals-related de out–dez/2026 e sinaliza datas fev/mar/abr em formato `2027` e `/27`.
+ `tools/extract_mif_pdf.py` — extrai texto de PDF (PyMuPDF) usado quando a publicação traz as datas em anexo (caso de Medicina Interna F: PDF no Google Drive).
+ `finales.md` (raiz) — rastreio 2027: tabela das 28 cátedras que publicaram (datas + fonte) e das 41 que não publicaram (última pub. finals-related como pista + checkboxes para a re-verificação da semana que vem); notas sobre MI291, Inmunología e o aviso do `fetch-finales.js`.
+ `tools/gen-notpublished.js` + `tools/map-catedra-code.js` — apoios do rastreio (última pub. por cátedra sem datas; resolução cátedra→código do finales.json).

### Notes
+ **Aviso — `fetch-finales.js`:** o script descarta datas futuras ausentes do Guaraní (política para a tabela legada). **Decisão do usuário (22/12/2026):** manter as datas da Cartelera como estão e rodar o script **somente em 2027**, quando o SIU Guaraní lançar as datas oficiais (nesse ponto o Guaraní substitui as da Cartelera; em divergência, o Guaraní é a fonte oficial). Não adaptar o script.
+ MI291 (Medicina Interna II) **não** recebeu as datas 2027: espelha MI191 (dates out–dez/2026 idênticas), mas a suposição de calendário compartilhado não foi confirmada — decidir com o usuário.
+ Inmunología (pub. 10119): corpo traz cabeçalho "2026", porém título é 2027 e as datas só fecham como segundas-feiras de 2027 → registradas como 2027.
+ Sem datas 2027 publicadas (nada a adicionar): Anatomía A (só cronograma de cursada), Patología A, Pediatría B, Cirugía B/D, Trasplante-Libre (modalidade não especificada na publicação).

### Ajustes de dados + ferramentas (2026-12-19)

### Changed
+ `APP/materias.js` — Informática Médica (IFM02): ano recomendado 2 → 3 (pré-requisitos inalterados).
+ `APP/arbol.css` — reflexo (glassShine) dos cards aprovados: ciclo de 6s → 3s, aplicado às obrigatórias (`.status-aprobada::after`) e às optativas promovidas (`.optativa-aprobada::after`); o brilho percorre o card 2× mais rápido.
+ `APP/arbol.css` — **correção de mojibake**: 33 trechos de dupla codificação UTF-8/CP1252 em comentários restaurados (ex.: "Ã¡rbol"→"Árbol", "â€""→"—", "ðŸŒ³"→"🌳", "â‰¥"→"≥", "â†""→"←", "â•"→"═"), incluindo bytes C1 crus (U+0081/U+0090) deixados por caracteres indefinidos no CP1252. Nenhum caractere de código/propriedade alterado; verificado com varredura completa do repositório (zero resíduos).
+ `APP/cartelera.js` + `APP/cartelera.css` — Modal "Seleccionar otras materias" (📬): as duas abas Obligatorias/Optativas foram substituídas por um único campo com duas colunas lado a lado (empilham verticalmente em telas ≤ 600px, scroll independente por coluna); novo botão "↺ Resetear" entre Guardar e Cancelar que desmarca todas as seleções; o nome da cátedra (texto miúdo) só aparece quando é diferente do nome da matéria — elimina a duplicação tipo "Biología Biología" (comparação via `normalizeCatedraName`, que também ignora sufixos "- Libre/-Regular" e acentos).

### Added
+ `tools/validate-catedras.js` — script de verificação (não implantado): simula a resolução de cátedras da Cartelera (normalize + aliases + dedupe de `cartelera.js`) sobre `finales.json` + `CARTELERA_IDS` + fallbacks e lista toda matéria com ≠ 1 cátedra resolvida, optativas com mais de uma, nomes sem ID e matérias sem dados.
+ `tools/fix-mojibake.js` + `tools/check-encoding.js` — reparo de mojibake (dry-run padrão, `--apply` para escrever; classifica cada trecho como fix/legit/ambiguous e nunca toca UTF-8 válido) e verificação de resíduos (controles C1 + assinaturas de dupla codificação) em todos os `.css/.js/.html/.json/.md` do repositório.

### Página "Sobre" (2026-12-18)

### Added
+ `sobre.html` — nueva página "Sobre": proyecto hecho y mantenido con IAs gratis (open-source); contacto (telegram @Ftesta1) y canal de telegram; sección "Otros proyectos" con TumatraPDF (github.com/FelipeTesta/TumatraPDF) y video de presentación enbeido (YouTube 1lx40vES_sk); logo circular (`public/m3d logo.jpg`) antes de los textos.
+ `APP/sobre.css` — estilos de la página (columna centrada, tarjetas, video 16:9 responsive).
+ `APP/nav.js` — link "ℹ️ Sobre" en el navbar compartido.
+ Badge visitantes oculto por defecto — solo se muestra el número de visitas con `?admin=TOKEN` en la URL (el header `x-admin-token` filtra el admin del reporte).

### Optativa promoción en modo árbol + título/favicon 📚 (2026-12-02)

### Added
+ `APP/variables.css` — nuevos tokens de optativas con estado (rampa púrpura): `--optativa-aprobada` (#d946ef), `--optativa-regularizada` (#a855f7), `--optativa-cursando` (#7c3aed) + variantes `-text`, `-bg`, `-glow` y stops de gradiente. Ningún hex ni `rgba()` suelto en reglas nuevas.
+ `APP/arbol.js` — `initTree()` divide las optativas de cada año en "promovidas" (tienen estado explícito `cursando`/`regularizada`/`aprobada` → van a la fila `.subjects-row.obligatorias`, siempre visibles) y "rest" (sin estado → fila `.subjects-row.optativas` + `.optativa-label`, solo si quedan). `createSubjectNode()` añade la clase `optativa-<estado>` y el tag `<span class="node-optativa-tag">Optativa</span>` en `.node-meta`.
+ `APP/arbol.css` — reglas de estado para optativas promovidas: gradiente + borde lateral del mismo token púrpura + texto de código en `-text`; `glassShine` (6s) solo en `.optativa-aprobada`; `optativa-cursando` gana a `.cursando-active` (mayor especificidad, colocada después) con borde cónico rotante y brillo violeta. Reglas obligatorias sin cambios.
+ `arbol.html` — tag "Libre" movido a la esquina inferior derecha (`right:6px`) para no tapar el tag "Optativa"; leyenda con 3 filas nuevas.
+ Todos los 6 HTML — `<title>` → `UNLP Plan Medicina` (texto, sin emoji); favicon data URI → SVG con emoji 📚 (%F0%9F%93%9A).
+ `APP/arbol.js` — animación de reposicionamiento FLIP (`captureNodeRects`/`runFlip` dentro de `updateTree`): al cambiar el estado de una matéria (✅/🟧/🟦/🔄) la tarjeta se desliza de su posición anterior a la nueva y las vecinas se corren para abrir el hueco (Web Animations API, `translate` solo, 280ms `cubic-bezier(0.2,0,0,1)`); las tarjetas nuevas entran con fade+slide (220ms); el SVG de conexiones se desvanece mientras se mueven y se redibuja al terminar. Primera carga sin animar.
+ `APP/arbol.css` — `.tree-svg` con `transition: opacity .15s ease` para ocultar conexiones durante el FLIP.
+ Corrección defecto 1 (solapamiento móvil): el tag "Optativa" (`.node-optativa-tag`) se inserta ahora al INICIO de `.node-meta` (antes del código) para que nunca coincida con el tag "Libre" (esquina inferior derecha) en ningún ancho de pantalla.
+ Corrección defecto 2 (contraste): `.node-optativa-tag` deja de usar `--optativa-text` (#c084fc, < 4.5:1) y usa el color de texto del estado (`--optativa-aprobada-text` / `--optativa-regularizada-text` / `--optativa-cursando-text`), asignado vía `style.color` en JS; contraste ≥ 4.5:1 en las tres combinaciones.

### Changed
+ `DESIGN.md` §2 — tabla de paleta con los 6 nuevos tokens optativa (nombre, valor, rol, contraste) y nota visual de la rampa púrpura vs estados obligatorios.
+ `LOG.md` — esta entrada.


### Infra — `cartelera-stats`, dashboard externo de visitas (2026-11-24)

+ **Novo Worker `cartelera-stats`** (pasta `../cartelera-stats`, FORA do repo — não é página do site): leitura-only de `daily_stats`+`presence` (D1 `correlatividades-stats`) e de `visits:<data>` (KV `CARTELERA_SUBS`). Publicado com `wrangler deploy` local → https://cartelera-stats.felipestesta.workers.dev (version `6ac33f6f`).
+ **Motivo:** sessão do agente Cloudflare MCP sem escopo D1 (`cloudflare`/`cloudflare-bindings`/`cloudflare-builds`/`cloudflare-observability` = `needs authentication`); `wrangler whoami` local tem `d1 (write)`, então o deploy não dependia daquela integração.
+ `src/index.js` — `GET /` (dashboard dark com tokens de `APP/variables.css`) + `GET /api/stats?days=N` (`series`, `today{visits,source:kv|d1|none}`, `totals`, `presence`); colunas detectadas por regex (mudança de schema não quebra). `TZ=America/Argentina/Buenos_Aires` (não UTC — com UTC o card "Hoje" fica vazio à noite).
+ **Verificado:** `/` e `/api/stats` 200 com dados reais (113 visitas, 77 dias desde 2026-09-09, 5 hoje via KV); 375/768/1280 px sem overflow, 0 alvos <24px, console limpo; botões 7d/30d/90d/365d refazem fetch (7d → 7 linhas).
+ Docs no projeto externo: `cartelera-stats/README.md` (deploy, contrato da API, `STATS_TOKEN` opcional). **Regra:** nunca rodar `wrangler deploy` na raiz do v0.08 — republicaria o `cartelera-proxy` de produção.

### Changed
+ `arbol.js` — `getSubjectStatus`: `estados === 'cursando'` → status `'cursando'` (novo); `STATUS_CLASS_MAP` atualizado; 🟡"falta 1" e ⭕"no puede final" tratados (`countMissingPrerequisites` + `isRegularOrCanCursar`).
+ `arbol.js`/`app.js` — nomenclatura dos botões: reset visível quando há estado explícito; `showCursando` inclui listas puede-cursar/puedeFinal/noPuedeFinal/aprobadas/favoritas. `setSubjectState`/`removeSubjectState` não limpam mais key legada (estados único).
+ **Regra final do 🟡 "Falta N": cursando conta como pendência** — cada prerrequisito/material em cursando suma 1 no contador (`countMissingPrerequisites`: node cursando → 0 próprio, pai contribui `Math.max(1,…)`); 🟡 **só com exatamente 1** pendência (verificado no U0001 Urología: PT001 regular + SEM91 cursando → 🟡 "falta 1" + animação; SEM91 reset → 🟡 sem animação; ambos cursando → 2 pendências → sem 🟡, só animação; ambos regular → puede cursar). `requisitos.js` exige `regularizada` real (cursando nunca satisfaz correlatividade); animação `cursando-pending` independente. Página principal: `calcularProgreso` conta cursando unmet como faltante normalmente.
+ `requisitos.js` — requisito `regularizada`: aceita `regularizada|aprobada` apenas.
+ `arbol.html` — legenda long-press: Aprobar/Regularizar/Cursando (+ 🟦 na lista de botões). Help modal do árbol atualizado.
+ `README.md`/`AGENTS.md` — key table `cursando` removida; estados = `aprobada|regularizada|cursando`; docs de Cartelera/arbol atualizados.

### Fixed
+ `arbol.css` — **iPhone: long-press nos cards do Modo Árbol selecionava a tela toda (azul)**. `user-select: none` estava só no `.subject-node`, mas no iOS Safari o gesto de seleção sobe dos filhos (`.node-name`, `.node-code`) e selecionava o documento inteiro. Fix em 3 camadas: (1) `.tree-page` com `user-select: none` + `-webkit-touch-callout: none` (página do árbol não tem texto selecionável; modais ficam selecionáveis porque são anexados ao `body`, fora de `.tree-page`); (2) `.subject-node *` com `user-select: none` + `-webkit-touch-callout: none` (cobre descendentes: nome, código, metadados, stickers); (3) `touch-action: manipulation` no `.subject-node` (remove delay de 300 ms e duplo-toque-zoom do Safari, preserva scroll e pan). Bloco redundante `-webkit-touch-callout: none` dentro do `@media (max-width: 768px)` removido (agora é global).
+ worker.js/nav.js — **exclusão de admin via token** (2026-11-26): allowlist de IP (`192.168.0.27`, `190.17.188.134`) só cobria IPv4 fixo; IP dinâmico/IPv6/mobile CGNAT da Telecom era contado como visitante novo. Agora `env.ADMIN_TOKEN` (secret) + header `x-admin-token` (enviado por `APP/nav.js` quando há `localStorage.adminToken`, ativado por `?admin=<token>`): admin é excluído do contador diário **e** do `presence` (online). Allowlist mantida como fallback.
+ worker.js — fix de CORS (2026-11-26): `Access-Control-Allow-Headers` agora inclui `x-admin-token` (sem isso o heartbeat era bloqueado no browser com token ativo e o badge ficava em "…"). Deploy `51532f0f`.
+ Todos os 6 HTML — favicon inline (SVG data URI, barras cian sobre fundo preto) para eliminar o 404 de `/favicon.ico` no console (cosmético). Deploy site `d9a3dc4`. Deploy Worker `f169d0f0`, site `a0fd15a`. Ativação por dispositivo: `https://<site>/?admin=<TOKEN>`.
+ `arbol.js` — nó bloqueado com **2+ pendências em cursando** mostrava 🟡 "falta 1" (fallback único `+1` quando o ramo todo era cursando, mesmo com vários). Corrigido: contador agora soma `Math.max(1, recursão)` por ramo unmet, cursando inclusive (self=0 → contribui exatamente 1); 🟡 só com exatamente 1 (verificado: 1 cursando → 🟡; 2 cursando → sem 🟡).
+ `worker.js` — contador de visitas do dia usava a data **UTC**: zerava às **21:00 ART**, então o badge no PC mostrava `0` enquanto o celular (página aberta antes) seguia com o total do dia local. Novo helper `todayLocal()` (`America/Argentina/Buenos_Aires`) aplicado em `/heartbeat`, `getCounts` (badge e `/online`), `/reset-visits` e `daily_stats` do cron. Deploy `f0eb6993`; verificado `/online` → `visits:3` e badge `🟢 2/3` no desktop.
+ `arbol.js` — animação de cursando (`cursando-pending`) animava cards que exigem **final** da prévia: `verificarRequisitoConCursando` aceitava `cursando` como se fosse `aprobada`. Agora `cursando` (pré-regularizada) só substitui exigência de **cursada** (`condicion: 'regularizada'`); `condicion: 'aprobada'` exige `aprobada` real. Verificado: `{A0001:aprobada, FB001:cursando}` → `NEUAT` não anima mais (antes animava); `{PT001:cursando, SEM91:aprobada}` → `TX001/U0001/D0001/DL001/R9001/N0001/OR001/O0001` animam (exigem `regularizada`), `ENFPF` (exige final) não. Texto do "Cómo usar" atualizado.

### Added
+ **`estados[CODE]='cursando'` virou 3º estado unificado** (árvore + página principal + Cartelera + progresso): legado da key `cursando` (`{CODE:true}`) → migrado no load (`state-cache.js`, ids sem estado migram; `estados` pré-existente vence; key removida). Cartelera mantém fallback read-only da key legada.
+ **Árbol: botão 🟦 Cursando em todos os nós** (desktop: `node-btn node-btn-cursando`; mobile FAB `mobile-fab-btn-cursando`) — visível mesmo com matéria já marcada ✅/🟧 (marcou errado? um clique, sem resetar). Escondido só quando a matéria já está cursando. Fluxo: ✅ 🟧 🟦 🔄.
+ **Página principal: botão 🟦** substituiu o toggle switch (`toggleCursandoMain` removido) — ✅🟧🟦; reset sempre visível quando há estado explícito, inclusive em puede-cursar com cursando.
+ `APP/arbol.css`: `.status-cursando` (borda/código/dependentes em `--cursando`), `.node-btn-cursando:hover`; CSS do toggle morto removido (`.node-cursando-*`, `.cursando-toggle-main` etc.).
+ `minical.js` — barra de progresso de votos acima da tabela no modal de Elecciones: `|▮…▯ NN%|` textual (18 slots), % sobre meta de ~15.000 votos, 100% quando "Datos Finales" detectado (persistido em `localStorage eleccionesDatosFinales`), cap 99% sem finais.
+ `worker.js` — `parseEleccionesHtml()` v2: coleta TODOS os blocos `var csvData` da homepage unlp.edu.ar (um por faculdade) e isola o de Ciencias Médicas via contexto `renderFacultad_ienciasedicas`; detecta colorState (Amarillo=parcial/Rojo=final/Verde) a partir do CSV; snapshot da CSV crua em KV `eleccionesCsvDataRaw`.
+ `worker.js` — endpoint GET `/test-elecciones-fetch`: diagnósticos detalhados de scrape (tentativas por URL, instrumentação csvData vars, medicaSearch).

### Changed
+ `minical.js` — cooldown de 5 min do botão "🔄 Actualizar" desativado via flag `ELECCIONES_COOLDOWN_ENABLED = false` (timestamp segue sendo salvo; reativar mudando flag).
+ `minical.js` — barra de progresso das Eleições corrigida: % calculada SOMENTE sobre votos Centro (meta `ELECCIONES_META_VOTOS = 15000`), Claustro é eleição separada e não entra no cálculo; slots com `Math.floor` (evita 99% renderizar barra cheia).
+ `minical.js` — modal de Eleições com ordem fixa decrescente (maior votos Centro em cima; tie-break: Claustro desc, nome); sistema de reordenação clicável dos cabeçalhos (3 estados) removido.
+ `worker.js` — `/elecciones-scrape` resiliente: headers de navegador (Firefox UA), 2 URLs candidatas × 2 tentativas + fallback sem csvData, timeout 20s, cache-buster `?elecciones_ts=` (removido `cache:'no-store'` — não suportado no CF Workers), 1s de backoff; resposta inclui `csvScope`, `colorState`, `totalMatch`, `rawCsvPreview`, `source`.

### Fixed
+ `worker.js` — dados incoerentes de eleições: scraper pegava o PRIMEIRO `var csvData` da homepage (bloco de outra faculdade); agora filtra o bloco médicas e valida soma vs linha `Total` (vazia/advisory não bloqueia).
+ `worker.js` — falsos positivos de "Datos Finales" (frase presente no template do script e no resto da página): detecção restrita ao `csvRaw` do bloco médicas OU `colorState==='Rojo'`; flag KV `eleccionesDatosFinales` deletada quando recuento ainda em andamento.
+ `minical.js` — barra travada em 100%: flag `eleccionesDatosFinales` do localStorage persistia após scrape fresco confirmar recuento em andamento; agora o caminho de sucesso do Atualizar remove a flag quando `eleicoesTerminadas:false`.

### Correlatividades — Medicina Interna II (MI291) (2026-10-31)

+ **Correção:** `MI191` (Medicina Interna I) removido dos pré-requisitos de `MI291` — Interna I **não é mais correlativa** de Interna II.
+ `APP/materias.js`: removida `{materia:"MI191",condicion:"aprobada"}` de `paraCursar` e `paraAprobar` de MI291.
+ Ficam para Interna II (ambas as listas): F9001 (Farmacología Básica) regularizada, M0001 (Microbiología y Parasitología) regularizada, PT001 (Patología) aprobada, SEM91 (Semiología) aprobada.

### Correlatividades — IFM02 e PFOFO (2026-10-31)

+ **IFM02 (Informática Médica):** adicionados pré-requisitos para **cursar**: FB001 (Fisiología y Física Biológica, aprobada), PG001 (Psicología Médica, regularizada), EP001 (Epidemiología, regularizada). `paraAprobar` mantém somente IFB01.
+ **PFOFO (Práctica Final Obligatoria):** adicionado MI191 (Medicina Interna I, aprobada) a **paraCursar** e **paraAprobar**.
+ Arquivo: `APP/materias.js`.

### Cartelera — Adaptación al redesign del upstream (2026-10-26)

+ **Causa raíz:** `cartelera.med.unlp.edu.ar` lanzó un redesign (vertical `?v=20261014-2`, nuevo CSS `home-publications.css`); los selectores antiguos del parser (`ribbon-wrapper card`, `card card-outline-success`, `fa-calendar-alt`) dejaron de existir → cron encontraba 0 publicaciones, emails parados y página vacía. Worker y proxy seguían OK; era solo parsing.
+ **Nuevo markup** (`article.card.home-publication` en ambos pages): fecha en `<time datetime="YYYY-MM-DD">`, modificación en `p.course-publication-updated` ("Modificada el DD/MM/YYYY a las HH:MM hs"), autor en `.home-publication-author`, categoría en `.home-publication-badge` (taxonomy Avisos/Exámenes/Notas/Otros sin cambios; badge "Más reciente" del home filtrado), links ahora `/publicacion/show/N` (cátedra) y `/noticia/N` (home).
+ **`worker.js`**: `parseCatedraHtml` + `parseHomeHtml` reescritos; formato de salida y del campo `modified` ("DD/MM/YYYY HH:MM") **sin cambios** → snapshots KV dedupeables, cero divergencia con históricos.
+ **`APP/cartelera.js`**: parsers client-side actualizados igual (DOM); `.home-publication-summary` mapeado a `subtitle`.
+ **Verificado live:** `/test-cron` — parseSuccess en todas las cátedras suscriptas (Semiología 240, Literatura 44, ...); `/test-edits` — `pubsWithMod` correcto; `?id=home` 200; home 67/67 pubs, cátedra 150 → 49/49, cátedra 110 → 15/15.
+ Worker redeployado (`wrangler deploy`, version `204c8caa`).

### Mini Calendario — Elecciones Estudiantiles (2026-11-06)

+ **Círculo 🔴 en el minicalendario:** agregado evento `elecciones` (04–06/11/2026) en `APP/calendar_data.js` (`fixedEvents`). Cuando la semana actual coincide con la semana de elecciones, el dot muestra 🔴 + 🟢 (semana actual) superpuestos.
+ **Botón "Elecciones Estudiantiles":** se inyecta debajo del mini calendario solo cuando la semana actual es la semana de elecciones. Al hacer clic, abre un modal flotante con la lista de agrupaciones y votos (Centro / Claustro).
+ **Modal — ordenación estilo universidades.html:** clic en los encabezados de columna (Agrupación / Centro / Claustro) cicla 3 estados: asc → desc → orden original, con indicadores ▲/▼ y aria-sort.
+ **Modal — destacados:** 1º lugar con fondo más intenso y negrita; 2º lugar con resalte intermedio; resto del listado en `lightgray`.
+ **Modal — botón Actualizar centralizado:** debajo de la lista, con subtexto "Últ. actualización" debajo del botão. Cooldown de 5 min entre scrapes (botão desabilitado com opacidade 0.5).
+ **Worker — scraping automático:** endpoint `POST /elecciones-scrape` en `worker.js` hace fetch a `unlp.edu.ar/` (busca botón `class="pill pillienciasedicas"` para seguir link a la página de elecciones), parsea votos por agrupación, detecta "Datos Finales" en la página y guarda en KV (`eleccionesVotos`, `eleccionesLastUpdate`, `eleccionesDatosFinales`).
+ **Worker — envío automático de email:** cuando el scrape detecta "Datos Finales" (elecciones terminadas), dispara `sendEleccionesEmailAutomatico()` que envía email via Resend a todos los inscritos en `CARTELERA_SUBS` con el resultado final (ganador destacado + tabla completa).
+ **Frontend — barra de progreso animada:** barra creciente durante el scrape (0→70% mientras carga, →100% al completar) debajo de la tabla de votos.
+ **Frontend — diferencia de votos:** compara números nuevos vs anteriores y muestra `(+N)` en cinza a lado de cada número que changed.
+ **Frontend — botão desabilitado durante scrape:** opacidade 0.5 y cursor not-allowed mientras se ejecuta el scrape.
+ **Frontend — timestamp actualizado:** muestra la fecha/hora de la última actualización exitosa.
+ Archivos: `APP/calendar_data.js`, `APP/minical.js`, `APP/base.css`, `worker.js`.

## [0.11] — 2026-10-18

### Auditoría responsive Android/iOS — ronda 3 en rama `design/polish-a11y-seo` (2026-10-18)

+ **Matriz de viewports** (iPhone SE 320, Android 360/412, iPhone 14 landscape 844) × 6 páginas: `hOverflow: 0` en todas; los elementos que transbordan (tabla de universidades, `#vennSvg`) están dentro de scrollers horizontales intencionales.
+ **Zoom de inputs en iOS Safari** (enfocar un input con `font-size < 16px` zoomea la página): `@media (pointer: coarse)` sube a **16px** los 4 inputs de texto (`.filter-days-input` y `#notifyEmail` en cartelera, `#globalVacunaFecha` en vacunas, `.search-input` en extensión); desktop sin cambios (13px).
+ **Safe-area del banner de privacidad**: padding con `env(safe-area-inset-left/right/bottom, 0px)` — no colisiona con la barra de gestos del iPhone (retrato y landscape); sin soporte a `env()` cae en el padding original.
+ **Ya existían** (auditoría iOS previa + etapa 9): `100vh` + fallback `100dvh`, `overflow-x: hidden` + `clip` (iOS < 15.4), `overscroll-behavior: none`, `touch-action: manipulation`, `-webkit-tap-highlight-color`, `-webkit-backdrop-filter`, `minmax(0, 1fr)`.
+ Verificación: `font-size` computado 16px en móvil / 13px desktop, `hOverflow: 0`, padding del banner 6px/12px donde `env()` = 0.

### Accesibilidad — ronda 2 (refinamientos Lighthouse) en rama `design/polish-a11y-seo` (2026-10-18)

+ **Vacunas A11y 96 → 100**: links del rodapé con `inline-block` + `padding: 6px 8px` (≥24px; el primer intento con margen negativa quedó "obscured" en `target-size` y fue revertido); `role="button"`/`tabindex` retirados de los 3 headings colapsables.
+ **Index**: A11y 96 (techo = excepción documentada de los dots del minical, §7); `role="button"`/`tabindex` retirados de los 5 `h3` + 1 `h4`; Agentic Browsing 14 → 65.
+ **Dots del minical**: `::before` extiende el área de toque a 24px de altura sin cambiar el visual (53 dots en index y arbol; anchura 13px acoplada a `--minical-step`).
+ **Decisión del usuario**: headings colapsables solo con `onclick` — sin `role="button"`, sin `tabindex`, sin soporte de teclado. No reintroducir.
+ **CLS**: 0 en cargas reales (probe `performance.getEntriesByType('layout-shift')` vacío en index/vacunas/universidades); el 0.366/0.193 solo aparece bajo throttling de Lighthouse (re-render asíncrono) — aceptado y documentado (§7).

### Accesibilidad y SEO — ronda 1 (Lighthouse) en rama `design/polish-a11y-seo` (2026-10-18)

+ **Lighthouse (mobile) antes → después**: index A11y 87→**96**, SEO 90→**100**; arbol A11y 90→**96**; cartelera A11y 96→**100**, SEO 90→**100**; universidades SEO 91→**100**, BP 96→**100**; vacunas A11y 93→**96**; extension 100 en todo. Perf real medida en producción (FCP 120–656ms, ~28 recursos): sin problema de rendimiento — los hallazgos eran de a11y/SEO.
+ **4 tokens nuevos** en `variables.css` (paleta 18→22): `--info`/`--info-text` para avisos (el `#3b82f6` pendiente) y variantes claras `--danger-text`/`--optativa-text` — tokens saturados para borde/acento, variantes `-text` para texto pequeño.
+ **Contraste**: chips activos de la cartelera extienden `var(--bg)` al sufijo "dias"; labels JUL–DIC del minical y título "No puede cursar" pasan de `--text-dim` a `--text-faint`; ítems no obligatorios de vacunas `opacity 0.5` → `0.65`; texto de las pills (Avisos/Exámenes/General) en las variantes `-text`.
+ **ARIA**: "Ver Fechas" con `aria-label` alineado al texto visible ("Ver Fechas: todas las fechas de final"); los 14 toggles de cursando nombrados por materia ("Cursando: Anatomía"); `role="switch"` retirado de los toggles del arbol (exigía `aria-checked`); `aria-label` redundante retirado de las filas de universidades (el texto visible ya es el nombre).
+ **SEO/perf**: meta description en las 6 páginas + preconnects (proxy worker, unpkg, cartocdn); tiles de Leaflet @2x (`{y}{r}.png` + `detectRetina: true`).
+ **Datos (pedido del usuario)**: abreviaturas "Salud Pública I/II" → **"Salud Pub I/II"** y "Dx Imagenes I/II" → **"Dx Img I/II"** (`APP/materias.js`).
+ Evidencias: `FLOW/design-2026-10-18/108`–`112` (390px); reports de Lighthouse generados por chrome-devtools MCP.

### Ajuste — rótulos de ano del árbol (2026-10-18)

+ **`AÑO N` menor y más discreto (pedido del usuario: "es solo un label")**: `.year-header` pasa de `18px/700` en `--text` a **`14px/600` en `--text-muted`** (mobile 13 → **12px**), `letter-spacing` 2 → 1px. El borde inferior queda como separador.

## [0.10] — 2026-10-16

Ronda visual completa (auditoría + etapas 1–9 + correcciones de banner y mobile) desarrollada en la rama `design/visual-system` y mergeada en `main`.

### Corrección — aviso de privacidad incondicional (2026-10-16)

+ **Decisión del usuario**: el aviso "🔒 Este sitio no comparte tus datos…" debe aparecer **siempre** y solo cerrarse **manualmente** — no puede depender de `localStorage`, `fetch` ni de ningún script.
+ **Banner visible por defecto**: removido el `style="display:none"` inline del `#privacyBanner` en las **6 páginas** — ahora es puro markup + CSS (`display: flex` en `base.css`). Ningún JS lo muestra ni lo oculta; el botón ✕ lo cierra solo para esa vista.
+ **`version-check.js` desacoplado del banner**: ahora solo hace el auto-reload de versión (guarda `canStore` con probe, cooldown de 3s vía `lastReloadAttempt`, `return` antes de cada reload, protocolo `file:` ignorado). Antes el banner dependía del resultado del fetch — y el reload lo re-escondía ("aparecía y cerraba solo en 1 segundo", reporte del usuario).
+ **Verificado**: `flex` 37px en las 6 páginas @1440 (estable 4s+, sin reloads), 45px @390 con `hOverflow: 0`, cierre manual OK, y en primera visita (con el reload único de versión) el banner permanece visible durante todo el ciclo.
+ **Blindaje adicional (reporte del usuario en su Live Server, `localhost:5500`)**: el auto-reload de versión quedó **desactivado en `localhost`/`127.0.0.1`** (solo el sitio publicado lo mantiene). Reproducido e inspeccionado en Edge contra el propio Live Server del usuario: markup nuevo estable (`flex`, sin `display:none` inline), `lastVersion` converge tras UN reload y luego no hay más reloads; el síntoma "el aviso aparece y desaparece al recargar" era el caché de Edge sirviendo el HTML viejo en el self-reload. El banner, ahora visible por markup, ya no puede desaparecer por un reload.

### Optimización visual — etapa 9 (vãos, hover, tarjetas, mobile) en rama `design/visual-system` (2026-10-16)

+ **Vãos verticais (pedido del usuario)**: auditoria con detector de bandas vacías (>45px) a 1440 — index/arbol/universidades limpias; cartelera tenía 52px (bloque `#status` vacío) y extensión 5×47px de "fondos muertos" en cada fila del grid. Corregido: `hr` 10→**4px**, `.year-section` 14→**10px**, `.source-group` 16→**12px**, `#status` 12→8px + `#status:empty { display: none }`, `.vacunas-footer` 16→**10px**, `.card-links { margin-top: auto }` (links pegados al pie de las tarjetas estiradas).
+ **Hover de filas**: nueva regla `li:not(.app-navbar-list li):hover { background: var(--bg-hover) }` — antes NINGUNA fila de lista del app tenía feedback de hover.
+ **Índice en UNA columna (decisión del usuario)**: el `column-count: 2` de la etapa 8 dejó ~724px muertos al pie de la 2ª columna (las cajas altas no se dividen) y fue revertido. Altura con listas vacías: 3523 → **3076** (−13%); con estado de ejemplo (71 filas): 3073 @1440 / 6839 @390.
+ **Tarjetas de la cartelera — spec nueva (`DESIGN.md` §4.3)**: acento lateral por tipo (`:has(.tag-avisos/examenes/notas/general/otros)`), materia en 11px UPPERCASE, fecha 📅 con `--text-faint`, título 13px con clamp de 2 líneas, pills + botón "👁 leído" en una sola línea (`.pub-card-bottom`), hover con lift. **📅 de la fecha RESTAURADO** — la etapa 8 lo quitó por un artefacto de fuente del navegador headless, no era un bug real. Cards medidos: avg 93px (original 100 / versión rechazada 126).
+ **Mobile (reportes del usuario)**: cards saliendo de la pantalla a 360px — causa: `1fr` = `minmax(auto, 1fr)` con contenido nowrap → **`minmax(0, 1fr)`**; barra de controles en una fila con `flex-wrap` y botones slim (12px, 5px 10px, 30px); `#btnResetear` cortando texto a ≤320px — `overflow: hidden` anula el min-width del flex item → `flex: 0 0 auto` + `white-space: nowrap` + wrap en el padre. `hOverflow: 0` en 320/360/390.
+ **Banner "aparece y cierra solo" (reporte del usuario)**: el `location.reload()` de `version-check.js` se ejecutaba **sin `return`**, mostrando el banner justo antes de recargar; con `localStorage` bloqueado entraba en loop infinito. Arreglado con helper `showBanner()`, guarda `canStore` (probe + `file:`), escritura de las 2 claves en try/catch y `return` antes de cada reload.
+ **Alturas finales @1440**: index 3076 (listas vacías), arbol 900, cartelera 1793 (33 pubs, data-dependiente), universidades 1835, vacunas 1266, extension 2114; `hOverflow: 0` en 1440 y 390 en las 6 páginas. Evidencias `97`–`105` en `FLOW/design-2026-10-16/`.

### Optimización visual — etapa 8 (compactación vertical + pulido de tarjetas) en rama `design/visual-system` (2026-10-16)

+ **Compactación vertical**: se priorizó reducir el scroll en todas las páginas. Alturas medidas a 1440px: **index 3523 → 2302** (−35%: las cinco cajas ahora se reparten en 2 columnas con `column-count` a partir de 1250px), **universidades 2128 → 1835**, **vacunas 1659 → 1288**, **extension 2234 → 2086**; `arbol` ya entraba en el viewport (900). La cartelera no es comparable 1:1 porque su altura depende de las publicaciones que devuelve el Worker, así que su compactación se verificó elemento por elemento. `hOverflow: 0` en las 6 páginas a 1440 y 390.
+ **Contrato de densidad** documentado en `DESIGN.md` §4.2 (escala 2/4/6/8/10/12/16/24; filas `li` 3px 8px + 2px; `.box h3` 6px 12px; `hr` con token; celdas 9px; tarjetas 8–12px). Trade-off registrado: la tabla de Universidades vuelve de los 12px de la etapa 5 a **9px**, porque ahora la prioridad es menos scroll.
+ **Cartelera — pulido de tarjetas**: `.pub-card` con borde `--border` + radio 8px + `padding: 8px 10px` + hover `--border-strong`; `.source-header` 18 → **16px** (márgenes 20/10 → 12/8); `.subject-title` `1rem` → **14px** (estaba fuera de la escala tipográfica); pills de detalle 9 → 11px; la fecha ya no lleva el emoji 📅 (se veía como un cuadradito de color); el botón decía **"lido"** (portugués) → **"👁 leído"**.
+ **Vacunas — rediseño**: la lista de faltantes y el histórico pasan a **2 columnas** (`grid` `minmax(420px, 1fr)`) — antes cada fila ocupaba todo el ancho y el botón "Agregar" quedaba pegado al extremo derecho dejando un hueco muerto enorme; los tres encabezados (Faltantes / Histórico / Mapa) llevan ahora la tinta de estado de las cajas del índice; el encabezado de Faltantes agrupa título + `#globalVacunaFecha` en `.box-head-row`; el botón Reset queda alineado a la derecha (`.top-bar-vacunas` no existía como regla).
+ **Alerta/banner de privacidad (reportado por el usuario)**: `vacunas` no cargaba `APP/version-check.js` y `universidades` no tenía ni el markup ni el script, así que el banner "🔒 Este sitio no comparte tus datos…" no aparecía. Corregido en ambas páginas y verificado visible (37px a 1440; 43–45px a 390) en las 6 páginas.
+ **Extensión**: encabezado y tarjetas más compactos (padding 12px, gap 8–12px, márgenes tokenizados). **Árbol**: footer 28/36 → 16/20px y link con `--text-faint`. **Base**: `hr` deja el estilo del navegador (vão de ~16px → 10px con `--border`).
+ **Evidencias**: `76`–`89` en `FLOW/design-2026-10-16/` (compactación y banner, 1440 y 390).

### Optimización visual — etapa 6 (accesibilidad estructural) en rama `design/visual-system` (2026-10-16)

+ **`<main>` landmark en las 6 páginas**: antes solo existía `nav`. Ahora cada página (index, arbol, cartelera, universidades, vacunas, extension) tiene **un** `<main>` que envuelve el contenido principal; `nav`, modales, banner de privacidad y scripts quedan **fuera**. En `arbol` el contenedor existente pasó a ser `<main class="tree-page">` (la clase se conserva para no romper CSS/JS).
+ **Regla de `h1` ajustada** (`base.css`): la regla que oculta el `h1` pasó de `body > h1` a `body > h1, main > h1` — así el título sigue oculto aunque el contenido quede envuelto en `<main>`.
+ **Nombres accesibles en los controles**: el `<label>Año de ingreso:</label>` ahora apunta al input con `for="anioIngreso"`; se agregó `aria-label` a `#extensionNombre`, `#extensionHoras` (viven en `index.html`, no en `extension.html`), `#notifyEmail` (cartelera) y `#globalVacunaFecha` (vacunas). Todos los inputs del app tienen nombre accesible.
+ **Tokens en lugar de hex sueltos**: el `#globalVacunaFecha` tenía estilo inline con `#1a1a1a` / `#333` / `white` → `var(--bg-hover)` / `var(--border)` / `var(--text)`.
+ **Verificado con el loop de screenshots** en desktop 1440 y mobile 390 (6 páginas): `mains: 1`, `navs: 1`, `h1` oculto y `hOverflow: 0` en todas; los anchos medidos coinciden con el layout previo (1094px = 1440 − 12% en las páginas con margen, 1440px en universidades). Evidencias: `64`-`69` (1440) y `70`-`75` (390) en `FLOW/design-2026-10-16/`.

### Optimización visual — etapas 5 y 7 en rama `design/visual-system` (2026-10-16)

+ **Etapa 5 — densidad de la tabla de Universidades**: `.uni-table th` pasó de `padding: 10px 12px` a **`12px`** y `.uni-table td` de `9px 12px` a **`12px`** — la altura de fila medida sube de ~31px a **57px** (se mantienen el `padding-left/right: 10px` en ≥1250px y el `8px` en mobile). Los bordes `#222` del sector y de la cabecera pasaron a `var(--bg-input)` (prácticamente el mismo valor: `#222222`). El contraste del texto denso ya venía resuelto por la etapa 3 (`--text-muted` en siglas/ciudad/métricas, `--text-faint` en pendientes).
+ **Etapa 7 — `user-select: none` global: REVISADO, se mantiene.** Es una exigencia explícita del usuario, documentada en el propio código (`universidades.css`: *"user requirement: text selection disabled on these pages"*). No se toca; queda anotado en `DESIGN.md` §11 y en el TODO para que nadie lo "arregle" por error.
+ **Deuda registrada (TODO):** `universidades.css` conserva hexes neutros fuera de `variables.css` (`#141414`, `#151515`, `#c0c0c0`, `#fff`, `#666`, `#555`) — cambiarlos exigiría tokens nuevos de superficie y verificación visual, así que quedan como tarea aparte.
+ **Evidencias**: `62-universidades-table-1440.png`, `63-universidades-table-390.png` en `FLOW/design-2026-10-16/`.

### Optimización visual — etapa 4 (escala tipográfica) en rama `design/visual-system` (2026-10-16)

+ **Etapa 4 — escala tipográfica consolidada (16 valores → 8 degraus)**: el barrido de `font-size` en `APP/*.css` más el censo del DOM renderizado detectaron 16 tamaños distintos (`7 · 7.5 · 8 · 8.5 · 9 · 10 · 11 · 12 · 13 · 14 · 15 · 16 · 18 · 20 · 22 · 24`). La escala final queda documentada en `DESIGN.md` §3: **`9 / 11 / 12 / 13 / 14 / 16 / 18 / 22`** con papeles fijos (9 micro, 11 leyenda/piso del texto informativo, 12 etiqueta, 13 UI, 14 cuerpo, 16 énfasis, 18 título de sección, 22 título de página). El micro-tier de **8px se mantiene como excepción acoplada a la geometría** (`.minical-month-label` y badges internos de los nodos) porque vive dentro del paso de grilla de 13px (`--minical-step` ↔ `MINICAL_STEP_PX`).
+ **Normalización de base (`base.css`)**: `input, button, select, textarea { font-family: inherit; font-size: 13px }` + `h1 22px / h2 18px / h3, h4 16px` — elimina los tamaños por defecto del navegador que se filtraban en el censo (13.33px en controles; 19.5 / 17.6 / 19.2 / 32px en títulos).
+ **38 sustituciones en 6 hojas** (`style.css`, `arbol.css`, `cartelera.css`, `extension.css`, `universidades.css`, `nav.css`) + 9 arreglos puntuales de valores en `rem` fuera de escala (`cartelera.css`: `h1` 1.2rem→22px, `.source-header` 1.1rem→18px, `.modal-content h2` 1.1rem→18px, `.modal-close` 1.2rem→18px, `.catedra-change-btn` 0.85rem→13px, `.subject-title` 0.9rem→14px; `style.css`: `.box h3` 1.1rem→18px) y los dos `style` inline de `arbol.html` (10px→11px, además de sacar los hex `#666`→`var(--text-faint)` y `#22d3ee`→`var(--cursando)`); `.modal-close:hover` también pasó de `#ff4444` a `var(--danger)`.
+ **Regla nueva:** no usar `rem`/`em` en `font-size` — usar px de la escala (los `rem` eran la vía por la que entraban 14.4 / 17.6 / 19.2px).
+ **Verificación**: censo del DOM contra la lista blanca de la escala → `badCount: 0` en las 6 páginas a 1440px y en index/arbol/cartelera a 390px; `hOverflow: 0` en todas. Evidencias fullPage en `FLOW/design-2026-10-16/` (`51`-`56` barrido, `57`-`61` post-fix desktop/mobile).

### Optimización visual — etapas 1-3 en rama `design/visual-system` (2026-10-16)

+ **Etapa 1 — vocabulario de botones unificado**: radio **6px** en TODOS los botones (antes convivían 3/4/6/20px), `font-size: 13px` / `weight 500`, paddings `8px 14px` y alturas mínimas 34px. Variantes documentadas en `DESIGN.md` §4.1: estándar (secundario neutro), chip compacto, destructivo (contorno `--danger`, mantiene hold-to-confirm), primario RELLENO reservado al estado activo/seleccionado, botón de icono 24×24. Eliminados los hex sueltos: `#fff`→`--text`, `#f87171`/`#ff4444`/`#ff6666`→`--danger`, `#555`→`--border-strong`, `#1a1a2e`→`--bg-hover`. Reglas tocadas: `style.css` (9 — `.btn-help`, `.btn-reset-hold`, `.btn-primary`, `.btn-calendario` aplanado sin glow cian, `.catedra-select`, `li button`, `.btn-star-optativa`, `.btn-warning-faltantes`), `arbol.css` (4 — `.btn-legend`/`.btn-help`/`.btn-cartelera` y `.node-btn` con mínimo 24px), `cartelera.css` (9 — `.filter-btn`/`.group-btn`/`#refreshBtn`/`#markAllBtn`/`#notifyBtn` con hover neutro en lugar de tint de color, `.selector-close-btn` y `.unsubscribe-btn` destructivos, `.btn-leido`/`.btn-desmarcar` a 11px). Verificado a 1440 y 390 sin overflow horizontal.
+ **Etapa 2 — etiquetas de año del Modo Árbol**: `.year-header` (`arbol.css`) usaba 14px en `var(--cursando)` — color de ESTADO usado decorativamente → **20px / weight 700 en `var(--text)`**, y en mobile 10px → 13px. Ahora se lee como encabezado de sección y no compite con el significado de "cursando".
+ **Etapa 3 — auditoría de `--text-dim` (#666666, 3.66:1, reprueba AA)**: 12 usos informativos pasan a `var(--text-faint)` (#888888, 5.9:1) — `.venn-hint`, `.venn-filter`, `.ficha-section h4` + otro bloque de títulos uppercase, `.vacunas-footer a`, `.empty`, `.no-pubs-text`, `.subscribe-year-divider`, `.uni-filter-status`, 2 títulos uppercase de filtros y `.uni-footer-note`. Se MANTIENE `--text-dim` en: bordes/fondos (estructural), estados desactivados (`no-puede-cursar`, `.uni-btn-plan:disabled`), glifos de icono, etiquetas de 8px del mini calendario y la atribución de Leaflet.
+ **Evidencia de las etapas 1-3**: capturas desktop/mobile en `FLOW/design-2026-10-16/` (`44`-`50`, gitignored) + mediciones: alturas 24-36px, radio 6px uniforme, `.year-header` 20px/700 `rgb(229,229,229)`, `.uni-footer-note` `rgb(136,136,136)`, `scrollWidth == innerWidth` en 1440 y 390.

### Sistema de diseño + auditoría visual (2026-10-16)

+ **`DESIGN.md` (nuevo, raíz)**: contrato visual del proyecto — identidad "Deep Black" (tema único oscuro, sin tema claro), tabla de la paleta de `APP/variables.css` con contraste medido contra `#000`, escala tipográfica real medida + escala objetivo, grilla de 4px, layout/responsivo (breakpoints 768/769/1250), estados, piso de accesibilidad, emojis como lenguaje de iconos (✅/🟧/🔄/⚠️ = canónico), loop de verificación obligatorio con screenshots y lista de pendientes. Autoridad: código > DESIGN.md > canon global.
+ **Piso de accesibilidad — alvos de toque**: `.btn-warning-faltantes`, `.btn-star-optativa`, `li button` (`APP/style.css`) y `.privacy-close` (`APP/base.css`) recibieron `min-width/min-height: 24px`. Medición en `index` (1440px): **43 → 0** elementos por debajo de 24px (en mobile ya había 40px en el media query). Verificado sin overflow horizontal en 390 y 1440.
+ **Reduced motion: DESCARTADO** (decisión del usuario, 2026-10-16): este sitio **no** implementa `prefers-reduced-motion`; las animaciones (`minical-blink` del día actual, `fadeIn` de modales) son parte de la identidad y no se desactivan. No volver a agregar ese media query. NOTA: README (07/07/2026) lista "reduced-motion" como optimización mobile, pero ninguna regla quedó en el CSS actual — esa mención está obsoleta.
+ **Evidencia de la rodada**: 8 capturas baseline (desktop 1440 / mobile 390 de index, arbol, cartelera, universidades, vacunas) + 2 capturas "después" en `FLOW/design-2026-10-16/` (gitignored), junto con las mediciones objetivas (tamaños de fuente distintos, alvos <24px, overflow, reglas de motion).
+ **Pendientes anotados** en `TODO.md` → "Backlog general": estandarizar botones (Cartelera/Index), etiquetas de año del Modo Árbol (usan `--cursando`, color de estado), densidad de la tabla de Universidades, consolidar la escala tipográfica (10 → 8 pasos), auditar usos informativos de `--text-dim` (3.7:1) y `<main>` en las 6 páginas.

### Added
+ Finales: **pipeline SIU Guaraní** — `tools/fetch-finales.js` actualiza `finales.json` desde el calendario oficial (público, server-rendered con filtros, sin login/browser): mapea mesas→códigos (`MESA_ALIASES`), mesas conjuntas "Regulares y Libres" → AMBAS keys, crea cátedras faltantes (SEM91 Semiología A–F y MI291 A–C ausentes, R9002 Módulo II vacío), merge en dos pasadas (unión de fechas por cátedra antes de escribir), conserva fechas pasadas (evidencia de libre) y descarta las futuras de la tabla legada. Aplicado 2026-10-09: 402 rows reales (69 tocando Libre), 94 grupos, 0 unmatched, 300 fechas legadas futuras eliminadas.
+ Finales: **regla de inscripción 5 días + fechas por cátedra** (`FINALES_INSCRIPCION_DIAS`, app.js) — la inscripción cierra 5 días antes del examen; el card muestra cada fecha mientras es inscriptible (≥5 días) y con <5 salta a las próximas 3 ABIERTAS por cátedra. Las fechas NUNCA se unifican entre cátedras (dedup cross-cátedra removido): "Finales: A: 19/oct, 10/nov · B: 19/oct, 13/nov · C: 23/oct". `catedraCorta()` ("Anatomía A"→"A", "Genética-Libre"→"Libre"), urgente = cierre ≤2 días, `obtenerTodasFechas` removido (huérfano).
+ Worker: **recordatorio de finales 2×/año** (sin comparación de contenido — las fechas se actualizan de facto cada semestre): 1er día hábil de febrero + 1er día hábil post-receso invernal (ancla 03/08), flag KV por semestre (`finale-reminder-<año>-verano/-invierno`), email pide correr la herramienta local. `/test-finales` removido; `/test-finales-send` = forzar el email. Worker v 4ef0e31d. Proceso del agente (cómo interpretar el reporte del tool): `FLOW/finals-cycle.dot` reescrito.
+ Página principal: **selección de texto deshabilitada** (`body user-select:none` en style.css, inputs siguen seleccionables).
+ README: sección **"Fechas de Finales — Detalles"** — fuente Guaraní, regla 5 días, y la ⚠ relación popup "Ver Fechas" ↔ página principal (el selector de cátedras persiste en `catedrasSeleccionadas` y filtra las fechas del card; documentada también en comentarios de app.js).
+ Diagnóstico de uso do Cloudflare Free Tier em `REF/cloudflare-usage.md` (fora do git): limites oficiais (KV 1k writes e 1k lists/dia = gargalo real), mapa de consumo por endpoint, matemática por aba aberta (poll 30s consome ~1 write + 1 list/30s → 1 aba ~4,2h = 50% do dia), causa provável do pico de 04/10 (badge online em `nav.js`/`universidades.js`), bugs latentes (cron sem paginação de `list()`; lock 5s < poll 30s). §6 = **plano otimizado** (análise O1–O6 + O7 novo): fundir heartbeat+counts (O1), poll 60s (O2 rev.), lock 1h (O3), higiene do cron (O4), memo Cache API 60s (O5), presença → D1 LITE (O6 red.), pausa em aba oculta (O7). Resultado: KV writes/lists → ~0; D1 100k writes/dia absorve; nenhuma implementada ainda.
+ Vacunas: **dTpa condicional** — exigida solo al poder cursar Pediatría (PD001, 5º año); antes solo dT (`requiereDtpa()` en `APP/vacunas.js`; materias.js + state-cache.js + requisitos.js ahora cargan en vacunas.html). Antes de eso la dTpa se muestra atenuada y sin ⚠.
+ Vacunas: **vacunas opcionales del Calendario Nacional 2026** (fiebre amarilla 1 dosis de por vida — OMS, hepatitis A, varicela, neumocócica VNC20, meningocócica, FHA Candid#1) — listadas atenuadas (opacity 0.5), sin ⚠, con botón Agregar.
+ Vacunas: **Mapa de Vacunas y Cepas interactivo** — capa de círculos por patógeno (bacterianas/virales, nombre dentro) + contornos por vacuna englobando sus patógenos (dT ⊂ dTpa ⊂ Quíntuple anidados; Hep B solapa Quíntuple). Filtros por patología (22 checkboxes) ocultan las vacinas correspondientes. Clic en un contorno → **ficha educativa** (UNA por vacuna del calendario: tipo(s) y marcas como tags, esquema, indicación, patógenos, en desarrollo/estado del arte, enlaces MSAL/OMS). Datos en `APP/vacunas_fichas.js` (19 vacunas, 23 patógenos). Layout calculado a mano (venn.js/d3 probados y descartados — innecesarios para el diseño final).
+ Vacunas: **footer de fuentes oficiales** — Calendario Nacional de Vacunación (MSAL), SADI, ANLIS Malbrán.
+ Modo Árbol: **tag "Libre" en optativas** (esquina inferior izquierda, alineada con el texto del nombre) — verde cuando el calendario vigente (`finals.json`) tiene fechas "Libre" de la cátedra (dinámico, `cargarLibreFinales()`); naranja para libre histórico sin fechas actuales (`OPTATIVAS_LIBRE_HISTORICO`, vacía). Research 2026-10-09: PDFs oficiales 2024 y 2025 (Abr–Dic + Feb–Mar) + Anexo I Res 465/18 — verdes: CE001, GE001, HM001, IM001, NEUAT, T0100, TIN01; ninguna optativa perdió el libre. Tooltip del card: "Puede rendir el final libre".
+ Modo Árbol: **markers 🟡/⭕ con hover propio** — dejan de ser prefijo de texto y pasan a span con `title` ("Te falta 1 materia para cursarla" / "Puede cursar pero no rendir final"); tooltips de los cards ya no repiten el nombre de la materia (redundante).
+ Cartelera: persistencia del modo de agrupación (Por materia / Cronológico) en localStorage — clave `carteleraViewMode` (`"subject" | "chrono"`); botones `.group-btn` restauran el modo al cargar.
+ Modo Árbol: **Mini calendario** dentro del tree-top-bar (en el espacio vacío entre el toggle y los botones; en móvil pasa abajo como fila completa) — `arbol.html` + `APP/calendar_data.js` + `APP/minical.js`. Strip de 53 semanas (lun–dom, gap entre meses) con un emoji por semana: ⚫ verano, 🔘 período letivo, 🔵 receso invierno, 🟡 inscripciones obligatorias, 🟣 optativas, 🟠 ingresantes, 🟢 semana actual (overlay intercalado). Tooltip en hover/tap: rango de fechas + eventos + escalonamiento por año/filtro. Una sola línea, centrado en la semana actual, drag horizontal sin scrollbar (Pointer Events).
+ Mini calendario: **ventanas 2026 verificadas contra la cartelera oficial** (noticias 241/248/249/255/260/264/270): W0 1º año 11–13/03 11h (SIU); W1 14–15/04 escalonado; W2 08/06 (cierre no publicado → placeholder 10/06, research); W3 04–14/08 (1º año cierra 05/08); W4 06–09/10. Optativas COMPLETAS 1º–4º bim: WO1 formulario SAE 31/03→01/04; WO2 09–10/06 (≥30/≥17/sin filtro); WO3 11–13/08 (corregido por asueto 12/08); WO4 08–09/10. Receso invernal UNLP 20/07→02/08 (oficial). Ingresantes 09/11→11/12. Único pendiente `research:true`: cierre W2.
+ Mini calendario: **períodos fijos oficiales** (PNG `calendario-academico-2026.png` de la FCM, leído por subagente Gemini): verano hasta 22/03, letivo 23/03→18/07 y 03/08→05/12, receso 20/07→02/08; bimestres 06/04→13/06, 15/06→18/07, 03/08→10/10, 12/10→05/12; anuales 23/03 (1º año) / 20/04 (2º+)→21/11. Sufijo "(fecha aproximada)" removido del tooltip.
+ Página principal: **mini calendario debajo de la barra de progreso** (`index.html` + skin caja en `style.css`). Componente movido a `base.css` (compartido; árbol mantiene skin transparente inline en tree-top-bar). Tooltip con clamp horizontal dentro del contenedor + modo "below" (hacia abajo) cuando no hay espacio arriba (navbar fijo) — nunca sale de la página.
+ Página principal: **tag "Inscripción" después del nombre** en los ítems Puede Cursar (obligatorias + optativas + favoritas) cuando la ventana está ≤14 días o abierta — tooltip nativo con la ventana; se recalcula en cada render.
+ Modo Árbol: el sticker "Inscripción" **no cubre más los botones del card en PC** — `padding-bottom: 20px` extra en hover/selección (regla `:has()` en `@media (hover:hover) and (pointer:fine)`), acompaña el crecimiento de `.node-actions` (max-height 0→30px).
+ Modo Árbol: sticker **"Inscripción"** (esquina inferior derecha) en materias Puede Cursar / Optativa (puede cursar) cuando su ventana de inscripción está a ≤14 días o abierta — reglas por categoría (anual→W1, 1er año anual→W0 marzo, cuatrimestral→W1+W3, bimestral→todas, optativa→WO1–WO4; overrides: Salud Pública I HG001→W3, HG002→W1). Tooltip del nodo muestra la ventana. Desaparece automáticamente al cerrar la ventana.
+ Worker: **monitoreo mensual de inscripciones** (día 1 de cada mes) — `checkInscripciones()` hace diff de texto de `med.unlp.edu.ar/index.php/inscripciones` + `/ingresantes` contra snapshot KV y avisa al admin por email ante cambios (recordatorio de actualizar `calendar_data.js`). Endpoints: `/test-inscripciones` (diagnóstico sin email), `/test-inscripciones-send` (forzar). Proceso en `FLOW/minical.dot`.

### Changed
+ Worker + frontend: **optimización del uso del Cloudflare Free Tier** — el badge online consumía 1 write + 1 list de KV cada 30s por pestaña (free: 1k/día de cada; 1 pestaña ~4,2h = 50% del día). Presencia online migrada a **D1** (tabla `presence`, expira a los 3 min, cleanup en cron); `/heartbeat` responde `{online, visits}` (1 request en vez de 2, `GET /online` queda memoizado como compat); conteo memoizado 60s en Cache API (`getCounts()` — 0 lists/reads por pestaña); lock de visitas 5s→1h; poll 30s→60s con pausa en pestaña oculta (`visibilitychange`, `nav.js` + `universidades.js`); cron: paginación real de `list()` (bug latente >1000 keys) + skip de keys internas (`:`) + `max_online` vía D1. KV queda solo para suscripciones/snapshots/contadores diarios (~0 writes del badge). Worker deployado (v c3997396). Diagnóstico completo en `REF/cloudflare-usage.md` (fuera del git).
+ Materias: "Medicina Interna I" (MI191) y "Medicina Interna II" (MI291) pasan de `categoria:"anual"` a `categoria:"cuatrimestral"` (120→60 pts c/u en el progreso; `horas` sin cambios).
+ Materias: "Pediatría" (PD001) pasa de `categoria:"anual"` a `categoria:"cuatrimestral"` (120→60 pts en el progreso; `horas` sin cambios).

### Fixed
+ Modo Árbol: el contorno de color izquierdo (`.node-border`) no crecía junto con el card en hover/selected de nodos con sticker — el `padding-bottom: 20px` estaba en el card y el flex-stretch del border no cubre el padding del container; el padding pasó a `.node-content` y el border ahora estira junto (verificado: +17px card = +17px border).
+ Charset: escaneo general UTF-8 del repo — 4 archivos corruptos. `APP/extension_data.js` (visible: descripciones de proyectos) y `REF/correlativas optativas/optativas.csv` re-codificados Latin-1→UTF-8 (81 y 155 acentos recuperados). 23 comentarios de `APP/style.css` + 2 de `APP/arbol.css` con U+FFFD reconstruidos (extensión, matéria, seção, colapsável, botões, mínimo, título, Cómo usar / Modo Árbol). BOM removido de `style.css` y `version.json`. Verificación final: 0 UTF-8 inválido, 0 U+FFFD, 0 BOM, 0 NUL; `node --check` OK en los 18 JS.
+ `deploy.ps1`: bump de `version.json` ahora escribe UTF-8 **sin BOM** (`[IO.File]::WriteAllText` + `UTF8Encoding($false)`) — el `Set-Content -Encoding UTF8` de PowerShell 5.1 reintroducía el BOM en cada bump, deshaciendo el fix de charset.

### Removed
+ AGENTS.md: sección **IMPLEMENT** eliminada — AGENTS queda solo con orientación general; pendientes → `TODO.md` (nueva sección "Backlog general del proyecto"), completado → `LOG.md`. Overview reconstruido con métricas verificadas (tree-sitter + conteos): script load map por página, líneas/rol por archivo (datos vs lógica), módulos compartidos.

## [0.09] — 2026-09-29

### Added
+ "Otras Universidades" page (`universidades.html`): navbar fixed (clon visual del app-navbar; HOME → "← Modo Árbol" + título; PLAN → |← Volver| título centrado |Otras Universidades ▾ dropdown|). Home = mapa + filtros + tabla. Árboles de solo lectura con planes REALES, sub-filas automáticas, duración solo si verificada; conexiones ocultas por defecto, al seleccionar: prerrequisitos silver + dependientes cian. user-select deshabilitado, hash routing (#uba/#unc), UNLP → Modo Árbol, zero localStorage (.uni-* prefix). Footer link en Modo Árbol. Investigación en TODO.md. **Página con 24 universidades** (ver Removed).
+ Universidades: sistema de estados de materias en los árboles (solo sesión): botón 🔘→🟢 en TODAS las materias (PC: clic; móvil: mantener 1s). Contorno azul = "puede cursar"; iniciales nunca se resaltan. Recompute por clases en el DOM, sin redibujar el SVG.
+ Universidades: nota de ingreso arriba de cada árbol (`plan.ingresoNota`) + línea de info (nombre del plan + fuente) debajo del árbol.
+ Universidades: registro centralizado — todo vive en el objeto de cada universidad en `universidades_data.js` (`region` + `stats` + `lastReviewed` inline; mapa `UNI_REGIONS` eliminado). Nueva herramienta `tools/validate-universidades.js` (schema, correlativas, consistency, staleness). Correr antes de commits: `node tools/validate-universidades.js`.
+ Universidades: ciclo de revisión — campo `lastReviewed` (fecha ISO) por universidad; se actualiza en cada verificación; revisión cada ~2 años (política: solo info ≤2 años, si se agotan fuentes el campo queda null).
+ Universidades: investigación UBA + UNLP (Fase 2): QS Medicine 2026 (UBA 1/133, UNLP 3/501-550), español C1/B2, método Tradicional UNLP (RM 578/25), costo de vida Numbeo sin margen, immigrantPct UNLP 38.5% (anuario SIU-Araucano via infoplatense). Detalles y GAPs en TODO.md §2.6.
+ Universidades: fuente de ranking → **QS Subject MEDICINE 2026** (Excel en REF/) con fallback **EduRank Medicine 2026** (edurank.org/medicine/ar/) para universidades fuera de QS.
+ Universidades: veredicto de agentes de investigación — LING: alta calidad (retry si vacío). Gemini: **Google BLOQUEADO** (sin search grounding) — bypass real: navegador Edge del usuario vía edge-devtools.
+ Universidades: batch de estadísticas Fase 2 — `distanceToCapitalKm` 24/24 (haversine → CABA), `careerYears`, `subjectCount` (Hornero + oficiales), `rankingSource`, `studentCount` 24/24 verificado contra Cuadro 2.1.16 SPU Anuario 2024 (alcance carrera Medicina). Validator: 0 errors.
+ Universidades: `webUrl` de TODAS las filas → página oficial de Medicina (verificado HTTP 200 + 'medicina'; Edge para TLS roto). Excepciones http (WARN): unchaus, unsalta; unlar caído desde la red local.
+ Universidades: **`livingCostUsd` 24/24 completo** — batch por delegación, sin margen ×1.2 (decisión del usuario). Solo Córdoba con Numbeo real (825, HIGH); resto Estimated LOW/MEDIUM. Validador: 0 errores.
+ Universidades: **`immigrantPct` 13/24** — 11 valores de la tabla del usuario (EduRank 42 escuelas, alcance universidad) + unlp 38.5 y uba 28 conservados (alcance facultad/carrera, fuentes propias); unlar <2% (cota sin número exacto → null + fuente en TODO §2.6). 11 null documentados.
+ Universidades: **`teachingMethod` 14/24** — vocabulario único del usuario (PBL / Tradicional / Híbrido; doble opción → Tradicional). PBL: UNLaM, UNR, UNL, UNCuyo, UNS, UNER. Tradicional: UNLP, UBA, UNT, UNNE, UNMdP, UNComahue. Híbrido: UNC, UNSa. 10 null.
+ Universidades: **`spanishLevel` 7/24** — batch Fase 2 (unc B2, unr Certificado, uncuyo B1/B2, unlar CELU, unaj B2 + las 2 previas). Convención: CEFR directo; certificado sin nivel → 'CELU'/'Certificado'; CELU intermedio → 'B2'. Falsos positivos descartados (unpaz, UNS, UNL).
+ Universidades: **`graduationRate` + `avgGraduationYears` (clave nueva) — known gap documentado** (decisión del usuario): research exhaustiva = NO existe fuente pública per-universidad en Argentina para "egreso en tiempo teórico" ni "duración real promedio". Solo cifras nacionales (26,6% grado 2023 / 25,1% 2022 / 29,6% 2021). Schema: `avgGraduationYears` en STAT_KEYS (13, rango 1-20), 24 filas null explícito → TODO.md §2.6.
+ Universidades: **UNRN registrada** (Medicina Sede Andina, San Carlos de Bariloche; Plan 2021 Res. ME 350/22, 6 años, 143 alumnos Cuadro 2.1.16 SPU, dist. capital 1346 km haversine).
+ Universidades: **ficha + "📋 Mostrar en la tabla" en el modal del mapa** — "📊 Datos de la tabla" (10 columnas con formateos y tooltips) + enlace que cierra el modal, enfoca y hace scroll suave a la fila con pulso cian (`scrollToUniversityRow()`, reverso del 📍). Modal `max-height:85vh` + scroll.
+ Universidades: zoom adaptativo del 📍 (criterio KM): distancia a capital ≤100km (cluster CABA/GBA/La Plata) → z9; aisladas → z8 — pins vecinos visibles sin zoom-out.
+ Universidades: control **⤢** en el mapa (debajo de +/-) — `fitBounds` a todas las universidades.
+ Universidades: botón **Filtrar** encima de la tabla (estilo e-commerce, solo sesión) — 5 sliders de doble puño en una sola pista (costo vida, alumnos, extranjeros, ranking, dist. capital; límites por los valores reales de la tabla y valor visible; **ranking con eje invertido: #1 a la derecha**) + checkboxes español/método **marcados por defecto — desmarcar excluye** (opción "—" = sin dato); contador "X de 24" + "Limpiar filtros"; slider movido oculta las filas "—"; **el mapa refleja el filtro: pins fuera del requisito se atenúan (25%)**; compatible con el ordenamiento.
+ Tabla: 12 columnas ordenables (Universidad, Ciudad, 10 métricas) — ciclo 3 estados asc→desc→orden original, nulls siempre al final, indicador ▲/▼ + aria-sort.
+ Universidades: contraste de texto de la tabla mejorado (WCAG AA) — th/-ciudad/-metric de `--text-dim` (3.3:1 FAIL) a `--text-muted` (6.7:1) + `tabular-nums` en métricas; `--text-faint` para celdas "—".
+ README: sección **"Licencia y Uso"** — código abierto para uso PERSONAL, compartir/copiar CON créditos, comercialización PROHIBIDA. + sección "Otras Universidades — Fuentes de investigación" (veredictos de existencia, rankings, Cuadro 2.1.16, Hornero, Numbeo sin margen, fuentes bloqueadas).

### Changed
+ Universidades tabla: simplificada — Universidad solo sigla (nombre completo en hover), Ciudad solo región abreviada; 10 columnas de métricas; scroll horizontal con primera columna sticky.
+ Universidades mapa: maxBounds ampliados + `maxBoundsViscosity` 0.35 + `dragging: { inertia: false }` — el límite anterior frenaba el arrastre vertical.
+ Tabla: scroll VERTICAL interno eliminado (la tabla extiende la página); cabecera sticky bajo el navbar ≥1250px. Fix transbordo del header (causa raíz doble): (1) base.css da al body `margin: 12px 12%` — la página perdía 24% de ancho → body de la página a `margin: 12px 0` (solo HOME a ancho completo) y (2) el trim de padding ≥1250px se movió después de las reglas base th/td (empate de especificidad). **Vista de PLANES conserva las márgenes del Modo Árbol** (`#uniTreeView { margin: 0 12% }` ≥769px).
+ Universidades: **UNR reestructurada en BLOQUES/ciclos** (estructura del usuario, digraph « Plan de Estudios 2001 »): 5 secciones SIN `anio` (Ciclo de Promoción, Área Instrumental, Prevención, Diagnóstico, Práctica Final), 20 materias, 42 conexiones SVG = exactamente el digraph. Render de bloques: `uni-year-header` muestra SOLO la `etiqueta` cuando falta `anio`; modal 📅 usa `stats.careerYears`.
+ Universidades: duración « anual/cuatrimestral/bimestral » oculta cuando falta — no se crea el span `.uni-node-duracion` sin `materia.duracion`.
+ Universidades: planes sin correlativas (simplified) pierden toda interacción de selección — cursor default + hover neutralizado vía `.is-simplified` en `#uniTreeContent`. Planes FULL conservan selección + estado.
+ Universidades: columna **"% Intern." → "Extranjeros"** en tabla, ficha del modal y slider de filtros.
+ Universidades: **contador de visitantes en el navbar** — badge « 🟢 online/hoy » (mismo worker + clave `visitorSessionId` que nav.js) en HOME y PLAN; heartbeat 30 s.
+ Universidades: **texto y espacio sobre el mapa eliminados** — header `.uni-header`/`.uni-subtitle` removido; el mapa arranca debajo del navbar.
+ `livingCostUsd` sin margen ×1.2 (decisión del usuario): UBA 1545, UNLP 700 — alquiler + gastos Numbeo puro.
+ Universidades: **unvime facultade corregida** → "Escuela de Medicina" (sitio oficial) + careerYears 6 (Plan R.R. 822-2018). unchaus facultade confirmada (resoluciones oficiales DCBA); unlar provisional (sitio caído en ambas redes).

### Removed
+ Otras Universidades: **UNFV y UNMoreno removidas** — UNMoreno sin Medicina en oferta oficial (unm.edu.ar); UNFV = institución fantasma (proyecto absorbido por la UNAJ en 2009, wiki 404). UNSAdA evaluada y NO registrada (oferta oficial sin Medicina). Total: 24 universidades, validador 0 errors.

### Fixed
+ Universidades: el mapa pasaba por ENCIMA del navbar fijo al scrollear (panes internos de Leaflet: z-index hasta 800 vs navbar z100). Navbar ahora a z-index 1000; el modal sigue por encima (z2000).
+ Universidades: corrección factual en `ingresoNota` UNC — decía "Sistema Cardiovascular I y II"; las materias reales del 1er año son **Salud Comunitaria I y II**.
+ Universidades: flechas parpadeando al seleccionar materias — llamada duplicada de `applyUniSelectionVisuals()` en `selectUniNode()` (disparaba la transición sobre paths viejos). Eliminada la duplicada + removida la `transition` de `.uni-connection-line`. Verificado: 0 mutaciones del SVG en reposo.
+ Finales monitoring system (`worker.js`): automated detection of exam date changes from the official UNLP HTML table. `parseFinalesHtml()` → subject→dates map; `checkFinales()` fetches → hashes → diffs → admin email. Cron: 1st/15th via `scheduled` handler. KV snapshot `finale-snapshot`. Endpoints: `GET /test-finales`, `POST /test-finales-send`. + `FLOW/finals-cycle.dot` process map.
+ Finales data: merged 8 split entries in `finales.json` (GE001, IM001, IMD01, NEUAT, LCM01, H0001, F9002, IAA01). Renamed T0100 generic → "Regular". Removed misplaced Nutrición Clínica from BC002.
+ Finales inline display: optativas show correct label ("Libre:"/"Regular:") based on `catedrasSeleccionadas`; click toggles modalities inline. 3-day registration filter. Set-based dedup when Regular+Libre share dates. Removed dead `!== 'Regular'` guards.
+ Visitor counter daily dedup now **per device (IP)** instead of per browser session (`worker.js` `/heartbeat`). Race condition fixed: serialized via Cache API lock (`max-age=5s`) keyed on `ip+date`. `ADMIN_IPS` → `['192.168.0.27', '190.17.188.134']`. Session IDs no longer use `'admin-'` prefix (IP-based detection via `cf-connecting-ip`). `visitorSessionId` moved from `sessionStorage` to `localStorage` (same device counts once/day).
+ iPhone CSS: `max-height: 9999px` in `.sub-content`/`.box-content` collapse (iOS clipping); `100dvh` fallback in video overlay; `overflow-x: hidden` before `clip` in `base.css` (iOS < 15.4); removed global `user-select: none`; `touch-action: manipulation` moved from global to interactive elements only (`cartelera.css`).

## [0.08] — 2026-09-10

### Added
+ Extension data cleanup: removed dead `evidencia` property (never referenced by `extension.js`). Added Instagram link for Parto respetado (`partorespetado.unlp`).
+ AGENTS.md rewritten in English: concise agent guidance structure (Guidelines, Overview, Data Structure, Core Logic, State Management, UI Conventions, Development Rules, Page Architecture, IMPLEMENT). Verbose technical details moved to README.md "Arquitectura Técnica" section.

### Fixed
+ When marking a subject as approved/regularized/reset, the `cursando` state is now cleared to prevent duplication in Cartelera. `arbol.js`: `setSubjectState()` now includes cursando cleanup + cache invalidation. `app.js`: new `clearCursandoForSubject()` called in 5 state buttons.
+ Removed "Horas Optativas Acumuladas" field (duplicated with progress bar). Toggle "Abreviar nombres" moved to top-bar (before "¿CÓMO USAR?"). CSS `.optativas-box`/`.horas-count`/`.horas-label` removed. `actualizarHorasOptativas()` eliminated from `app.js`.

### Changed
+ Unified navbar font-size + line-height `!important` on `.app-navbar-link` desktop + mobile (`nav.css` L154-155). Font cascade fix: `style.css` `li:not(.app-navbar-list li)` excluded from navbar. Duplicate scrollbar blocks removed from `arbol.css` (~20 lines).
+ Topbar layout: uniform `min-height:37px` on all buttons, `gap:8px`, `margin-bottom:8px`. Toggle-switch `margin-right:auto` pushes optativas left. Same layout desktop + mobile.
+ Button height unification: `style.css` `.btn-help` + `.btn-reset-hold` height 40→37px, line-height 38→35px (matches `arbol.css` `.tree-top-bar` rules).
+ `arbol.css` cleanup: removed duplicate `* box-sizing` (3 lines), scrollbar blocks (~20 lines), orphan `.tree-top-bar h1 font-size` rule. Kept `html overflow:visible` + `body overflow-x:hidden` (single scroll).
+ Optativa arrows: removed early-return purple blocks in `getConnectionVisualStyle()` — optativas now use same 4-case system (gray/white/green-dashed/green-solid) as obligatory subjects.
+ `prefers-reduced-motion`: removed from `arbol.css` entirely (user explicit request — page is lightweight).
+ h1 titles: hidden globally via `base.css` (`display:none !important` on `body>h1`, `.tree-top-bar h1`, `.top-bar h1`) — redundant with navbar page title.
+ Deploy: branch `feature/navbar-unificado` merged to main, old main backed up as `backup/pre-navbar-unificado`. `version.json` bumped to `2d94c94`.

## [0.07] — 2026-09-05

### Added
+ Centralized CSS design system: `variables.css` with 18 custom properties (--bg, --bg-elevated, --bg-card, --bg-hover, --bg-input, --text, --text-muted, --text-dim, --text-faint, --border, --border-strong, --aprobada, --regularizada, --cursando, --optativa, --optativa-dark, --puede-cursar, --danger). Linked in all 3 pages before page CSS. Refactored `style.css` (77 vars), `arbol.css` (102), `cartelera.css` (118).
+ Main page: box headers styled in Cartelera pattern (`.source-header`) — 4px colored left border + tint rgba background + hover `brightness(1.2)` + collapsed `opacity(0.7)`. Color-coding per box: Aprobadas=green, Regularizadas=orange, Puede cursar=yellow, Proyectos=cyan, No puede cursar=gray.
+ Star feature ⭐ for electives: ⭐/☆ button on right side of "Puede cursar" items; new collapsible "Optativas ⭐ | 00 Horas" section above regular electives; starred subjects move to favorites with hours sum in title; localStorage `optativasFavoritas` + cross-tab sync. Favorites have same buttons as normal electives (✅ Approve, 🟧 Regularize, toggle Cursando, 🗓 Ver Fechas).
+ "Abbreviate names" system ported from Tree Mode to main page: switch on "Horas Optativas Acumuladas" row (far right), localStorage `mainAbbreviateNames` (default ON), uses `nombreCorto` from `materias.js`, +30% font when active.
+ Text abbreviations: "Próxima final libre"→"Prox final libre", "Próximas Finales: sin fechas previstas"→"-" (when abbreviated). Categories abbreviated: bimestral→Bi, trimestral→Tri, cuatrimestral→Quatri, optativa→Opt (helper `abreviarCategoria()`).
+ Progress bar: new silver segment (#c0c0c0) for subjects with `cursando=on` (previously counted as approved). `pctTotal` includes cursando.
+ Created `FLOW/finales-update.dot` — periodic procedure for updating exam dates.

### Fixed
+ Collapse animation: removed horizontal movement (`transition:all` + padding changes). Now only slides vertically (`max-height` + opacity).
+ Main page: text selection disabled (`user-select:none` on body). Lateral margins desktop 12% (`@media min-width:769px`) for vertical view.

## [0.06] — 2026-08-30

### Added
+ Added `opencode.json` at project root — MCP cloudflare×5 (cloudflare, cloudflare-docs, cloudflare-bindings, cloudflare-builds, cloudflare-observability) moved from global (`~/.config/opencode`) to project scope. Cloudflare tools now only load in this project.

## [0.05] — 2026-08-28

### Fixed
+ `glassShine` animation (glass reflection on `.status-aprobada` nodes) no longer respects `prefers-reduced-motion` — removed rule that disabled animation. Other animations (cursando border, FAB, zoom) still respect accessibility preference. Fix verified: animation appeared in Chrome device toolbar but not on real phone due to "Reduce animations" enabled in accessibility settings.

## [0.04] — 2026-08-27

### Changed
+ Tree Mode: "Ver optativas" button repositioned entre Zoom e Cartelera (CSS order: zoom=3, toggle=4, cartelera=5). Legend fully restored — ordore Colores/Flechas conforme spec, itens Cursando, Próximas materias a liberar, ⭕ No puede final, toggle Abreviar nomes; Flechas: Cumplido, Puede cursar falta final, Falta Cursada, Falta Final); botão voltar "← Modo Lista"; botão Cartelera "📋 Cartelera"; toggle switch horizontal unificado (desktop 28px / mobile 37px, slider 28×14px); fix overlay z-index legenda mobile; fix media query CSS mobile malformada.
+ Toggle switch unified: desktop `min-height auto` (padding 6px 12px font 12px), mobile `min-height 37px` (padding 8px 10px font 11px) matching standard buttons; slider reduced 28×14px (was 36×18px).

### Fixed
+ Overlay z-index legend mobile: 1000→99 (below legend z-index 100) — prevents instant close when clicking inside legend.
+ Media query CSS `@media (max-width: 768px)`: closing braces, invalid nested rules, orphan properties — page was rendering blank.
+ Removed dead code `NAME_ABBREVIATIONS` (`arbol.js`) and duplicate in README.
+ `app.js` TDZ fix: `_stateCache` declared before `getCachedState('estados')` at line 11.
+ `arbol.js`: `canTakeFinal()` recursive counts `cursando=on` as satisfied prerequisite.
+ `APP/materias.js`: MI291 requires final of MI191 (aprobada).

## [0.03] — 2026-08-25

### Added
+ Performance D1+D2: in-memory cache for estados/cursando (invalidates on focus), throttle 100ms on tree scroll redraw.
+ Added `nombreCorto` property to all subjects (obrigatória + optativa) in `APP/materias.js`.
+ Added "Abreviar nomes" toggle switch in legend panel with localStorage persistence (`arbolAbbreviateNames`).
+ Increased font-size by ~30% (10px→13px desktop, 8px→11px mobile) when abbreviated mode is ON.
+ Disabled text selection (`user-select: none`) and touch callouts on `.subject-node`.

### Changed
+ Device detection now capability-based: `isMobileDevice()` and help-modal `isMobile` use `!matchMedia('(hover: hover) and (pointer: fine)').matches`; CSS hides action buttons via `@media (hover: none) and (pointer: coarse)`. PC com mouse/trackpad mantém botões PC (hover) vs mobile (FAB click-hold).

### Fixed
+ Button Regularizar wrong color: `arbol.js` used Unicode escape `\uD83D\uDFE8` (🟨) invece de `\uD83D\uDFE7` (🟧) em L259 (botão do nó) e L1426 (modal de ajuda). Grep por emoji literal não detectou escapes. Corrigido 🟨→🟧 em diagramas FLOW também.

### Removed
+ Dead `NAME_ABBREVIATIONS` dictionary (unused, tinha chaves em inglês) de `arbol.js`; excluídos arquivos residuais não rastreados `arbol.js.backup` e `Nomes abreviados.md`.

## [0.02] — 2026-08-14

### Fixed
+ Cartelera page agora mostra publicações editadas mesmo se a data de publicação original for antiga. Filtro de data usa `(p.modificadaDate || p.date) >= cutoff` (última data de edição priorizada, caso contrário data de publicação). Corrige assimetria com e-mail (o trabalhador detecta modificação por snapshot de título+data+modificado, mas a página oculta filtrando a data original). Aplicado em `render()` L1096, `allVisibleRead()` L385, `marcarTodasLeidas()` L414/424, e sorteo por assunto L1099.

## [0.01] — 2026-08-11

### Changed
+ Notificação cron atualizada: 1x/dia às 8h → 3x/dia às 9h/13h/19h ART (`0 12,16,22 * * * UTC`). Corrige problema onde publicações que aparecem após as 8h são detectadas apenas no próximo dia.
+ Worker redeployado: vfc35c8bd

## [0.00] — 2026-08-07

### Added
+ Restrição de e-mail de boas-vindas (`worker.js`): e-mail de boas-vindas inicial agora filtra publicações às últimas 5 dos últimos 12 meses (`pubsFromLastMonths` auxiliar + `parsePubDate`), evitando inundação por publicações antigas.
+ Funcionalidade "Receber novedades de": adicionadas guias Obrigatorias/Optativas, agrupadas por ano com divisores. Modal redesenhado com botões de tabBar `.subscribe-tab.active` (roxo #a855f7), `renderSubjectGroup()` ordena por ano + insere `.subscribe-year-divider`, seleção de checkbox persiste em `localStorage.carteleraSubscribedSubjects`. Correção: botão de salvamento consulta `content.querySelectorAll` (ambas as guias) em vez de nenhum existente `body`. CSS: `.subscribe-tab-bar`, `.subscribe-tab`, `.subscribe-tab.active`, `.subscribe-year-divider` + mobile min-height/tamanho.
+ Funcionalidade "Receber novedades de": novo botão 📬 nos controles do Cartelera, modal com caixas de seleção para todos os assuntos com disponibilidade de cartelera (`resolveCatedraParaCódigo`), armazenado em `localStorage.carteleraSubscribedSubjects`, integrado em `resolveAndFetch` (fonte="subscrito") e `populateNotifySubjects`. "Assinaturas extra" no modo de assunto, "Inscrição" no selo no modo cronológico. CSS: `.subscribe-modal`, `.subscribe-subject-label`, `.btn-subscribe` (roxo #a855f7), `.source-header-subscrito`, `.pub-source-subscrito`.
+ Detecção de publicação editada (`worker.js`): `parseCatedraHtml`/`parseHomeHtml` extraem campo `modificado` via regex. Comparação de snapshots em `scheduled()` agora inclui `s.modified === p.modified`. Novo endpoint `/test-edits` para diagnósticos. Cliente (`APP/cartelera.js`): interpreta `modificadaDate` (objeto Date), renderiza selo "🔄 Atualizada DD/MM/YYYY HH:MM" (`.pub-modificada-badge`), `isLeida`/`marcarLeida` com marca de modificação — se publicação editada após leitura, ela reaparece como não lida. Retrocompatibilidade com formato booleano. CSS: `.pub-modificada-badge` (laranja itálico).
+ Novas funções: `getSubscribedCodes`, `saveSubscribedCodes`, `formatDateTime`, `openSubscribeModal`, `closeSubscribeModal`.
+ Novo localStorage key: `carteleraSubscribedSubjects`.
+ Novo formato de `carteleraLeidas`: `{read: true, mod: "DD/MM/YYYY HH:MM"}` (retrocompatível com booleano `true`).
+ Redesenho de card: tipo de marca movido para recipiente como pílula, data única (modificada se existir, senão original), botão "lido" na parte inferior direita, estado lido oculta todas as marcas. CSS: removido `.pub-tag` isolado, `.pub-details-row`, `.pub-modificada-pill`; novos `.pub-tags-row`, `.pub-date-modified`.
+ Renomear "Suscrição" → "Otras" (`cartelera.js` — 3 rótulos: cabeçalho do grupo de fonte, selo crono, nota do modal de inscrição).
+ CSS de hierarquia de cards do Cartelera: `.pub-title` 15px branco bold 600 line-height 1.3 (+ mobile 13px→15px).
+ `.pub-subject-name` sempre visível em cards lidos (removido de `.pub-read display:none` list), dimmed #666 quando lido.
+ `.pub-subject-name` tamanho de fonte 12px→13px.
+ `.pub-read .pub-title` dimmed #888 peso 400.
+ Cor da fonte de assinatura subscrita roxo #a855f7 → âmbar #f59e0b (cabeçalho + selo).

### Corrigido
+ Corrigido PG001 (Psicologia Médica, ano 2): `paraCursar` vazio → adicionado `[{materia:"A0001",condicion:"regularizada"}]`. PG001 era o único obrigatório do ano-2 sem pré-requisito para matricular.
+ Aviso de privacidade: corrigido relâmpago no PC — banner começa com `display:none`, o script de recarga automática de versão mostra o banner após confirmar nenhuma recarga; anti-loop (`lastReloadAttempt` 3s) evita recarga infinita por cache.

### Alterado
+ Aviso de privacidade convertido em barra flutuante com botão X (reaparece na recarga).
+ Modal "Como usar" reescrito: 1 página, 9 itens curtos, sem paginação.
+ Correção do FAB mobile: posicionamento via CSS left/right (removido cálculo de pixels em JS), overflow eliminado.
+ Alternar Cursando na página principal: sincronizado com localStorage, fundo ciano sutil, afeta barra de progresso.
+ Subtilhover em itens da lista em desktop (`rgba 0.03`).

## [0.00-beta] — 2026-08-03

### Adicionado
+ Cartelera: publicações gerais da faculdade (`cartelera.med.unlp.edu.ar/`) agora aparecem na página do Cartelera e nas notificações por e-mail.
+ Página principal: nova seção roxa "🏛 Avisos Generais da Faculdade" — sempre visível, topo do modo "Por matéria" (grupo de casa colapsável, `.source-header-home` roxo #a855f7) com selo "Gerald" (`.pub-source-home`) no modo "Cronológico". Mesmo com 0 assuntos ativos, a casa é renderizada. Novas constantes `HOME_KEY="__HOME__"`, `HOME_ID="home"`, `HOME_LABEL="Avisos Generais da Faculdade"`. `parseHomeHtml()` analisa `card.card-outline-success`. `resolveAndFetch()` sempre anexa `{codigo:HOME_KEY, id:'home'}` e roteia `fetch ?id=home → parseHomeHtml`. `renderHomeGroup()` primeiro no `renderSubjectMode()`. CSS: `.source-header-home`, `.pub-source-home`, `.pub-tag.tag-general`, `.notify-home-label`. Arquivos: `APP/cartelera.js`, `APP/cartelera.css`, `cartelera.html`.
+ E-mail (trabalhador): `/subscribe` aceita `{email,codes,names,home}` (padrão false), KV `{codes,names,home}`; se home → `fetchHomePubs` + snapshot KV 'home' + boas-vindas inclui `buildHomeEmailSection` (fatia 5). Cron `scheduled()`: constrói `homeEmails[]` (subs com home:true), após o loop de cátedras busca home 1x, difere vs snapshot 'home', envia todos (tente/pegue, assunto "Nova publicação geral na Faculdade - Cartelera UNLP"), atualiza o snapshot apenas se ≥1 e-mail OK. Proxy `?id=home` → raíz `https://cartelera.med.unlp.edu.ar/`. `/test-cron` inclui diagnósticos de home. Auxiliares: `parseHomeHtml`, `fetchHomePubs`, `buildHomeEmailSection`; `buildWelcomeHtml(catedraPubs,names,homePubs)`.
+ Sincronização de assuntos↔cátedras: adicionadas 6 falhas a `CARTELERA_FALLBACK_CATEDRAS` (HG001→Saúde Pública, C2001→Cirurgia B, BG008/BG013→Biologia, EDS13→Educação para a Saúde, PINV→Seminários de Pesquisa Científica).
+ Filtros do Cartelera: intervalo padrão 365→90 dias; campo personalizado `#daysInput` com sufixo "dias"; novo `syncFilterUI()` centraliza o destaque. Intervalo personalizado ativo em ciano #22d3ee. Arquivos: `cartelera.html`, `APP/cartelera.js`, `APP/cartelera.css`.
+ Corte do Cartelera +3: o intervalo de filtro usa `currentDays+3` invisível (por exemplo, 30→33) para garantir visibilidade de publicações pré-weekend.
+ Grelha de cards do Cartelera: as publicações são renderizadas em grelha CSS (`grid auto-fill minmax 260px`) para melhor uso de espaço em desktop. Envoltórios `.cards-grid` em `renderSourceGroup`, `renderHomeGroup`, `renderChronoMode`.
+ Sistema automático de recarga silenciosa via `version.json`: detecta nova versão, recarrega a página automaticamente (localStorage sobrevive à recarga). 4 arquivos: `version.json` + script inline em `index.html`, `arbol.html`, `cartelera.html`.

## [alpha] — 2026-07-14

### Corrigido
+ FAB mobile (touch-and-hold) posicionado incorretamente fora dos limites da tela em Modo Árbol. Causa raiz: `createFAB` mediu `fabContainer.getBoundingClientRect()` dentro de `requestAnimationFrame` enquanto o `fabSlideIn` animation estava no frame inicial (`transform: scale(0.7)`), retornando ~70% da largura real → deslocamento para a direita e o aperto de borda não detectou overflow. Correção: use `offsetWidth`/`offsetHeight` (dimensões de layout, ignora transformações), reordene o aperto (borda direita primeiro, depois `left>=8` para nunca negativo), adicione `flex-wrap`/`justify-content:center`/`max-width:calc(100vw-16px)` em `.mobile-fab-container` como rede de segurança.
+ Sobreposição de desfoque da lenda no PC: `@media (min-width:769px)` oculta `.tree-legend-overlay`/`.visible` com `display:none!important` — a sobreposição (z-index:1000, backdrop-filter:blur) cobria a lenda (z-index:100) no desktop.

### Alterado
+ Modo Árbol móvel: interruptor "Ver matérias optativas" redesenhado como botão (borda #444, padding 4px 8px, borda-radius 4px, altura mínima 37px) — slider vertical menor (44×24px→18×28px, manípulo 20×20px→14×14px, `translateX(20px)`→`translateY(12px)`), rótulo 11px→10px.
+ Modo Árbol móvel: alturas dos botões reduzidas 15% (`altura mínima 44px→37px` em botões de voltar/da lenda/do Cartelera/do ajudar; botão de controle de zoom 44×44px→37×37px).
+ Modo Árbol de área de trabalho: interruptor "Ver matérias optativas" redesenhado como botão também no PC (borda #444, padding 4px 8px, borda-radius 4px, altura mínima 37px, slider vertical 18×28px, manípulo 14×14px, `translateX`→`translateY(12px)`) + CSS unificado (removidos duplicados `.toggle-slider`/`.toggle-slider::after`/`:checked` sobrescritos).
+ Barra superior do Modo Árbol móvel compactada verticalmente: `gap 6px→4px`, `padding 8px→4px 6px`, `tamanho da fonte do h1 14px→13px`, `tamanho da fonte do botão de voltar 13px→12px + padding 8px 12px→6px 10px`.
+ Gestão de gesto de pinçar-para-ampliar (2 dedos) no Modo Árbol móvel: touchstart captura a distância inicial + o zoom base, touchmove calcula a razão e ajusta o `currentZoom` com clamp (`ZOOM_MIN..ZOOM_MAX`), chama `applyZoomTransform` e `updateZoomDisplay` em tempo real, touchend reconfigura o SVG. Cancela o long-press FAB se 2 dedos estiverem ativos.
+ Botões de zoom + e − ocultos em dispositivos móveis (CSS `nth-of-type display:none`), reset ⟲ e % indicador permanecem visíveis.

### Corrigido
+ Correção do FAB: remova o CSS `translateX(-50%)` de `.mobile-fab-container` + os keyframes de `fabSlideIn` — o JS já trata o centralização com verificação de limites, o CSS estava causando centralização dupla.
+ Correção da rolagem: a tentativa de correção revertida (`scrollHeight × zoom`) quebrou a rolagem inteiramente — `transform:scale()` restaurada sem correção de altura, o problema de espaço vazio permanece pendente.
+ REVERTIDO: rolagem de toda a página no Modo Árbol — revertido para o sistema original (rolagem em `.tree-wrapper`, barra superior fixa, `html/body overflow-x:hidden`, `.tree-page overflow:hidden height:100vh`, `.tree-wrapper overflow:auto flex:1`) — sistema original de rolagem/zoom do commit `0f7ccdc` restaurado.
+ Corrigido nome duplicado do assunto no campo de datas-proximas (`app.js`: removido o prefixo `materia.nome` + `catedraSel` que causava a exibição dupla).
+ Redesenhado o botão "🗓 Ver Fechas": de quadrado 44×44px (ícone-only) para pílula compacta (padding 6px 10px, borda-radius 20px, fonte 12px, espaço 4px, espaço em branco não quebrado) + `aria-label` de acessibilidade.
+ Botão "🗓" → "🗓 Ver Fechas" em todas as ocorrências.

## [alpha-2] — 2026-07-07

### Adicionado
+ Móvel: toque-e-manter FAB (400ms de pressão longa, 10px de limiar) com sobreposição escura e botões contextuais.
+ Botão de ajuda "❓ Como usar" na barra superior com modal consciente do contexto (desktop=passar o mouse, mobile=pressionar por muito tempo).
+ Lenda redesenhada: seções "Cores" (8 itens) + "Setas" (5 itens), botão de fechamento ×, sobreposição de fundo.
+ Animação de flash da lenda (vermelho+branco brilho 2s) dispara a cada fechamento (auto-ocultar, X, sobreposição).
+ Melhorias do FAB: 58px, recipiente transparente, 🔛/🟦 troca de estado de cursando.
+ Rótulo do alternador: "Ver matérias optativas".
+ Barra superior móvel: layout de 3 linhas com ordem CSS.
+ CSS: `esquema-de-cor escuro`, `sobrescroll-comportamento`, `ação-de-toque`, `preferir-reduzir-movimento`.
+ Móvel: botões de ação (✅🟧🔄) substituídos por toque-e-manter (400ms de pressão longa) de botões de ação flutuante (FAB) com sobreposição escura.
+ O FAB aparece acima do nó com botões contextuais (Aprovar/Regularizar/Resetear/Cursando) baseados no estado atual.
+ Toque na sobreposição ou clique fora fecha o FAB.
+ Botões do FAB 58×58px (alvos de toque ≥44px), animação de deslizamento para dentro.

### Alterado
+ Barra superior reorganizada em 3 colunas: [Vacunas, Modo Árbol] | [Ano de ingresso] | [Como usar?, ⚠️ Resetear].
+ Botão Resetear com hold-to-confirm: 1,5s com barra de progresso animada (CSS ::after + transição), reset apenas após a animação ser concluída.
+ Título h1 centralizado (`text-align: center`).
+ Plano de estudo atualizado de 2004 para 2023 no título.

### Corrigido
+ Correção do plano de estudo (RM 578/25): DL001 Deontologia, TX001 Toxicologia, P9002 Psiquiatria II movidos do ano 4 para o ano 5 (5º ano obrigatório segundo o plano oficial).
+ Bug crítico: o snapshot estava sendo atualizado mesmo quando o e-mail falhava → publicações perdidas para sempre. Correção: flag `anyEmailSent`, atualiza o snapshot apenas se pelo menos 1 e-mail for enviado com sucesso; se todos falharem, registre + tente novamente no próximo cron.

## [alpha-1] — 2026-06-30

### Adicionado
+ Notificações por e-mail melhoradas: nomes dos assuntos em vez de "ID da Cátedra" (mapa de nomes enviado pelo cliente, armazenado no KV junto com os códigos).
+ Cliqueável links para cada publicação nos e-mails (boas-vindas + cron): `parseCatedraHtml` extrai `href` do `<a>` no título da card.
+ Link para cancelar inscrição nos e-mails: aponta para `https://felipetesta.github.io/Correlatividades_FCM_UNLP/cartelera.html`.
+ Botão "Remover meu e-mail" no modal: hold-to-confirm 1s (CSS progress bar), chama `POST /unsubscribe`, limpa o localStorage.
+ Formato do KV alterado: `[codes]` → `{codes, names}` (retrocompatível em `scheduled()` trata ambos os formatos).
+ Revisão encontrou 5 bugs + 1 bug crítico. Aplicou 5 correções: (1) guarda de tipo para e-mail, (2) tenta/pega proxy fetch, (3) verifica `response.ok`, (4) guarda de `catedrasLoaded`, (5) `AbortController` 15s de timeout.
+ Bug crítico: `parseCatedraHtml` usou `DOMParser` (API exclusiva do navegador) nos Workers do Cloudflare → falha silenciosa, e-mails nunca enviados. Reescrito com analisador de regex.
+ `.gitignore`: adicionado `.wrangler/`.
+ Worker redeployado `v8a894969`, teste `/subscribe` confirmou `welcomeEmailSent:true`.
+ URL correta do Worker: `https://cartelera-proxy.felipestesta.workers.dev`.

### Alterado
+ ⚙ "Alterar cátedras" movido para dentro do `<h3>` (APP/cartelera.js + APP/cartelera.css): botão agora inserido dentro do `<h3>` do título do assunto (não depois), usando `flex` + `margin-left: auto` para alinhar à direita. Mesmo comportamento: visível apenas se >1 opção de cátedra, `e.stopPropagation()` no clique.
+ `/subscribe` alterado de MERGE → OVERWRITE (`worker.js`): antes, `{email, codes}` mesclava novos códigos com os existentes — o usuário não podia remover assuntos. Agora `POST /subscribe` substitui completamente a lista de códigos — desmarcar a caixa de seleção remove o assunto da assinatura.
+ E-mail de boas-vindas no `/subscribe` (`worker.js` + `cartelera.js`): ao confirmar no modal, `/subscribe` agora: (1) salva a assinatura no KV, (2) busca as últimas 5 publicações por cátedra, (3) envia e-mail de boas-vindas com essas publicações, (4) inicializa o snapshot no KV com as publicações atuais (evita inundação na primeira cron). Nova função `buildWelcomeHtml()`.
+ Refatoração do Worker: auxiliares compartilhados extraídos (`parseCatedraHtml`, `fetchCatedraPubs`, `sendEmail`, `buildWelcomeHtml`) usados tanto por `/subscribe` quanto por `scheduled()`.
+ O snapshot armazena o array COMPLETO de publicações: antes armazenava `pubs.slice(0, 5)` (apenas as primeiras 5) — causava falsos positivos quando a pub #6 era nova, mas as #1-#5 estavam no snapshot. Agora armazena o array completo.

### Corrigido
+ `escapeHtml(str)`: função de sanitização aplicada aos IDs de cátedra nos links e no conteúdo de e-mail (prevenção de XSS através de nomes de cátedra maliciosos).
+ Validação de e-mail por regex + normalização para minúsculas: e-mail validado por regex antes de salvar no KV; convertido para minúsculas para evitar duplicatas (a@B.com vs A@b.com).
+ Cabeçalho CORS em erro do proxy: resposta de erro do proxy `?id=` (sem parâmetro) agora inclui `Access-Control-Allow-Origin: *` para evitar CORS no frontend.
+ `try/catch` individual por e-mail em `scheduled()`: cada e-mail processado em um try/catch individual — falha em um e-mail não interrompe o lote (outros assinados ainda recebem notificações).
+ `Promise.allSettled` busca paralela em `/subscribe`: busca de publicações de cátedra usa `Promise.allSettled` em vez de sequencial — reduz o tempo total e evita o timeout do Worker (30s de limite).

## [alpha-0] — 2026-06-29

### Adicionado
+ ⚙ "Alterar cátedras" por assunto (`APP/cartelera.js` + `APP/cartelera.css`): novo auxiliar `getCatedraOptionsParaCódigo(código)` retorna as opções de cátedra sem auto-seleção ou mutação do localStorage. Novo `openCatedraSelectorParaCódigo(código)` reabre o seletor de cátedra para o assunto específico, adiciona "✕ Fechar" e rolagem suave até `#catedraSelector`. A injeção do botão em `renderSubjectMode()` ocorre após o título do assunto (se houver >1 opção de cátedra), com `e.stopPropagation()` para evitar o colapso do h3.
+ Notificações por e-mail — Worker Cron + Resend (`worker.js` + `wrangler.toml` + `cartelera.html` + `APP/cartelera.js` + `APP/cartelera.css`): `worker.js` ampliado (179 linhas): mantém o proxy existente `?id=` intacto; adiciona o manipulador `scheduled(event,env,ctx)` (Cron 1x/dia às 8h) que lê as assinaturas do KV `CARTELERA_SUBS`, busca cada cátedra, compara com o snapshot no KV `CARTELERA_SNAPSHOTS` (últimas 5 pares de título+data), envia e-mail via Resend API se houver nova publicação, atualiza o snapshot. Novas rotas: `POST /subscribe` (salva `{email, codes:[...]}` no KV), `POST /unsubscribe` (remove), `GET /health`, com CORS pré-voo (OPTIONS). try/catch: falha no e-mail não atualiza o snapshot (retry no próximo cron). `wrangler.toml`: cron `0 8 * * *`, 2 KV namespaces (CARTELERA_SUBS, CARTELERA_SNAPSHOTS). UI em `cartelera.html`: botão 🔔 Notificarme na barra de controles + modal com entrada de e-mail + caixas de seleção para assuntos ativos. `APP/cartelera.js`: `populateNotifySubjects()`, `openNotifyModal()`, `closeNotifyModal()`, `handleNotifySubscribe()` + persistência de e-mail em `localStorage.carteleraNotifyEmail`.
+ Falhas do Cartelera: adicionadas `CARTELERA_FALLBACK_CATEDRAS` para SEM91 (Medicina Interna D/E/F) e P9001 (Psiquiatria I) quando ausentes de `finales.json`.
+ Botão "👁 lido": cada publicação tem botão que a marca como lida, colapsa o card e persiste o estado em `localStorage.carteleraLeidas`.
+ Botão "👁 todas lidas": barra superior, marca todos os atualmente visíveis como lidos.
+ Seções colapsáveis: cabeçalhos "Cursando" e "Regularizada" clicáveis com ▾/▸ indicador, estado persistido em `localStorage.carteleraCollapsed`.
+ Nomes no modo cronológico: o modo cronológico agora mostra o nome do assunto via `getSubjectName()` (carrega de `materias.js`).
+ Assuntos regularizados incluídos no Cartelera: `getRegularizadaCodes()` lê os assuntos com status `"regularizada"` em `localStorage.estados`. `resolveAndFetch()` agora combina os assuntos de cursando + regularizados, com precedência de cursando > regular. Modo de assunto: cabeçalhos de grupo coloridos — Cursando no ciano (#22d3ee), Regularizada no laranja (#f97316). Modo cronológico: cada card mostra a selo de origem (Cursando / Regularizada) com a cor correspondente. `cartelera.html`: o seletor de cátedra e o timeline agora incluem ambas as fontes.

### Corrigido
+ Falha do SEM91 expandida de 3 para 6 opções: Medicina Interna A, B, C, D, E, F.
+ O seletor de cátedra agora mostra o nome do assunto via `getSubjectName()` em vez do código.
+ Botão "👁 todas lidas" agora alterna: 1º clique marca todos os visíveis como lidos, 2º clique desmarca (texto alternates entre "lidas" e "não lidas").
+ Filtros de data (365d/30d/7d) persistem em `localStorage.carteleraFilterDays`.
+ Cada assunto pode ser individualmente colapsado no modo "Por materia" (clique h3 ▾/▸), persistido em `localStorage.carteleraCollapsedSubjects` como `{CODE: bool}`.
+ Bug de Semiologia: `resolveCatedraParaCódigo` agora faz a cadeia de falhas quando o nome da cátedra selecionada não resolve (em vez de retornar um erro que ocultou o assunto).
+ O seletor de cátedra não fecha automaticamente na renderização — `render()` não oculta mais `selectorEl`. Apenas `resolveAndFetch` gerencia a visibilidade.
+ Guarda de `catedrasLoaded`: o botão de atualização é bloqueado até que `finales.json` seja carregado.
+ `render()` sai antecipadamente agora verifica `anyErrorOverall` (não apenas `anyPubOverall`) — mensagens de erro são renderizadas em vez de genéricas vazias.
+ `renderCatedraSelector` usa `btn.dataset.catedra` (auto-decodifica entidades HTML) em vez de `getAttribute`.
+ `fetchCatedra` com `AbortController` 15s de timeout (nenhum girador infinito).
+ `console.log` removido do código de produção.

### Alterado
+ Filtro de data do Cartelera padrão 365→90 dias; campo personalizado `#daysInput` com sufixo "dias" (`.filter-days-wrap`/`.filter-days-suffix`); novo `syncFilterUI()` centraliza o destaque (botão pré-definido 60/30/7 OU envoltório `.filter-days-wrap.active` em ciano #22d3ee quando o intervalo personalizado está ativo).
+ Grelha de cards do Cartelera: as publicações são renderizadas em grelha CSS (`grid auto-fill minmax 260px`).

## [initial] — 2026-06-14

### Corrigido
+ Flash de seta SVG: removida a transição CSS `opacity 0.3s` em `svg path.connection-line` — as setas aparecem instantaneamente ao clicar, sem flash.
+ Manipulador de rolagem do Modo Árbol: removido `updateSvgDimensions()` do manipulador de rolagem (a rolagem não altera as dimensões, apenas chama `drawConnections()`).
+ Tree Mode `selectNode`: removido o `applySelectionVisuals()` chamado nos caminhos antigos que seriam destruídos — elimina o flash duplo.
+ Tree Mode `drawConnections()`: agora preserva o `<defs>` no SVG ao limpar os caminhos (remove apenas `path.connection-line`, não todos os filhos).
+ Tree Mode `selectNode`: adicionado `requestAnimationFrame()` para recálculo imediato do SVG + `setTimeout(300ms)` para correção pós-expansão.
+ Tree Mode `deselectAll`: substituído por `setTimeout(250ms)` por `requestAnimationFrame()` para recálculo imediato do SVG.
+ Tree Mode CSS: adicionado `transition: none` em `.subject-node.selected .node-actions` — os botões aparecem instantaneamente ao clicar.
+ Tree Mode móvel: adicionado `margin: 0 2px 8px 2px` em `.subject-node` para espaçamento vertical entre cartas.

### Alterado
+ Modo Árbol móvel: os botões de ação (✅🟧🔄) agora estão ocultos por padrão (`opacity: 0`, `max-height: 0`). Aparecem apenas quando o cartão é `.highlighted` (selecionado/tocado) com transição suave. Lógica equivalente ao hover do desktop, adaptada para toque.

## [initial-mobile] — 2026-06-14

### Corrigido
+ Retrato móvel do Modo Árbol: `.node-content` agora usa `flex-direction: column` (como desktop) em vez de `row` — as cartas são verticais: nome no topo, informações abaixo.
+ Removido `text-overflow: ellipsis`, `white-space: nowrap`, `overflow: hidden` — o texto envolve naturalmente com `word-wrap: break-word`.
+ `.node-meta` com `flex-wrap: wrap` para sub-informações que necessitam de quebra de linha.
+ Zoom de retrato aumentado de 55% para 65% para melhor legibilidade.
+ As cartas mantêm a compactação lateral (`min-width 65px`, `max-width=110px`) mas crescem verticalmente.

### Alterado
+ Retrato móvel compacto: `.subject-node` não empilha mais em `flex: 1 1 100%` — agora usa `flex: 0 0 auto` com `min-width 65px` e `max-width=110px`.
+ Novo `@media (max-width: 768px) and (orientation: portrait)` aplica `transform: scale(0.55)` no `.tree-zoom-container`.
+ Cartas móveis: nome 8px (ellipsis), meta 7px, botões 28px, padding compacto.

## [initial-states] — 2026-06-12

### Adicionado
+ `removeSubjectState()` (`arbol.js`): ao resetar um assunto (botão 🔄), o estado correspondente de `cursando` também é removido do localStorage.
+ `resetearTodos()` (`app.js`): ao resetar todos os estados (botão da página principal), a chave `cursando` também é removida do localStorage.
+ `getConnectionVisualStyle()`: nova função que substitui `getLineColor()` — avalia `paraCursar` E `paraAprobar` simultaneamente. 4 estados visuais: (1) Cinza #666 sólido: não pode se matricular, faltando cursada; (2) Branco #ffffff sólido: não pode se matricular, faltando final; (3) Verde #22c55e tracejado: pode se matricular mas não pode fazer o final; (4) Verde #22c55e sólido: pode se matricular e fazer o final.

### Alterado
+ Lenda restaurada: "Cursando (ON)" com degradê ciano e brilho. Removido o botão duplicado "📖 Cursando" da legenda-botoes.
+ `initTree()` agora oculta `optLabel` (`display:none`) quando o alternador Optativas=OFF. Antes, apenas a linha `.subjects-row.optativas` era ocultada, o rótulo "Optativa" permanecia visível.
+ Refatorado `drawConnections()`: coleta e armazena ambos os requisitos (paraCursar + paraAprobar) por conexão. Dois passos: paraCursar primeiro, depois paraAprobar (merge no mesmo objeto). Cada conexão usa `getConnectionVisualStyle()` retornando `{ color, dashed }`.

### Corrigido
+ Posicionamento do alternador de Cursando (`arbol.css`): adicionado `order: -1` em `.node-cursando-toggle` para posicionar à esquerda dos botões de ação.
+ Cores das setas paraAprobar (`arbol.js`): refatorado `drawConnections()`: coleta todas as conexões em dois passos (paraAprobar primeiro, depois paraCursar). paraAprobar tem prioridade sobre paraCursar quando o mesmo par aparece em ambos os arrays. Correção da coloração: as setas paraAprobar não cumpridas agora mostram #ffffff (branco) em vez de #666 (cinza).
+ Linhas tracejadas (`arbol.js` + `arbol.html`): adicionado parâmetro `isDashed` em `drawBezier()` com `stroke-dasharray: 6 3`. As setas paraAprobar não cumpridas são tracejadas; as cumpridas ou eletivas permanecem sólidas. A lenda atualizada: "Não cumprido (Final)" mostra uma linha tracejada branca.

## [initial-visual] — 2026-06-07

### Adicionado
+ Gradiente de laranja escuro nos sujeitos regularizados no Modo Árbol (`arbol.css`): o gradiente segue o mesmo padrão que o `.status-aprobada` (ângulo 100deg, fallback sólido) mas em tons de laranja escuro (`#4a1a06` → `#782808`). Sem efeito de vidro/reflexo (nenhum pseudo-elemento `::after`).

### Corrigido
+ Setas SVG no Modo Árbol (rolagem, passar o mouse e clicar): as setas desapareceram durante a rolagem, passar o mouse e clicar. Correção raiz: `updateSvgDimensions()` usou `getBoundingClientRect()` (relativo à viewport) que encolheu durante a rolagem. Reescrito para ocultar-SVG → medir `scrollWidth/scrollHeight` → restaurar-SVG.
+ Erro de seleção: `drawConnections()` chama `selectNode(selectedNode)` para reaplicar o destaque, mas `selectNode()` tem lógica de alternância (se o mesmo nó → deselectAll). Criado `applySelectionVisuals()` que aplica as classes de destaque/diminuição diretamente sem alternância.
+ Flash de clique: removido o ouvinte `mouseenter` que chamava `drawConnections()` após 250ms, causando um ciclo visível de limpeza+recriação.
+ Manipuladores de limpeza: os ouvintes de redimensionamento e rolagem não chamam mais `updateSvgDimensions()` — apenas chama `drawConnections()`. O ouvinte de rolagem foi registrado uma vez em `DOMContentLoaded` (não dentro de `initTree`).

## [initial-polish] — 2026-06-06

### Adicionado
+ Efeito de reflexo de vidro nos nós de assunto aprovado (`arbol.css`): `::after` com gradiente branco animado (keyframe glassShine).
+ Botões de ação (✅🟧🔄) visíveis apenas ao passar o mouse, sempre visíveis em dispositivos móveis.
+ Setas verticais de SVG: sai do centro-inferior do pré-requisito, chega ao centro-superior do dependente.
+ Linhas tracejadas para paraAprobar (faltando final), sólidas para paraCursar (faltando cursada).
+ Layout compacto: redução de espaçamento, fontes menores, padding mais apertado.
+ Layout centralizado: `max-width: 1200px; margin: 0 auto` no contêiner de zoom.
+ Rótulos "Ano" e "Optativa" em espanhol (corrigido de "Ano").
+ Responsividade móvel otimizada: cartas verticais, botões sempre visíveis, alvos de toque 44px, `100dvh`.
+ Z-index corrigido: SVG atrás dos nós (z-index: 0), nós acima (z-index: 1 vía contêiner de zoom).

### Alterado
+ Fundo do nó de assunto alterado para gradiente escuro (`#003803`).
+ Ângulo da animação de brilho de vidro ajustado para 100deg (consistente com o fundo).
+ Animação de brilho de vidro feita mais lenta (6s) e contínua.
+ Removido o estilo de linha pontilhada (`paraAprobar`); agora todas são contínuas.
+ Atualizadas as cores das linhas: Branco (#ffffff) = requisito não cumprido (Final), Cinza (#666) = requisito não cumprido (Cursada).
+ Corrigida a lógica de `selectNode` e `findCorrelatives`: agora mapeia apenas conexões diretas (vizinhos), impedindo a seleção de toda a rede de uma vez.

## [initial-setup] — 2026-06-05

### Adicionado
+ Configuração do GitHub Pages: adicionado `_config.yml` para desativar o processamento do Jekyll (`theme: null`), adicionado `.nojekyll` como marcador de segurança para evitar completamente o Jekyll. Excluído da compilação: AGENTS.md, LOG.md, REF/, .gitignore, README.md. Escaneamento de segurança concluído: nenhuma informação sensível encontrada (100% limpo para implantação pública).
+ Reorganização da estrutura de pastas: criado o diretório `APP/` para a lógica do site. `materias.js` movido para `APP/materias.js`. `finales.json` movido de `REF/finales/` para `APP/finales/finales.json`. `vacunas_data.js` movido para `APP/vacunas_data.js`. `optativas_lista.js` removido (os dados já estão em `materias.js`). `REF/` agora contém apenas dados de referência (CSV). Caminhos atualizados em `index.html`, `arbol.html` e `app.js`.
+ 🟡 indicador nos nós com exatamente 1 pré-requisito faltante (status "no-puede-cursar" ou "optativa-no-puede-cursar"). Nova função `countMissingPrerequisites()` conta os requisitos não cumpridos em `paraCursar`, incluindo OPT-HORAS.
+ Multi-coluna para o Ano 4 obrigatório (17 assuntos em 2 sub-colunas) e Ano 5 eletivo (12 eletivos em 2 sub-colunas). Novas classes CSS `.multi-column` e `.sub-column` para layout flex de 2 colunas.

### Alterado
+ Layout horizontal: anos como linhas, assuntos como cartas lado a lado com `.subjects-row`.
+ Listas longas divididas em 2 `.sub-row` (obrigatória >8, eletiva >6).
+ Lendas atualizadas: "Não cumprido (Cursada)" linha sólida, "Não cumprido (final)" linha tracejada.
+ Auto-ocultar a lenda após 10 segundos, botão "📋 Legenda" para reexibir.
+ Status eletivo agora distingue: optativa-puede-cursar (ciano #22d3ee) e optativa-no-puede-cursar (#1a6b73) com base nos pré-requisitos.
+ Estrutura reestruturada: 6 colunas de anos, cada uma com sub-colunas obrigatórias (esquerda) + eletivas (direita).
+ Adicionado o alternador "Optativas" na barra superior para ocultar/mostrar as colunas eletivas.
+ As conexões do SVG ignoram nós ocultos (`offsetParent === null`) para evitar curvas inválidas.
+ O bordamento esquerdo das cartas eletivas foi removido para o alinhamento correto.
+ O esquema de cores das linhas do SVG foi atualizado: verde (#22c55e) = cumprido, cinza (#666) = não cumprido (cursada), cinza claro (#999) = não cumprido (final), ciano (#22d3ee) = eletivo.

### Corrigido
+ `categoryOrder` com valores 0-3 causou ordenação invertida (0 era falsy com `|| 99`). Os valores foram alterados para 1-4.
+ `.top-bar` sem `display:flex` no desktop — o botão "¿CÓMO USAR?" não estava alinhado à direita.
+ `body { margin: 20px }` reduzido para `12px` (espaço excessivo).
+ `.box h3 { margin-left: 14px }` alterado para `0` (inconsistência com `ul`).
+ Bug de ordem de categoria em `app.js` onde os valores de `categoryOrder` 0-3 causaram ordenação invertida.
+ Acessibilidade: `*:focus-visible` com contorno ciano (#22d3ee) adicionado em `style.css` e `arbol.css`. Rótulos ARIA adicionados aos botões de ação ✅🟧🔄 no Modo Árbol. `role="switch"` e `aria-label` adicionados aos eletivos de alternância. `aria-live="polite"` adicionado ao display de zoom. `tabindex="0"` e `role="button"` adicionados aos cabeçalhos de caixa (h3/h4). Suporte ao teclado (Enter/Space) para os alternadores de caixa. Contraste corrigido: `#4a4a4a`→`#666`, `#777`→`#999`, `#4ade80`→`#6ee7a0`.
+ Alvos de toque: `.btn-calendario` aumentado de 28→44px, `.node-btn` móvel 44px mínimo, botões de zoom 44px.
+ Robustez: todos os `localStorage.getItem/setItem` envolvidos em try/catch (navegação privada do Safari).
+ Performance: removido o `setTimeout` redundante em `arbol.js` (renderização dupla). Removido `console.log` da produção (4 ocorrências em `app.js`).
+ Limpeza: removida a regra CSS morta `.node-border.status-optativa` de `arbol.css`.
+ Dupla barra de rolagem: `height: 100vh; overflow: hidden` na página, `overflow: auto; min-height: 0` no envolvente.

## [initial-tree] — 2026-06-05

### Adicionado
+ Implementação do Modo Árbol (`arbol.html`, `arbol.css`, `arbol.js`). Página independente compartilhando localStorage com a página principal. Layout em grade CSS (6 colunas, uma por ano) com grid de CSS. Nós arredondados com borda esquerda de 4px colorida pelo estado (aprobada=#22c55e, regularizada=#f97316, pode-cursar=#4ade80, no-puede-cursar=#333, optativa=#22d3ee). Clique alterna o estado: none → regularizada → aprobada → none. Linhas curvas de Bezier verticales desde o centro-inferior do pré-requisito até o centro-superior do dependente, com flechas. Cores das linhas por cumprimento: verde (cumprido), laranja (pendente), cinza (não cumprido), ciano (eletivo). Tratamento especial de pré-requisito: OPT-HORAS (horas de eletivas >= 270). Referência encaminhada PD001 (ano 4) → I0001 (ano 5) com curvas da direita para a esquerda. Controles de zoom: +, −, reset, com transformação de escala de CSS. Lenda flutuante fixa no canto inferior-direito. Design responsivo com rolagem horizontal em dispositivos móveis. Botão "🌳 Modo Árbol" adicionado à barra superior de `index.html`.

## [initial-main] — 2026-05-04

### Adicionado
+ Persistência do estado da caixa em localStorage: o estado de colapso/abertura das caixas principais e das subseções eletivas persiste entre as sessões. Nova chave `boxStates` em localStorage salva as preferências do usuário. O estado é restaurado automaticamente após cada `render()`.
+ Contadores de itens `[N]` em todas as caixas e subseções (Aprobadas, Regularizadas, Puede cursar, No puede cursar, Proyectos de Extensión + subseções internas). Nueva función `actualizarContadores()` chamada al final de `render()`. Corregido `toggleSubsection()` y `restoreBoxStates()` para usar `innerHTML` al intercambiar los íconos ▾/▸, preservando el elemento `<span class="box-count">`.
+ Botão de calendario (`.btn-calendario`) rediseñado: siempre cuadrado, sombras interna/externa com efeito de volume, paso sin escala (solo sombras y borde animan).

### Corrigido
+ Ordenación de fechas en el popup de finales: "Próximas" ascendente (min→max), "Anteriores" descendente (max→min). Corregido en `actualizarFechasPopup()` y en la construcción de `datos` en `mostrarPopupFechas()`.
+ Corrección crítica de ID en `agregar()`: corrigido error de sintaxis en `app.js` donde las comparaciones de ID tenían espacios extra (`"no puedeFinal"`→`"noPuedeFinal"`, `"no puede cursar"`→`"noPuedeCursar"`), lo que impedía la correcta visualización de las fechas de los finales en la interfaz.
+ Visualización de fechas de los finales: corregido el mapeo de nombres de asunto en `cargarFechasFinales()` para asegurar que las fechas se muestren correctamente.
+ Corrección crítica de CSS: eliminado CSS duplicado fuera de la consulta `@media` (líneas 987-1132 de 1132). Las reglas móviles estaban siendo aplicadas en todas las pantallas. Eliminados selectores duplicados: `.btn-primary:hover`, `.top-bar-controls label`, `.top-bar-divider`. Corregido `grid-template-columns: 1fr` en `.listas` (elemento es flex, no grid). Añadida validación de `NaN` en `parseFechaLocal()` para evitar fechas inválidas. El CSS se redujo de 1132 a 971 líneas.

### Alterado
+ Migrated the finals system from CSV to JSON (`REF/finales/finales.json`) for better maintainability and robustness. Refactored `cargarFechasFinales()` in `app.js` to consume JSON file.
+ Actualizadas las fechas de los finales (abril-diciembre 2026). Migrado los registros a LOG.md y limpiado el README.md. Implementada paginación en el modal de ayuda mostrando las últimas actualizaciones.
+ Regenerado `finales.json` a partir de ambas hojas de CSV (1er y 2do cuadrimestre 2026). 61 asuntos con fechas completas (febrero-diciembre 2026). Corregido el error de zona horaria: reemplazado `new Date(f.fecha)` por `parseFechaLocal()` para evitar un desfase de -1 día en GMT-3. Corregidos los nombres truncados de cátedra (por ejemplo, "sicología Médica" → "Psicología Médica").

## [initial-data] — 2026-03-29

### Alterado
+ Unificación de datos: fusionado `optativas_lista.js` en `materias.js`.
+ Corregidos los valores incorrectos de `anio`: FM001:2, GE001:2, IES01:1, MGF:5.
+ Modificado el cálculo del porcentaje de progreso: excluido el segmento "puede cursar".
+ Verificado `resetearTodos()`: limpia correctamente todos los estados.
+ Confirmado que funciona con la estructura de datos unificada.

(End of file - total 423 lines)