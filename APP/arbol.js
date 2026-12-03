// ===============================
// MODO ÁRBOL - TREE VIEW LOGIC
// Vanilla JS, reads materias from
// materias.js and estados from
// localStorage.
// ===============================

let selectedNode = null;

const LINE_COLORS = {
    met: '#22c55e',
    notMetCursada: '#666',
    notMetFinal: '#999',
    optativa: '#a855f7',
    finalAprobada: '#ffffff'
};

const STATUS_CLASS_MAP = {
    aprobada: 'status-aprobada',
    regularizada: 'status-regularizada',
    cursando: 'status-cursando',
    'puede-cursar': 'status-puede-cursar',
    'no-puede-cursar': 'status-no-puede-cursar',
    'optativa-puede-cursar': 'status-optativa-puede-cursar',
    'optativa-no-puede-cursar': 'status-optativa-no-puede-cursar'
};

// State cache, abbreviation — loaded from shared modules (state-cache.js, abbreviation.js)
// arbol.html sets ABBREVIATION_CONFIG before abbreviation.js loads
function onAbbreviationToggle() {
    updateTree();
}

// ─── Final libre en optativas (tag "Libre") ───────────────────
// Verde: la cátedra ofrece fechas "Libre" en el calendario vigente
//        (finals.json — se calcula dinámicamente en cargarLibreFinales()).
// Naranja: pudo rendirse libre en calendarios anteriores (2024/2025) pero ya
//          no figura en el vigente. Research 2026-10-09 (PDFs oficiales 2024,
//          2025 Abr-Dic y Feb-Mar + Anexo I Res 465/18): ninguna optativa perdió
//          el libre → lista naranja vacía por ahora; llenar si cambia.
var libreFinales = null; // Set de códigos con modalidad libre en finales.json
var OPTATIVAS_LIBRE_HISTORICO = []; // naranja: libre histórico sin fechas actuales

function getLibreInfo(m) {
    if (m.categoria !== 'optativa') return null;
    if (libreFinales && libreFinales.has(m.codigo)) return { historico: false };
    if (OPTATIVAS_LIBRE_HISTORICO.indexOf(m.codigo) !== -1) return { historico: true };
    return null;
}

function libreTooltipText(info) {
    return info.historico
        ? 'Pudo rendir el final libre; sin fechas en el calendario vigente'
        : 'Puede rendir el final libre';
}

// Carga finales.json y marca las optativas con modalidad libre. Patchea los
// nodos ya renderizados (el fetch puede llegar después del primer render).
function cargarLibreFinales() {
    return fetch('APP/finales/finales.json')
        .then(function (response) { return response.json(); })
        .then(function (data) {
            libreFinales = new Set();
            for (var codigo in data) {
                for (var catedra in data[codigo]) {
                    if (catedra.toLowerCase().indexOf('libre') !== -1) {
                        libreFinales.add(codigo);
                        break;
                    }
                }
            }
            document.querySelectorAll('.subject-node[data-codigo]').forEach(function (nodeEl) {
                if (nodeEl.querySelector('.node-libre')) return;
                var mat = materias.find(function (m) { return m.codigo === nodeEl.dataset.codigo; });
                if (!mat) return;
                var info = getLibreInfo(mat);
                if (!info) return;
                var tag = document.createElement('span');
                tag.className = info.historico ? 'node-libre node-libre-historico' : 'node-libre';
                tag.textContent = 'Libre';
                nodeEl.appendChild(tag);
                nodeEl.title += '\n' + libreTooltipText(info);
            });
        })
        .catch(function (err) { console.error('Error cargando finales para tag Libre:', err); });
}

// ===============================
// INIT
// ===============================

document.addEventListener('DOMContentLoaded', initTree);
document.addEventListener('DOMContentLoaded', cargarLibreFinales);

// Re-draw connections on resize / scroll
let resizeTimeout;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
        if (document.querySelector('.tree-content')) {
            updateSvgDimensions();
            drawConnections();
        }
    }, 150);
});

window.addEventListener('scroll', function () {
    requestAnimationFrame(function () {
        drawConnections();
    });
});

// ===============================
// MAIN
// ===============================

function initTree() {
    selectedNode = null;

    // Read states from localStorage (cached)
    window.estados = getCachedState('estados');

    // Group subjects by year and type
    var years = {};
    for (var y = 1; y <= 6; y++) {
        years[y] = { obligatorias: [], optativas: [] };
    }

    for (var i = 0; i < materias.length; i++) {
        var m = materias[i];
        var year = m.anio || 1;
        if (!years[year]) years[year] = { obligatorias: [], optativas: [] };
        if (m.categoria === 'optativa') {
            years[year].optativas.push(m);
        } else {
            years[year].obligatorias.push(m);
        }
    }

    // Get content container
    var contentContainer = document.getElementById('treeContent') || document.querySelector('.tree-content');
    if (!contentContainer) return;

    // Remove previous SVG before clearing
    var oldSvg = document.getElementById('treeSvg');
    if (oldSvg) oldSvg.remove();

    // Clear container
    contentContainer.innerHTML = '';

    // Create year sections
    for (var year = 1; year <= 6; year++) {
        var section = document.createElement('div');
        section.className = 'year-section';

        var header = document.createElement('div');
        header.className = 'year-header';
        header.textContent = 'Año ' + year;
        section.appendChild(header);

        // Divide las optativas de este año en "promovidas" (tienen estado explícito:
        // cursando/regularizada/aprobada → van a la fila obligatoria, siempre visibles)
        // y "rest" (sin estado → fila optativa, sujeta al toggle "Ver optativas").
        var optativasYear = years[year].optativas;
        var optPromoted = [];
        var optRest = [];
        for (var o = 0; o < optativasYear.length; o++) {
            var st = window.estados && window.estados[optativasYear[o].codigo];
            if (st === 'cursando' || st === 'regularizada' || st === 'aprobada') {
                optPromoted.push(optativasYear[o]);
            } else {
                optRest.push(optativasYear[o]);
            }
        }

        // Obligatorias + optativas promovidas (misma fila, siempre visibles).
        // Se ordenan juntas por estado → dependientes → categoría → orden original.
        var hasObr = years[year].obligatorias.length > 0 || optPromoted.length > 0;
        if (hasObr) {
            var obrRow = document.createElement('div');
            obrRow.className = 'subjects-row obligatorias';
            var obrGroup = years[year].obligatorias.concat(optPromoted);
            obrGroup.sort(sortSubjects);
            for (var j = 0; j < obrGroup.length; j++) {
                obrRow.appendChild(createSubjectNode(obrGroup[j]));
            }
            section.appendChild(obrRow);
        }

        // Optativas sin estado: fila + etiqueta solo si quedan optativas sin promover
        if (optRest.length > 0) {
            var optLabel = document.createElement('div');
            optLabel.className = 'optativa-label';
            optLabel.textContent = 'Optativa';
            section.appendChild(optLabel);

            var optRow = document.createElement('div');
            optRow.className = 'subjects-row optativas';
            optRest.sort(sortSubjects);
            for (var k = 0; k < optRest.length; k++) {
                optRow.appendChild(createSubjectNode(optRest[k]));
            }
            // If optativas toggle is unchecked, hide this row and label by default
            if (!document.getElementById('toggleOptativas').checked) {
                optRow.classList.add('hidden');
                optLabel.style.display = 'none';
            }
            section.appendChild(optRow);
        }

        contentContainer.appendChild(section);
    }

    // Create SVG overlay (inside contentContainer for correct z-index stacking)
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'tree-svg');
    svg.setAttribute('id', 'treeSvg');
    contentContainer.appendChild(svg);

    // Draw connections after DOM renders
    requestAnimationFrame(function() {
        updateSvgDimensions();
        drawConnections();
    });

    // Apply cursando effects after render
    requestAnimationFrame(function() {
        applyCursandoEffects();
    });
}

