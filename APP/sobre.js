// ==============================================
// SOBRE PAGE — lite YouTube embed
// Muestra el thumbnail y un botón de play; al hacer clic
// monta el iframe de YouTube (carga diferida, sin cargar
// el reproductor hasta que el usuario quiera verlo).
// ==============================================

(function () {
    'use strict';

    var VIDEO_ID = '1lx40vES_sk';

    document.addEventListener('click', function (e) {
        var btn = e.target.closest && e.target.closest('.sobre-video-play');
        if (!btn) return;
        var container = btn.closest('.sobre-video');
        if (!container) return;
        container.innerHTML =
            '<iframe src="https://www.youtube.com/embed/' + VIDEO_ID + '" ' +
            'title="TumatraPDF presentation" ' +
            'frameborder="0" ' +
            'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
            'allowfullscreen></iframe>';
    });
})();
