(function () {
    // Aplica o tema ANTES do primeiro paint para evitar flicker
    var stored = localStorage.getItem('mexplica-tema');
    var isDark = stored === '1';
    var root = document.documentElement;

    // Bloqueia TODAS as transições enquanto aplica o tema inicial
    root.style.setProperty('--theme-transition', 'none');
    var noTrans = document.createElement('style');
    noTrans.id = 'no-transition-init';
    noTrans.textContent = '*, *::before, *::after { transition: none !important; animation: none !important; }';
    document.head.appendChild(noTrans);

    if (isDark) {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }

    // Remove bloqueio de transição após 2 frames (tema já pintado)
    function enableTransitions() {
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                var el = document.getElementById('no-transition-init');
                if (el) el.parentNode.removeChild(el);
                root.style.removeProperty('--theme-transition');
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', enableTransitions);
    } else {
        enableTransitions();
    }
})();