// ===============================
// NODE CREATION
// ===============================

function createSubjectNode(m) {
    var node = document.createElement('div');
    var status = getSubjectStatus(m.codigo);
    node.className = 'subject-node ' + (STATUS_CLASS_MAP[status] || 'status-no-puede-cursar');
    // Optativa con estado explícito: clase de color propia (aprobada=cúrpura-magenta, regularizada=purple, cursando=violeta)
    if (m.categoria === 'optativa' && (status === 'aprobada' || status === 'regularizada' || status === 'cursando')) {
        node.classList.add('optativa-' + status);
    }
    node.id = 'tree-node-' + m.codigo;
    node.dataset.status = status;
    node.dataset.codigo = m.codigo;

    // Left border
    var border = document.createElement('div');
    border.className = 'node-border ' + (STATUS_CLASS_MAP[status] || 'status-no-puede-cursar');
    node.appendChild(border);

    // Content area
    var content = document.createElement('div');
    content.className = 'node-content';

    var nameSpan = document.createElement('span');
    nameSpan.className = 'node-name';

    // Markers junto al nombre:
    // 🟡 = bloqueada y le falta exactamente 1 requisito para cursar
    // ⭕ = puede cursar pero no puede rendir el final
    // Son spans con title (hover propio) — el nombre NO va en el hover del card (redundante).
    var status = node.dataset.status;
    var isBlocked = (status === 'no-puede-cursar' || status === 'optativa-no-puede-cursar');
    var displayName = m.nombre;
    if (isAbbreviatingNames()) {
        // Use nombreCorto fallback to full name for all cards
        displayName = m.nombreCorto || m.nombre;
    }
    var markerInfo = null;
    if (isBlocked) {
        var missingCount = countMissingPrerequisites(m.codigo);
        if (missingCount === 1) {
            markerInfo = { emoji: '\uD83D\uDFE1', title: 'Te falta 1 materia para cursarla' };
        }
    } else {
        var isRegularOrCanCursar = (status === 'regularizada' || status === 'puede-cursar' || status === 'optativa-puede-cursar' || status === 'cursando');
        if (isRegularOrCanCursar && !canTakeFinal(m.codigo)) {
            markerInfo = { emoji: '\u2B55', title: 'Puede cursar pero no rendir final' };
        }
    }
    if (markerInfo) {
        var markerSpan = document.createElement('span');
        markerSpan.className = 'node-marker';
        markerSpan.textContent = markerInfo.emoji;
        markerSpan.title = markerInfo.title;
        nameSpan.appendChild(markerSpan);
        nameSpan.appendChild(document.createTextNode(' ' + displayName));
    } else {
        nameSpan.textContent = displayName;
    }
    content.appendChild(nameSpan);
    var metaDiv = document.createElement('div');
    metaDiv.className = 'node-meta';

    if (m.categoria !== 'optativa') {
        var depCount = countDependents(m.codigo);
        var depSpan = document.createElement('span');
        depSpan.className = 'node-dependents';
        depSpan.textContent = '(' + depCount + ') ';
        metaDiv.appendChild(depSpan);
    }

    // Marcador "Optativa" al INICIO de .node-meta (tarjetas promovidas), antes del código,
    // para que nunca llegue a la esquina inferior derecha donde vive el tag "Libre"
    // (evita colapso en móvil y en cualquier ancho). Color del estado para contraste ≥ 4.5:1.
    if (m.categoria === 'optativa' && (status === 'aprobada' || status === 'regularizada' || status === 'cursando')) {
        var optTag = document.createElement('span');
        optTag.className = 'node-optativa-tag';
        optTag.textContent = 'Optativa';
        optTag.style.color = status === 'aprobada' ? 'var(--optativa-aprobada-text)'
            : status === 'regularizada' ? 'var(--optativa-regularizada-text)'
            : 'var(--optativa-cursando-text)';
        metaDiv.appendChild(optTag);
    }

    var codeSpan = document.createElement('span');
    codeSpan.className = 'node-code';
    codeSpan.textContent = m.codigo;
    metaDiv.appendChild(codeSpan);

    var catText = m.categoria || '';
    if (catText !== 'optativa') {
        var separator = document.createElement('span');
        separator.className = 'node-separator';
        separator.textContent = ' | ';
        metaDiv.appendChild(separator);

        var catSpan = document.createElement('span');
        catSpan.className = 'node-category';
        catSpan.textContent = catText.charAt(0).toUpperCase() + catText.slice(1);
        metaDiv.appendChild(catSpan);
    }

    content.appendChild(metaDiv);

    // Action buttons - conditionally shown based on current status
    var actions = document.createElement('div');
    actions.className = 'node-actions';

    if (status !== 'aprobada') {
        var btnAprobar = document.createElement('button');
        btnAprobar.className = 'node-btn node-btn-aprobar';
        btnAprobar.textContent = '\u2705';
        btnAprobar.title = 'Aprobar';
        btnAprobar.onclick = function(e) { e.stopPropagation(); setSubjectState(m.codigo, 'aprobada'); };
        btnAprobar.setAttribute('aria-label', 'Aprobar ' + m.nombre);
        actions.appendChild(btnAprobar);
    }

    if (status !== 'regularizada') {
        var btnRegularizar = document.createElement('button');
        btnRegularizar.className = 'node-btn node-btn-regularizar';
        btnRegularizar.textContent = '\uD83D\uDFE7';
        btnRegularizar.title = 'Regularizar';
        btnRegularizar.onclick = function(e) { e.stopPropagation(); setSubjectState(m.codigo, 'regularizada'); };
        btnRegularizar.setAttribute('aria-label', 'Regularizar ' + m.nombre);
        actions.appendChild(btnRegularizar);
    }

    // 🟦 Cursando: 3rd state (pre-regularizada). Always available except when already cursando —
    // switching from aprobada/regularizada here avoids the reset step on mis-mark.
    if (status !== 'cursando') {
        var btnCursando = document.createElement('button');
        btnCursando.className = 'node-btn node-btn-cursando';
        btnCursando.textContent = '\uD83D\uDFE6';
        btnCursando.title = 'Cursando';
        btnCursando.onclick = function(e) { e.stopPropagation(); setSubjectState(m.codigo, 'cursando'); };
        btnCursando.setAttribute('aria-label', 'Cursando ' + m.nombre);
        actions.appendChild(btnCursando);
    }

    // 🔄 Resetear: only visible when subject has an explicit state (aprobada, regularizada or cursando)
    if (status === 'aprobada' || status === 'regularizada' || status === 'cursando') {
        var btnReset = document.createElement('button');
        btnReset.className = 'node-btn node-btn-reset';
        btnReset.textContent = '\uD83D\uDD04';
        btnReset.title = 'Resetear';
        btnReset.onclick = function(e) { e.stopPropagation(); removeSubjectState(m.codigo); };
        btnReset.setAttribute('aria-label', 'Resetear ' + m.nombre);
        actions.appendChild(btnReset);
    }

    // Apply cursando-active class when cursando is ON
    if (status === 'cursando') {
        node.classList.add('cursando-active');
    }

    content.appendChild(actions);

    node.appendChild(content);

    // Mini calendario: sticker "Inscripción" en puede cursar / optativa puede cursar
    var enrollmentInfo = null;
    if ((status === 'puede-cursar' || status === 'optativa-puede-cursar') && typeof getUpcomingEnrollment === 'function') {
        enrollmentInfo = getUpcomingEnrollment(m);
        if (enrollmentInfo) {
            var sticker = document.createElement('span');
            sticker.className = 'node-inscripcion';
            sticker.textContent = 'Inscripción';
            node.appendChild(sticker);
        }
    }

    // Final libre: tag "Libre" en optativas (verde = calendario vigente, naranja = histórico)
    var libreInfo = getLibreInfo(m);
    if (libreInfo) {
        var libreTag = document.createElement('span');
        libreTag.className = libreInfo.historico ? 'node-libre node-libre-historico' : 'node-libre';
        libreTag.textContent = 'Libre';
        node.appendChild(libreTag);
    }

    // Click handler - select/highlight correlatives
    node.addEventListener('click', function () {
        selectNode(m.codigo);
    });

    // Note: mouseenter redraw removed — causes flash on click (clear+recreate cycle)

    // Tooltip
    // Tooltip (sin el nombre de la materia — ya está visible en el card)
    var tooltipText = '';
    var isRegularOrCanCursar = (status === 'regularizada' || status === 'puede-cursar' || status === 'optativa-puede-cursar' || status === 'cursando');
    if (isRegularOrCanCursar && !canTakeFinal(m.codigo)) {
        tooltipText += '(No puede Final)';
    } else {
        tooltipText += '(' + m.codigo + ')';
    }
    tooltipText += '\n' + getStatusLabel(status);
    if (enrollmentInfo) {
        tooltipText += '\nInscripciones próximas: ' + enrollmentInfo.label + ' (' + enrollmentInfo.rangeLabel + ')';
    }
    if (libreInfo) {
        tooltipText += '\n' + libreTooltipText(libreInfo);
    }
    node.title = tooltipText;

    return node;
}

function getStatusLabel(status) {
    var labels = {
        'aprobada': '✅ Aprobada',
        'regularizada': '🟧 Regularizada',
        'cursando': '🟦 Cursando',
        'puede-cursar': 'Puede cursar',
        'no-puede-cursar': 'No puede cursar',
        'optativa-puede-cursar': 'Optativa (puede cursar)',
        'optativa-no-puede-cursar': 'Optativa (no puede cursar)'
    };
    return labels[status] || status;
}

/**
 * Count how many subjects have `codigo` as a prerequisite in their paraCursar array.
 * Excludes OPT-HORAS from counting.
 */
function countDependents(codigo) {
    var count = 0;
    for (var i = 0; i < materias.length; i++) {
        var m = materias[i];
        if (m.codigo === 'OPT-HORAS') continue;
        if (!m.paraCursar) continue;
        for (var j = 0; j < m.paraCursar.length; j++) {
            if (m.paraCursar[j].materia === codigo) {
                count++;
                break; // Count each subject only once
            }
        }
    }
    return count;
}

// Rangos de estado para ordenar las tarjetas de cada fila (izquierda → derecha).
// Menor rango = mayor prioridad (primero las aprobadas, etc.).
var STATE_RANK = {
    aprobada: 0,
    regularizada: 1,
    cursando: 2,
    'puede-cursar': 3,
    'optativa-puede-cursar': 3,
    'no-puede-cursar': 4, // se refina con el 🟡 "falta 1" más abajo
    'optativa-no-puede-cursar': 4 // se refina con el 🟡 "falta 1" más abajo
};

// Rango de estado de una materia para el orden de fila.
// El 🟡 "falta 1" (exactamente 1 prerrequisito faltante en no-puede-cursar)
// se sitúa entre "puede cursar" y el resto de "no puede cursar".
function subjectStateRank(m) {
    var st = getSubjectStatus(m.codigo);
    if (st === 'no-puede-cursar' || st === 'optativa-no-puede-cursar') {
        return countMissingPrerequisites(m.codigo) === 1 ? 4 : 5;
    }
    return STATE_RANK[st] !== undefined ? STATE_RANK[st] : 99;
}

// Orden estable de una fila de tarjetas (aplica a ambas filas: obligatorias y optativas):
// 1) estado (rango ascendente: aprobada, regularizada, cursando, puede cursar,
//    🟡 falta 1, no puede cursar)
// 2) número de correlativas (dependientes) mayor → menor
// 3) categoría (anual > cuatrimestral > bimestral > optativa)
// 4) orden original de datos (estable: Array.sort es estable en ES2019+)
function sortSubjects(a, b) {
    var categoryOrder = { 'anual': 1, 'cuatrimestral': 2, 'bimestral': 3, 'optativa': 4 };
    var ra = subjectStateRank(a);
    var rb = subjectStateRank(b);
    if (ra !== rb) return ra - rb;
    var da = countDependents(a.codigo);
    var db = countDependents(b.codigo);
    if (da !== db) return db - da; // descendente: más correlativas primero
    var ca = categoryOrder[a.categoria] || 99;
    var cb = categoryOrder[b.categoria] || 99;
    if (ca !== cb) return ca - cb;
    return 0; // estable: conserva el orden original de datos
}

// ===============================
// STATUS
// ===============================

function getSubjectStatus(codigo) {
    // Find the subject
    var m = null;
    for (var i = 0; i < materias.length; i++) {
        if (materias[i].codigo === codigo) {
            m = materias[i];
            break;
        }
    }
    if (!m) return 'no-puede-cursar';

    // Check explicit state
    if (estados[codigo] === 'aprobada') return 'aprobada';
    if (estados[codigo] === 'regularizada') return 'regularizada';
    if (estados[codigo] === 'cursando') return 'cursando';

    // Check if prerequisites are met
    var puedeCursar = cumpleRequisitos(m.paraCursar);

    // Optativas distinguish based on prerequisites
    if (m.categoria === 'optativa') {
        return puedeCursar ? 'optativa-puede-cursar' : 'optativa-no-puede-cursar';
    }

    return puedeCursar ? 'puede-cursar' : 'no-puede-cursar';
}


// Check if subject can take final exam (paraAprobar requirements met)
function canTakeFinal(codigo) {
    var m = null;
    for (var i = 0; i < materias.length; i++) {
        if (materias[i].codigo === codigo) {
            m = materias[i];
            break;
        }
    }
    if (!m) return false;
    return cumpleRequisitos(m.paraAprobar);
}



function countMissingPrerequisites(codigo, visited) {
    // Prevent infinite loops (forward references like PD001→I0001)
    if (visited && visited.has(codigo)) return 0;
    if (!visited) visited = new Set();
    visited.add(codigo);

    var m = null;
    for (var i = 0; i < materias.length; i++) {
        if (materias[i].codigo === codigo) {
            m = materias[i];
            break;
        }
    }
    if (!m) return 0;

    // If already approved or regularized, no missing prerequisites
    var estado = estados[codigo];
    if (estado === 'aprobada' || estado === 'regularizada' || estado === 'cursando') return 0;

    // Count missing prerequisites recursively
    var missingCount = 0;

    if (m.paraCursar) {
        for (var j = 0; j < m.paraCursar.length; j++) {
            var req = m.paraCursar[j];
            if (req.materia === 'OPT-HORAS') {
                var horas = calcularHorasOptativas();
                if (horas < 270) missingCount += 1; // Count as 1 missing requirement
            } else {
                var reqEstado = estados[req.materia];
                var isMet = (req.condicion === 'aprobada' && reqEstado === 'aprobada') ||
                              (req.condicion === 'regularizada' && (reqEstado === 'aprobada' || reqEstado === 'regularizada'));

                if (!isMet) {
                    // Cursando = PENDING (counts as 1 missing for the 🟡 "falta N" marker),
                    // but trigger the border animation elsewhere — it never satisfies prereqs.
                    // A cursando node itself yields 0 (handled above) → contributes exactly 1 here.
                    missingCount += Math.max(1, countMissingPrerequisites(req.materia, new Set(visited)));
                }
            }
        }
    }

    return missingCount;
}

// ===============================
// STATE HELPERS
// ===============================

function setSubjectState(codigo, estado) {
    var estadosData = getCachedState('estados');
    estadosData[codigo] = estado;
    try { localStorage.setItem('estados', JSON.stringify(estadosData)); } catch(e) {}
    window.estados = estadosData;

    // Any explicit state (aprobada/regularizada/cursando) overwrites the previous — no reset step needed
    updateTree();
}

function removeSubjectState(codigo) {
    var estadosData = getCachedState('estados');
    delete estadosData[codigo];
    try { localStorage.setItem('estados', JSON.stringify(estadosData)); } catch(e) {}
    window.estados = estadosData;

    updateTree();
}

// ===============================
// CURSANDO STATE (unified into `estados` as the 'cursando' value)
// ===============================

function isCursando(codigo) {
    return estados[codigo] === 'cursando';
}

function cumpleRequisitosConCursando(lista) {
    if (!lista || lista.length === 0) return true;
    for (var i = 0; i < lista.length; i++) {
        var req = lista[i];
        if (!verificarRequisitoConCursando(req)) return false;
    }
    return true;
}

function verificarRequisitoConCursando(req) {
    if (req.materia === 'OPT-HORAS') {
        var horas = calcularHorasOptativas();
        if (req.condicion === '>=270') return horas >= 270;
        return false;
    }
    var estadoMateria = estados[req.materia];
    // 'cursando' is a pre-regularizada: it can stand in for a CURSADA requirement,
    // never for a FINAL (condicion 'aprobada' needs the final approved for real).
    if (req.condicion === 'aprobada') return estadoMateria === 'aprobada';
    if (req.condicion === 'regularizada') return estadoMateria === 'regularizada' || estadoMateria === 'aprobada' || isCursando(req.materia);
    return false;
}

function wouldBeAvailableWithCursando(m) {
    if (estados[m.codigo] === 'aprobada' || estados[m.codigo] === 'regularizada' || estados[m.codigo] === 'cursando') return false;
    if (m.categoria === 'optativa') {
        return cumpleRequisitosConCursando(m.paraCursar) ? 'optativa-puede-cursar' : null;
    }
    return cumpleRequisitosConCursando(m.paraCursar) ? 'puede-cursar' : null;
}

function applyCursandoEffects() {
    // Find all nodes that are currently blocked but would be available with cursando
    for (var i = 0; i < materias.length; i++) {
        var m = materias[i];
        var currentStatus = getSubjectStatus(m.codigo);
        var wouldBe = wouldBeAvailableWithCursando(m);
        
        if (wouldBe && (currentStatus === 'no-puede-cursar' || currentStatus === 'optativa-no-puede-cursar')) {
            var nodeEl = document.getElementById('tree-node-' + m.codigo);
            if (nodeEl) {
                nodeEl.classList.add('cursando-pending');
            }
        }
    }
}

function updateTree() {
    // Captura posiciones antes del rebuild para la animación FLIP
    var oldRects = captureNodeRects();

    var prevSelected = selectedNode;
    initTree();

    // Animación FLIP: tarjetas se mueven a su nueva posición tras el cambio de estado.
    // Se envuelve en try/catch propio para que un fallo en la animación nunca
    // impida restaurar la selección previa.
    try {
        runFlip(oldRects);
    } catch (e) {
        // Degradación silenciosa: las tarjetas saltan a su nueva posición sin animar.
    }

    if (prevSelected) {
        var restoreFn = function() { selectNode(prevSelected); };
        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(restoreFn);
        } else {
            setTimeout(restoreFn, 150);
        }
    }
}

// ─── FLIP repositioning animation ─────────────────────────────────────
// Captura las posiciones de las tarjetas antes del rebuild y las anima a su
// nueva posición cuando el estado cambia (setSubjectState / removeSubjectState).
// La primera carga no anima porque no hay posiciones previas.
function captureNodeRects() {
    var rects = {};
    var nodes = document.querySelectorAll('.subject-node');
    for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var codigo = node.dataset.codigo;
        var r = node.getBoundingClientRect();
        rects[codigo] = { left: r.left, top: r.top };
    }
    return rects;
}

function runFlip(oldRects) {
    // Compatibilidad P0-A: si el motor no tiene WAAPI (element.animate), no hay
    // animación y no se toca el SVG en absoluto.
    var hasWaapi = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
    if (!hasWaapi) return;

    var svg = document.getElementById('treeSvg');
    var nodes = document.querySelectorAll('.subject-node');
    var anims = [];
    var willAnimate = false;

    for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var codigo = node.dataset.codigo;
        var old = oldRects[codigo];

        if (!old) {
            var anim = node.animate([
                { opacity: 0, transform: 'translateY(6px)' },
                { opacity: 1, transform: 'none' }
            ], { duration: 220, easing: 'ease-out' });
            anims.push(anim);
            willAnimate = true;
            continue;
        }

        var r = node.getBoundingClientRect();
        var dx = old.left - r.left;
        var dy = old.top - r.top;

        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            var anim = node.animate([
                { transform: 'translate(' + dx + 'px, ' + dy + 'px)' },
                { transform: 'translate(0, 0)' }
            ], { duration: 280, easing: 'cubic-bezier(0.2, 0, 0, 1)' });
            anims.push(anim);
            willAnimate = true;
        }
    }

    // Solo ocultar el SVG si realmente hay animaciones en curso.
    if (svg && willAnimate) svg.style.opacity = '0';

    // Compatibilidad P0-B: Promise.all + .catch en lugar de Promise.allSettled
    // (soporte universal). Se restaura el SVG y se redibujan los conectores
    // tanto si todas las promesas resuelven como si alguna falla.
    Promise.all(anims.map(function (a) {
        return a.finished.catch(function () { return null; });
    })).then(function () {
        if (svg) svg.style.opacity = '1';
        updateSvgDimensions();
        drawConnections();
    }, function () {
        // Cualquier error de promesa: seguir restaurando el SVG y los conectores.
        if (svg) svg.style.opacity = '1';
        updateSvgDimensions();
        drawConnections();
    });
}

// ===============================
// LINE COLORS
// ===============================

function getConnectionVisualStyle(prereqCode, paraCursarReq, paraAprobarReq, targetCode) {
    var estado = estados[prereqCode];

    // Check if paraCursar requirement is met
    var hasCursar = !!paraCursarReq;
    var cursarMet = false;
    if (hasCursar) {
        if (paraCursarReq.condicion === 'aprobada') {
            cursarMet = (estado === 'aprobada');
        } else {
            cursarMet = !!estado;
        }
    }

    // Check if paraAprobar requirement is met
    var hasAprobar = !!paraAprobarReq;
    var aprobarMet = false;
    if (hasAprobar) {
        if (paraAprobarReq.condicion === 'aprobada') {
            aprobarMet = (estado === 'aprobada');
        } else {
            aprobarMet = !!estado;
        }
    }

    // Case 1 & 2: Can't take course (paraCursar exists and NOT met)
    if (hasCursar && !cursarMet) {
        if (paraCursarReq.condicion === 'aprobada') {
            return { color: LINE_COLORS.finalAprobada, dashed: false }; // Case 2: falta final (white)
        }
        return { color: LINE_COLORS.notMetCursada, dashed: false }; // Case 1: falta cursada (gray)
    }

    // Case 3: Can take course but can't take final (paraAprobar NOT met)
    if (hasAprobar && !aprobarMet) {
        return { color: LINE_COLORS.met, dashed: true }; // Case 3: green dashed
    }

    // Case 4: Everything met (green solid)
    return { color: LINE_COLORS.met, dashed: false };
}

// ===============================
// SVG DIMENSIONS
// ===============================

function getTreeSvg() {
    return document.getElementById('treeSvg') || document.querySelector('.tree-svg');
}

function updateSvgDimensions() {
    var contentContainer = document.getElementById('treeContent') || document.querySelector('.tree-content');
    var svg = getTreeSvg();
    if (!contentContainer || !svg) return;

    // Temporarily hide SVG to avoid it contributing to scrollWidth/scrollHeight
    var prevDisplay = svg.style.display;
    svg.style.display = 'none';
    void contentContainer.offsetHeight; // force reflow

    var w = contentContainer.scrollWidth;
    var h = contentContainer.scrollHeight;

    // Add extra padding for mobile card expansion (buttons appearing)
    var extraPadding = 60;
    h += extraPadding;

    svg.style.display = prevDisplay || '';

    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.style.width = w + 'px';
    svg.style.height = h + 'px';
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
}

// ===============================
// DRAW CONNECTIONS
// ===============================

function drawConnections() {
    var svg = getTreeSvg();
    if (!svg) return;

    // Clear previous paths (preserve <defs> and other elements)
    var oldPaths = svg.querySelectorAll('path.connection-line');
    for (var i = oldPaths.length - 1; i >= 0; i--) {
        oldPaths[i].remove();
    }

    // Use the SVG element itself as reference (not the wrapper)
    var svgRect = svg.getBoundingClientRect();
    if (svgRect.width === 0 || svgRect.height === 0) return;

    // Collect all unique connections, storing BOTH paraCursar and paraAprobar requirements per pair
    var connections = {};

    // Pass 1: collect paraCursar requirements
    for (var i = 0; i < materias.length; i++) {
        var m = materias[i];
        if (m.paraCursar) {
            for (var j = 0; j < m.paraCursar.length; j++) {
                var req = m.paraCursar[j];
                if (req.materia === 'OPT-HORAS') continue;
                var key = req.materia + '->' + m.codigo;
                if (!connections[key]) {
                    connections[key] = { from: req.materia, to: m.codigo, paraCursarReq: req, paraAprobarReq: null };
                }
                connections[key].paraCursarReq = req;
            }
        }
    }

    // Pass 2: collect paraAprobar requirements (merge into same connections)
    for (var i = 0; i < materias.length; i++) {
        var m = materias[i];
        if (m.paraAprobar) {
            for (var k = 0; k < m.paraAprobar.length; k++) {
                var req = m.paraAprobar[k];
                if (req.materia === 'OPT-HORAS') continue;
                var key = req.materia + '->' + m.codigo;
                if (!connections[key]) {
                    connections[key] = { from: req.materia, to: m.codigo, paraCursarReq: null, paraAprobarReq: req };
                } else {
                    connections[key].paraAprobarReq = req;
                }
            }
        }
    }

    // Draw each connection with the correct visual style
    for (var key in connections) {
        var conn = connections[key];
        var prereqNode = document.getElementById('tree-node-' + conn.from);
        var depNode = document.getElementById('tree-node-' + conn.to);

        if (!prereqNode || !depNode) continue;
        if (prereqNode.offsetParent === null || depNode.offsetParent === null) continue;

        var prereqRect = prereqNode.getBoundingClientRect();
        var depRect = depNode.getBoundingClientRect();

        var style = getConnectionVisualStyle(conn.from, conn.paraCursarReq, conn.paraAprobarReq, conn.to);

        drawBezier(svg, svgRect, prereqRect, depRect, style.color, conn.from, conn.to, style.dashed);
    }

    // Re-apply selection visuals (without toggle logic)
    applySelectionVisuals();
}

function drawBezier(svg, svgRect, startRect, endRect, color, fromCode, toCode, isDashed) {
    // Calculate center points relative to the SVG element.
    // Both node rects and svgRect are viewport-relative, so their difference
    // gives stable SVG coordinates regardless of scroll position.
    var startCenterX = startRect.left + startRect.width / 2 - svgRect.left;
    var startCenterY = startRect.top + startRect.height / 2 - svgRect.top;
    var endCenterX = endRect.left + endRect.width / 2 - svgRect.left;
    var endCenterY = endRect.top + endRect.height / 2 - svgRect.top;

    var startX, startY, endX, endY;
    var path;

    var verticalDist = Math.abs(startCenterY - endCenterY);
    var horizontalDist = Math.abs(startCenterX - endCenterX);

    if (verticalDist < 30) {
        // HORIZONTAL CONNECTION (same row)
        startX = startRect.right - svgRect.left;
        startY = startCenterY;
        endX = endRect.left - svgRect.left;
        endY = endCenterY;

        if (startCenterX > endCenterX) {
            startX = startRect.left - svgRect.left;
            endX = endRect.right - svgRect.left;
        }

        var hOffset = Math.max(horizontalDist * 0.4, 20);
        path = 'M ' + startX + ' ' + startY +
               ' C ' + (startX + (startCenterX < endCenterX ? hOffset : -hOffset)) + ' ' + startY +
               ', ' + (endX + (startCenterX < endCenterX ? -hOffset : hOffset)) + ' ' + endY +
               ', ' + endX + ' ' + endY;
    } else {
        // VERTICAL CONNECTION (different rows)
        startX = startCenterX;
        startY = startRect.bottom - svgRect.top;
        endX = endCenterX;
        endY = endRect.top - svgRect.top;

        var vOffset = Math.max(verticalDist * 0.4, 20);
        path = 'M ' + startX + ' ' + startY +
               ' C ' + startX + ' ' + (startY + vOffset) +
               ', ' + endX + ' ' + (endY - vOffset) +
               ', ' + endX + ' ' + endY;
    }

    // Create path element
    var pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', path);
    pathEl.setAttribute('stroke', color);
    pathEl.setAttribute('stroke-width', '2');
    if (isDashed) {
        pathEl.setAttribute('stroke-dasharray', '6 3');
    }
    pathEl.setAttribute('fill', 'none');
    pathEl.setAttribute('stroke-linecap', 'round');
    pathEl.setAttribute('class', 'connection-line');
    
    if (fromCode) pathEl.setAttribute('data-from', fromCode);
    if (toCode) pathEl.setAttribute('data-to', toCode);

    // Add arrow marker
    var markerId = 'arrow-' + color.replace('#', '');
    var existingMarker = svg.querySelector('#' + markerId);

    if (!existingMarker) {
        var defs = svg.querySelector('defs');
        if (!defs) {
            defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            svg.insertBefore(defs, svg.firstChild);
        }

        var marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
        marker.setAttribute('id', markerId);
        marker.setAttribute('markerWidth', '6');
        marker.setAttribute('markerHeight', '4');
        marker.setAttribute('refX', '3');
        marker.setAttribute('refY', '2');
        marker.setAttribute('orient', 'auto');
        marker.setAttribute('markerUnits', 'strokeWidth');

        var arrow = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        arrow.setAttribute('points', '0 0, 6 2, 0 4');
        arrow.setAttribute('fill', color);
        marker.appendChild(arrow);
        defs.appendChild(marker);
    }

    pathEl.setAttribute('marker-end', 'url(#' + markerId + ')');

    svg.appendChild(pathEl);
}



// ===============================
// SELECTION SYSTEM
// ===============================

function selectNode(codigo) {
    if (selectedNode === codigo) {
        deselectAll();
        return;
    }
    selectedNode = codigo;

    // Add 'selected' class to the clicked node (for mobile action buttons)
    var clickedNode = document.getElementById('tree-node-' + codigo);
    if (clickedNode) clickedNode.classList.add('selected');

    // Recalculate SVG immediately (no delay), then again after card expansion
    requestAnimationFrame(function() {
        updateSvgDimensions();
        drawConnections();
    });

    // Second recalculation after card expansion transition completes
    setTimeout(function() {
        updateSvgDimensions();
        drawConnections();
    }, 300);
}

function findCorrelatives(codigo) {
    var foundNodes = {};
    var foundLines = {};
    foundNodes[codigo] = true;

    // Find subject
    var m = null;
    for (var i = 0; i < materias.length; i++) {
        if (materias[i].codigo === codigo) {
            m = materias[i];
            break;
        }
    }
    if (!m) return { nodes: foundNodes, lines: foundLines };

    // 1. Direct Prerequisites (paraCursar + paraAprobar)
    var prereqs = (m.paraCursar || []).concat(m.paraAprobar || []);
    for (var j = 0; j < prereqs.length; j++) {
        var reqCode = prereqs[j].materia;
        if (reqCode === 'OPT-HORAS') continue;
        foundNodes[reqCode] = true;
        foundLines[reqCode + '->' + codigo] = true;
    }

    // 2. Direct Dependents (lookup in all subjects)
    for (var k = 0; k < materias.length; k++) {
        var m2 = materias[k];
        var deps = (m2.paraCursar || []).concat(m2.paraAprobar || []);
        for (var l = 0; l < deps.length; l++) {
            if (deps[l].materia === codigo) {
                var depCode = m2.codigo;
                foundNodes[depCode] = true;
                foundLines[codigo + '->' + depCode] = true;
            }
        }
    }

    return { nodes: foundNodes, lines: foundLines };
}

function deselectAll() {
    selectedNode = null;

    var allNodes = document.querySelectorAll('.subject-node');
    for (var i = 0; i < allNodes.length; i++) {
        allNodes[i].classList.remove('highlighted', 'dimmed', 'selected');
    }

    var allPaths = document.querySelectorAll('svg path.connection-line');
    for (var j = 0; j < allPaths.length; j++) {
        allPaths[j].classList.remove('highlighted', 'dimmed');
    }

    // Recalculate SVG immediately
    requestAnimationFrame(function() {
        updateSvgDimensions();
        drawConnections();
    });
}


function applySelectionVisuals() {
    if (!selectedNode) return;
    var correlatives = findCorrelatives(selectedNode);

    // Apply visual changes to nodes
    var allNodes = document.querySelectorAll('.subject-node');
    for (var n = 0; n < allNodes.length; n++) {
        var node = allNodes[n];
        var nodeCode = node.dataset.codigo;
        if (correlatives.nodes[nodeCode]) {
            node.classList.add('highlighted');
            node.classList.remove('dimmed');
        } else {
            node.classList.add('dimmed');
            node.classList.remove('highlighted');
        }
    }

    // Apply visual changes to SVG lines
    var allPaths = document.querySelectorAll('svg path.connection-line');
    for (var p = 0; p < allPaths.length; p++) {
        var path = allPaths[p];
        var from = path.getAttribute('data-from');
        var to = path.getAttribute('data-to');
        if (correlatives.lines[from + '->' + to]) {
            path.classList.add('highlighted');
            path.classList.remove('dimmed');
        } else {
            path.classList.add('dimmed');
            path.classList.remove('highlighted');
        }
    }

    // Ensure only selectedNode has the 'selected' class (for mobile action buttons)
    for (var sn = 0; sn < allNodes.length; sn++) {
        var nd = allNodes[sn];
        if (nd.dataset.codigo === selectedNode) {
            nd.classList.add('selected');
        } else {
            nd.classList.remove('selected');
        }
    }
}


// ESC key to deselect
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') deselectAll();
});

// Click on empty space to deselect
var treeContent = document.getElementById('treeContent') || document.querySelector('.tree-content');
if (treeContent) {
    treeContent.addEventListener('click', function(e) {
        if (!e.target.closest('.subject-node')) {
            deselectAll();
        }
    });
}

// ===============================
// TOGGLE OPTATIVAS
// ===============================

function toggleOptativasVisibility() {
    var checkbox = document.getElementById('toggleOptativas');
    var optRows = document.querySelectorAll('.subjects-row.optativas');
    var labels = document.querySelectorAll('.optativa-label');
    var i;

    if (checkbox.checked) {
        for (i = 0; i < optRows.length; i++) {
            optRows[i].classList.remove('hidden');
        }
        for (i = 0; i < labels.length; i++) {
            labels[i].style.display = '';
        }
    } else {
        for (i = 0; i < optRows.length; i++) {
            optRows[i].classList.add('hidden');
        }
        for (i = 0; i < labels.length; i++) {
            labels[i].style.display = 'none';
        }
    }

    function updateAfterToggle() {
        // Force reflow to get accurate dimensions after hiding/showing elements
        var contentContainer = document.getElementById('treeContent') || document.querySelector('.tree-content');
        if (contentContainer) void contentContainer.offsetHeight;

        updateSvgDimensions();
        drawConnections();
        if (selectedNode) {
            applySelectionVisuals();
        }
    }

    requestAnimationFrame(updateAfterToggle);
    setTimeout(updateAfterToggle, 100);
}

// ===============================
// LEGEND AUTO-HIDE WITH COUNTDOWN
// ===============================

var legendTimeout;
var LEGEND_DURATION = 10000; // 10 seconds

function autoHideLegend() {
    var legend = document.getElementById('treeLegend');
    var overlay = document.getElementById('legendOverlay');
    if (legend) {
        legend.classList.remove('visible');
        legend.classList.add('hidden');
        if (overlay) overlay.classList.remove('visible');
        flashLegendButton();
    }
}

function flashLegendButton() {
    var btn = document.querySelector('.btn-legend');
    if (!btn) return;
    btn.classList.add('btn-legend-flash');
    setTimeout(function() {
        btn.classList.remove('btn-legend-flash');
    }, 2000);
}

function toggleLegend() {
    var legend = document.getElementById('treeLegend');
    var overlay = document.getElementById('legendOverlay');
    if (!legend) return;
    
    if (legend.classList.contains('hidden')) {
        legend.classList.remove('hidden');
        legend.classList.add('visible');
        if (overlay) overlay.classList.add('visible');
        // Reset auto-hide timer
        clearTimeout(legendTimeout);
        legendTimeout = setTimeout(autoHideLegend, LEGEND_DURATION);
    } else {
        legend.classList.remove('visible');
        legend.classList.add('hidden');
        if (overlay) overlay.classList.remove('visible');
        clearTimeout(legendTimeout);
        flashLegendButton();
    }
}

// Auto-hide legend after 10 seconds on initial load
document.addEventListener('DOMContentLoaded', function() {
    legendTimeout = setTimeout(autoHideLegend, LEGEND_DURATION);
});

// Overlay click-to-dismiss for mobile legend
document.addEventListener('DOMContentLoaded', function() {
    var overlay = document.getElementById('legendOverlay');
    if (overlay) {
        overlay.addEventListener('click', function() {
            toggleLegend();
        });
    }
});

// ===============================
// SCROLL REDRAW & COMPACT INIT (one-time setup)
 // ===============================
var _scrollDrawLast = 0, _scrollDrawTimer = null;
function throttledDrawConnections() {
    var now = Date.now();
    if (now - _scrollDrawLast >= 100) {
        _scrollDrawLast = now;
        requestAnimationFrame(drawConnections);
    } else if (!_scrollDrawTimer) {
        _scrollDrawTimer = setTimeout(function() {
            _scrollDrawTimer = null;
            _scrollDrawLast = Date.now();
            requestAnimationFrame(drawConnections);
        }, 100 - (now - _scrollDrawLast));
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Scroll listener already on window (line 91). No wrapper to attach to.
});

// ===============================
// MOBILE TOUCH-AND-HOLD FAB
// ===============================

(function() {
    var LONG_PRESS_DURATION = 400; // ms
    var LONG_PRESS_THRESHOLD = 10; // px movement allowed before cancel
    var fabOverlay = null;
    var fabContainer = null;
    var longPressTimer = null;
    var touchStartX = 0;
    var touchStartY = 0;
    var longPressTarget = null;
    var longPressCodigo = null;
    var pinchInitialDistance = 0;
    var pinchInitialZoom = 1;
    var isLongPress = false;

    function isMobileDevice() {
        return !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }

    function dismissFAB() {
        if (fabOverlay) {
            fabOverlay.remove();
            fabOverlay = null;
        }
        if (fabContainer) {
            fabContainer.remove();
            fabContainer = null;
        }
        longPressTarget = null;
        longPressCodigo = null;
        isLongPress = false;
    }

    function cancelLongPress() {
        if (longPressTimer) {
            clearTimeout(longPressTimer);
            longPressTimer = null;
        }
    }

    function createFAB(nodeEl, codigo, nodeRect) {
        dismissFAB();

        // Get current status to determine which buttons to show
        var status = getSubjectStatus(codigo);

        // Create dark overlay (tap to dismiss)
        fabOverlay = document.createElement('div');
        fabOverlay.className = 'mobile-fab-overlay';
        fabOverlay.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            dismissFAB();
        });
        fabOverlay.addEventListener('touchend', function(e) {
            e.preventDefault();
            dismissFAB();
        });

        // Create FAB container
        fabContainer = document.createElement('div');
        fabContainer.className = 'mobile-fab-container';

        // CSS handles left/right positioning via left:8px + right:8px
        document.body.appendChild(fabOverlay);
        document.body.appendChild(fabContainer);

        // Add buttons based on status
        var buttons = [];

        if (status !== 'aprobada') {
            buttons.push({
                emoji: '\u2705',
                label: 'Aprobar',
                cls: 'mobile-fab-btn-aprobar',
                action: function() { setSubjectState(codigo, 'aprobada'); dismissFAB(); }
            });
        }

        if (status !== 'regularizada') {
            buttons.push({
                emoji: '\uD83D\uDFE7',
                label: 'Regularizar',
                cls: 'mobile-fab-btn-regularizar',
                action: function() { setSubjectState(codigo, 'regularizada'); dismissFAB(); }
            });
        }

        // 🟦 Cursando: third state — always available except when already cursando
        if (status !== 'cursando') {
            buttons.push({
                emoji: '\uD83D\uDFE6',
                label: 'Cursando',
                cls: 'mobile-fab-btn-cursando',
                action: function() { setSubjectState(codigo, 'cursando'); dismissFAB(); }
            });
        }

        if (status === 'aprobada' || status === 'regularizada' || status === 'cursando') {
            buttons.push({
                emoji: '\uD83D\uDD04',
                label: 'Resetear',
                cls: 'mobile-fab-btn-reset',
                action: function() { removeSubjectState(codigo); dismissFAB(); }
            });
        }

        for (var i = 0; i < buttons.length; i++) {
            var btn = document.createElement('button');
            btn.className = 'mobile-fab-btn ' + buttons[i].cls;
            btn.innerHTML = buttons[i].emoji + '<span class="mobile-fab-label">' + buttons[i].label + '</span>';
            btn.setAttribute('aria-label', buttons[i].label);
            btn.addEventListener('click', (function(action) {
                return function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    action();
                };
            })(buttons[i].action));
            // Prevent long-press from re-triggering on FAB buttons
            btn.addEventListener('touchstart', function(e) { e.stopPropagation(); }, { passive: true });
            fabContainer.appendChild(btn);
        }

        // Position above node if room, else below. Left handled by CSS.
        requestAnimationFrame(function() {
            var fabH = fabContainer.offsetHeight;
            var topPos = nodeRect.top - fabH - 8;
            if (topPos < 8) {
                topPos = nodeRect.bottom + 8;
            }
            fabContainer.style.top = topPos + 'px';
        });
    }

    function getTouchDistance(touches) {
        var dx = touches[0].clientX - touches[1].clientX;
        var dy = touches[0].clientY - touches[1].clientY;
        return Math.sqrt(dx * dx + dy * dy);
    }

    function handleTouchStart(e) {
        if (!isMobileDevice()) return;
        var nodeEl = e.target.closest('.subject-node');
        if (!nodeEl) return;

        cancelLongPress();
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        longPressTarget = nodeEl;
        longPressCodigo = nodeEl.dataset.codigo;
        isLongPress = false;

        longPressTimer = setTimeout(function() {
            isLongPress = true;
            var rect = longPressTarget.getBoundingClientRect();
            createFAB(longPressTarget, longPressCodigo, rect);
        }, LONG_PRESS_DURATION);
    }

    function handleTouchMove(e) {
        if (!longPressTarget) return;
        var dx = e.touches[0].clientX - touchStartX;
        var dy = e.touches[0].clientY - touchStartY;
        if (Math.abs(dx) > LONG_PRESS_THRESHOLD || Math.abs(dy) > LONG_PRESS_THRESHOLD) {
            cancelLongPress();
        }
    }

    function handleTouchEnd(e) {
        if (!longPressTarget) return;
        cancelLongPress();

        // If it was a short tap (not long press), let the normal click handler work
        // by not preventing default
        if (!isLongPress) {
            // Normal tap — selectNode will be called by the click handler
            longPressTarget = null;
            longPressCodigo = null;
            return;
        }

        // Long press was triggered — prevent the subsequent click
        e.preventDefault();
        longPressTarget = null;
        longPressCodigo = null;
    }

    // Register touch events on the tree content (delegation)
    document.addEventListener('DOMContentLoaded', function() {
        var contentContainer = document.getElementById('treeContent') || document.querySelector('.tree-content');
        if (!contentContainer) return;

        contentContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
        contentContainer.addEventListener('touchmove', handleTouchMove, { passive: true });
        contentContainer.addEventListener('touchend', handleTouchEnd, { passive: false });
        contentContainer.addEventListener('touchcancel', function() { cancelLongPress(); }, { passive: true });
    });
})();

function openVideoPlayerModal(videoSrc, videoTitle) {
    var playerOverlay = document.createElement("div");
    playerOverlay.className = "video-player-overlay";
    playerOverlay.onclick = function(e) {
        if (e.target === playerOverlay) {
            document.body.removeChild(playerOverlay);
        }
    };

    var content = document.createElement("div");
    content.className = "video-player-content";

    var header = document.createElement("div");
    header.className = "video-player-header";
    header.innerHTML = '<span>🎬 ' + videoTitle + '</span>';

    var btnClose = document.createElement("button");
    btnClose.className = "video-player-close";
    btnClose.innerText = "×";
    btnClose.onclick = function() {
        document.body.removeChild(playerOverlay);
    };
    header.appendChild(btnClose);
    content.appendChild(header);

    var body = document.createElement("div");
    body.className = "video-player-body";

    var video = document.createElement("video");
    video.src = videoSrc;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    body.appendChild(video);

    content.appendChild(body);
    playerOverlay.appendChild(content);
    document.body.appendChild(playerOverlay);

    document.addEventListener('keydown', function playerKeyHandler(e) {
        if (e.key === 'Escape') {
            if (document.body.contains(playerOverlay)) {
                document.body.removeChild(playerOverlay);
            }
            document.removeEventListener('keydown', playerKeyHandler);
        }
    });
}

function createVideoThumbnailsContainer() {
    var container = document.createElement("div");
    container.className = "video-thumbnails-container";

    var videos = [
        { src: "public/video/pc_mode.mp4", title: "Modo Escritorio (PC)" },
        { src: "public/video/mobile.mp4", title: "Modo Móvil" }
    ];

    videos.forEach(function(v) {
        var card = document.createElement("div");
        card.className = "video-thumbnail-card";
        card.title = "Reproducir " + v.title;

        var video = document.createElement("video");
        video.src = v.src;
        video.muted = true;
        video.preload = "metadata";
        video.playsInline = true;
        card.appendChild(video);

        var overlay = document.createElement("div");
        overlay.className = "video-play-overlay";
        
        var btn = document.createElement("div");
        btn.className = "video-play-btn";
        overlay.appendChild(btn);

        var label = document.createElement("div");
        label.className = "video-thumb-title";
        label.innerText = v.title;
        overlay.appendChild(label);

        card.appendChild(overlay);

        card.onclick = function() {
            openVideoPlayerModal(v.src, v.title);
        };

        container.appendChild(card);
    });

    return container;
}

// ===============================
// TREE HELP MODAL
// ===============================

function showTreeHelpModal() {
    // Close legend if open to prevent overlap/conflict
    var legend = document.getElementById('treeLegend');
    var legendOverlay = document.getElementById('legendOverlay');
    if (legend && !legend.classList.contains('hidden')) {
        legend.classList.remove('visible');
        legend.classList.add('hidden');
        if (legendOverlay) legendOverlay.classList.remove('visible');
        clearTimeout(legendTimeout);
    }

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.onclick = function(e) { if (e.target === overlay) document.body.removeChild(overlay); };

    var modal = document.createElement('div');
    modal.className = 'modal-content';
    modal.onclick = function(e) { e.stopPropagation(); };

    // Close button
    var btnX = document.createElement('button');
    btnX.innerText = '\u00D7';
    btnX.className = 'modal-close-x';
    btnX.onclick = function() { document.body.removeChild(overlay); };
    modal.appendChild(btnX);

    var title = document.createElement('h3');
    title.innerText = '\uD83C\uDF33 Modo \u00C1rbol \u2014 C\u00F3mo usar';
    modal.appendChild(title);

    // Add video thumbnails preview
    modal.appendChild(createVideoThumbnailsContainer());

    var isMobile = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    var items = [
        '<b>🔍 Estructura:</b> Columnas de 1º a 6º año con materias obligatorias y optativas.',
        '<b>👆 Selección:</b> Toca una materia para resaltar sus correlativas y dependencias. Toca fuera para desseleccionar.',
        '<b>⚡ Acciones:</b> ' + (isMobile
            ? 'Mantén pulsado 400ms (<i>long-press</i>) sobre una materia para Aprobar, Regularizar, Cursando o Resetear.'
            : 'Pasa el cursor sobre una materia para ver los botones de estado.'),
        '<b>📌 Cursando:</b> Tercer estado (pre-regularizada). Marca 🟦 las materias que estás cursando — funciona sobre cualquier tarjeta, incluso si ya marcó aprobada/regularizada (sin necesidad de resetear). Muestra el borde animado solo en dependencias que exigen <b>cursada</b> (las que exigen el final de esa materia no se animan).',
        '<b>📖 Leyenda y Ayuda:</b> Consulta la leyenda de colores e iconos, o revisa la cartelera de tus cátedras activas.'
    ];

    var list = document.createElement('ul');
    for (var i = 0; i < items.length; i++) {
        var li = document.createElement('li');
        li.innerHTML = items[i];
        li.style.background = 'transparent';
        li.style.borderBottom = '1px solid #222';
        li.style.padding = '12px 0';
        list.appendChild(li);
    }
    modal.appendChild(list);

    var btnClose = document.createElement('button');
    btnClose.innerText = '\u00A1ENTENDIDO!';
    btnClose.style.width = '100%';
    btnClose.style.marginTop = '15px';
    btnClose.style.padding = '10px';
    btnClose.style.backgroundColor = '#22d3ee';
    btnClose.style.color = '#000';
    btnClose.style.fontWeight = 'bold';
    btnClose.style.borderRadius = '4px';
    btnClose.style.border = 'none';
    btnClose.style.cursor = 'pointer';
    btnClose.style.fontSize = '14px';
    btnClose.onclick = function() { document.body.removeChild(overlay); };

    // "Abreviar nombres" toggle switch
    var abbrevToggle = document.createElement('div');
    abbrevToggle.style.marginTop = '12px';
    abbrevToggle.style.padding = '8px';
    abbrevToggle.style.background = '#1a1a1a';
    abbrevToggle.style.borderRadius = '4px';
    abbrevToggle.style.border = '1px solid #444';
    abbrevToggle.innerHTML = '<span style="color:#999; font-size:12px; margin-right:8px;">Abreviar nombres</span>' + (isAbbreviatingNames() ? '<span style="color:#22c55e; font-size:12px;">✓ Activado</span>' : '<span style="color:#f97316; font-size:12px;">Desactivado</span>');
    // Click to toggle
    abbrevToggle.addEventListener('click', function(e) {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'SPAN') return;
        toggleAbbreviateNames();
        updateAbbreviateModeClass();
        updateTree();
        // Update the visual text
        var statusSpan = abbrevToggle.querySelector('span:last-child');
        if (isAbbreviatingNames()) {
            statusSpan.textContent = '✓ Activado';
            statusSpan.style.color = '#22c55e';
        } else {
            statusSpan.textContent = 'Desactivado';
            statusSpan.style.color = '#f97316';
        }
    });
    modal.appendChild(abbrevToggle);
    modal.appendChild(btnClose);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
}
