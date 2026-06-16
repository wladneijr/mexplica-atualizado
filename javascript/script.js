document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // SAUDAÇÃO POR HORÁRIO
    // ============================================
    const greetingEl = document.getElementById('greeting');
    if (greetingEl) {
        const hour = new Date().getHours();
        let greeting = 'Boa noite! Qual seria sua dúvida de hoje?';
        if (hour >= 5 && hour < 12)  greeting = 'Bom dia! Qual seria sua dúvida de hoje?';
        else if (hour >= 12 && hour < 18) greeting = 'Boa tarde! Qual seria sua dúvida de hoje?';
        greetingEl.textContent = greeting;
    }

    // ============================================
    // TOGGLE DA NAV MOBILE
    // ============================================
    const navToggle  = document.getElementById('navToggle');
    const navMobile  = document.getElementById('navMobile');   // overlay mobile
    if (navToggle && navMobile) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = navMobile.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', open);
        });
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMobile.contains(e.target)) {
                navMobile.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // TOGGLE DO BOTAO AUMENTAR TEXTO - 3 niveis progressivos
    const fontBtn = document.getElementById('toggleFontSize');
    if (fontBtn) {

        // document.body.style.transition = 'font-size 0.25s ease';
        document.documentElement.style.transition = 'font-size 0.25s ease';

        let nivelFonte = 0;

        const estadosFonte = [
            { label: 'DIMINUIR TEXTO', fontSize: '',      lineHeight: '',      letterSpacing: '',       wordSpacing: ''       },
            { label: 'AUMENTAR TEXTO',    fontSize:'1.4rem',  lineHeight: '1.85',  letterSpacing: '0.02em', wordSpacing: '0.08em' },
            // { label: 'AUMENTAR TEXTO 2x',    fontSize: '24px',  lineHeight: '1.85',  letterSpacing: '0.02em', wordSpacing: '0.08em' },
            { label: 'AUMENTAR TEXTO 2x',    fontSize: '2rem',  lineHeight: '1.85',  letterSpacing: '0.02em', wordSpacing: '0.08em' },
            // { label: 'TEXTO MAIOR', fontSize: '38px',  lineHeight: '2.05',  letterSpacing: '0.03em', wordSpacing: '0.12em' }
            
    // Alterado fontSize de '' para '100%' (ou '16px' se preferir fixo)
        //     { label: 'AUMENTAR TEXTO', fontSize: '100%', lineHeight: '', letterSpacing: '', wordSpacing: '' },
        //     { label: 'AUMENTAR TEXTO 2x', fontSize: '1.7rem', lineHeight: '1.85', letterSpacing: '0.02em', wordSpacing: '0.08em' },
        //     { label: 'DIMINUIR TEXTO', fontSize: '2rem', lineHeight: '1.85', letterSpacing: '0.02em', wordSpacing: '0.08em' }

        ];

        const iconeAa = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><text x="1" y="18" font-size="16" fill="#ffffff" font-family="sans-serif" font-weight="900">Aa</text></svg>`;

        function aplicarNivelFonte(n) {
            const estado = estadosFonte[n];
            // document.body.style.fontSize      = estado.fontSize;
            // A mágica acontece aqui:
            document.documentElement.style.fontSize = estado.fontSize;
            document.body.style.lineHeight    = estado.lineHeight;
            document.body.style.letterSpacing = estado.letterSpacing;
            document.body.style.wordSpacing   = estado.wordSpacing;

            const proximo = (n + 1) % estadosFonte.length;
            fontBtn.innerHTML = iconeAa + ' ' + estadosFonte[proximo].label;

            fontBtn.style.outline   = n === 0 ? '' : '2px solid rgba(255,255,255,0.6)';
            fontBtn.style.boxShadow = n === 0 ? '' : '0 0 0 4px rgba(255,255,255,0.15)';
        }

        fontBtn.addEventListener('click', () => {
            nivelFonte = (nivelFonte + 1) % estadosFonte.length;
            aplicarNivelFonte(nivelFonte);
        });

        aplicarNivelFonte(0);
    }


    // ============================================
    // TOGGLE DE TEMA (claro / escuro)
    // ============================================
    const root   = document.documentElement;
    const accBtn = document.getElementById('toggleAccessibility');

    if (accBtn) {
        const temas = [
            { label: 'Modo Claro',  dark: false },
            { label: 'Modo Escuro', dark: true  },
        ];

        const temaSalvo = localStorage.getItem('mexplica-tema');
        let temaAtivo   = temaSalvo !== null ? parseInt(temaSalvo) : 0;

        // Dropdown
        const menu = document.createElement('div');
        menu.id = 'acc-menu';
        Object.assign(menu.style, {
            display:      'none',
            position:     'absolute',
            top:          'calc(100% + 8px)',
            left:         '50%',
            transform:    'translateX(-50%)',
            minWidth:     '180px',
            borderRadius: '12px',
            overflow:     'hidden',
            boxShadow:    '0 8px 24px rgba(0,0,0,0.18)',
            zIndex:       '300',
            border:       '1.5px solid var(--clr-border)',
            background:   'var(--clr-surface)',
        });

        accBtn.style.position = 'relative';

        temas.forEach((tema, i) => {
            const item = document.createElement('button');
            Object.assign(item.style, {
                display:    'flex',
                alignItems: 'center',
                gap:        '10px',
                width:      '100%',
                padding:    '11px 16px',
                background: 'none',
                border:     'none',
                fontFamily: 'Inter, sans-serif',
                fontSize:   '13px',
                fontWeight: '600',
                cursor:     'pointer',
                textAlign:  'left',
                whiteSpace: 'nowrap',
                color:      'var(--clr-text)',
            });

            const bolinha = document.createElement('span');
            bolinha.dataset.bolinha = i;
            Object.assign(bolinha.style, {
                width:        '8px',
                height:       '8px',
                borderRadius: '50%',
                border:       '2px solid #cccccc',
                flexShrink:   '0',
                display:      'inline-block',
                transition:   'background 0.15s, border-color 0.15s',
            });

            const texto = document.createElement('span');
            texto.textContent = tema.label;
            item.appendChild(bolinha);
            item.appendChild(texto);

            item.addEventListener('mouseenter', () => { item.style.background = 'rgba(123,110,246,0.08)'; });
            item.addEventListener('mouseleave', () => { item.style.background = 'none'; });

            item.addEventListener('click', (e) => {
                e.stopPropagation();
                aplicarTema(i);
                fecharMenu();
            });

            menu.appendChild(item);
        });

        accBtn.appendChild(menu);

        function aplicarTema(index) {
            temaAtivo = index;
            const isDark = temas[index].dark;
            root.classList.toggle('dark', isDark);
            localStorage.setItem('mexplica-tema', index);
            atualizarBolinhas();
        }

        function atualizarBolinhas() {
            temas.forEach((_, i) => {
                const b = menu.querySelector(`[data-bolinha="${i}"]`);
                if (!b) return;
                b.style.background  = i === temaAtivo ? '#7B6EF6' : 'transparent';
                b.style.borderColor = i === temaAtivo ? '#7B6EF6' : '#cccccc';
            });
        }

        function abrirMenu() {
            atualizarBolinhas();
            menu.style.display = 'block';
        }
        function fecharMenu() { menu.style.display = 'none'; }

        accBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            menu.style.display === 'block' ? fecharMenu() : abrirMenu();
        });

        document.addEventListener('click', () => fecharMenu());

        // Sincroniza com o tema já aplicado pelo theme-init
        aplicarTema(temaAtivo);
    }

    // ============================================
    // FLUXO DE CADASTRO (steps)
    // ============================================
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');
    const step4 = document.getElementById('step-4');

    function showStep(stepEl) {
        [step1, step2, step3, step4].forEach(s => { if (s) s.classList.add('hidden'); });
        if (stepEl) {
            stepEl.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    const btnEmail  = document.getElementById('btnEmail');
    const btnPhone  = document.getElementById('btnPhone');
    const mainInput = document.getElementById('mainInput');

    if (btnEmail && btnPhone && mainInput) {
        btnEmail.addEventListener('click', () => {
            btnEmail.classList.add('method-active');
            btnPhone.classList.remove('method-active');
            mainInput.placeholder = 'Insira seu email';
            mainInput.type = 'text';
        });
        btnPhone.addEventListener('click', () => {
            btnPhone.classList.add('method-active');
            btnEmail.classList.remove('method-active');
            mainInput.placeholder = 'Insira seu número de telefone';
            mainInput.type = 'tel';
        });
    }

    const continueBtn = document.getElementById('continueBtn');
    const inputError  = document.getElementById('inputError');

    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            const val     = mainInput ? mainInput.value.trim() : '';
            const isPhone = btnPhone && btnPhone.classList.contains('method-active');

            if (!val) {
                if (inputError) inputError.textContent = isPhone
                    ? 'Por favor, insira seu número de telefone.'
                    : 'Por favor, insira seu email.';
                if (mainInput) mainInput.focus();
                return;
            }
            if (!isPhone) {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                    if (inputError) inputError.textContent = 'Email inválido. Verifique e tente novamente.';
                    if (mainInput) mainInput.focus();
                    return;
                }
            } else {
                if (!/^[\d\s()+\-]{8,}$/.test(val)) {
                    if (inputError) inputError.textContent = 'Número inválido. Verifique e tente novamente.';
                    if (mainInput) mainInput.focus();
                    return;
                }
            }
            if (inputError) inputError.textContent = '';
            showStep(step2);
        });
        if (mainInput) {
            mainInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') continueBtn.click(); });
        }
    }

    const backToStep1 = document.getElementById('backToStep1');
    if (backToStep1) backToStep1.addEventListener('click', () => showStep(step1));

    const registerBtn   = document.getElementById('registerBtn');
    const registerError = document.getElementById('registerError');

    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            const firstName = document.getElementById('firstName');
            const lastName  = document.getElementById('lastName');
            const age       = document.getElementById('age');
            const gender    = document.getElementById('gender');
            const password  = document.getElementById('password');
            const fields    = [firstName, lastName, age, gender, password];

            if (fields.some(f => !f || !f.value.trim())) {
                if (registerError) registerError.textContent = 'Por favor, preencha todos os campos.';
                return;
            }
            const ageVal = parseInt(age.value);
            if (isNaN(ageVal) || ageVal < 10 || ageVal > 120) {
                if (registerError) registerError.textContent = 'Insira uma idade válida.';
                if (age) age.focus();
                return;
            }
            if (password.value.length < 6) {
                if (registerError) registerError.textContent = 'A senha deve ter pelo menos 6 caracteres.';
                if (password) password.focus();
                return;
            }
            if (registerError) registerError.textContent = '';
            showStep(step3);
        });
    }

    const yesCollab = document.getElementById('yesCollab');
    const noCollab  = document.getElementById('noCollab');
    if (yesCollab) yesCollab.addEventListener('click', () => showStep(step4));
    if (noCollab)  noCollab.addEventListener('click',  () => showStep(step4));

    // Modal "o que é colaborador"
    const collabInfoLink = document.querySelector('.collab-info-link');
    if (collabInfoLink) {
        collabInfoLink.addEventListener('click', (e) => {
            e.preventDefault();
            abrirModalColaborador();
        });
    }

    function abrirModalColaborador() {
        const overlay = document.createElement('div');
        Object.assign(overlay.style, {
            position: 'fixed', inset: '0',
            background: 'rgba(0,0,0,0.5)',
            zIndex: '999',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px',
            opacity: '0',
            transition: 'opacity 0.25s ease',
        });

        const modal = document.createElement('div');
        modal.style.cssText = `
            background: var(--clr-surface);
            border: 1.5px solid var(--clr-border);
            border-radius: 20px;
            padding: 36px 32px 28px;
            max-width: 440px;
            width: 100%;
            box-shadow: 0 16px 48px rgba(0,0,0,0.2);
            display: flex; flex-direction: column; align-items: center; gap: 16px;
            transform: translateY(18px) scale(0.97);
            transition: transform 0.28s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease;
            opacity: 0;
        `;

        const logo = document.createElement('img');
        logo.src = 'icons/logo-mexplica.png';
        logo.alt = 'MEXPLICA';
        logo.style.cssText = 'width:64px;height:64px;object-fit:contain;';

        const titulo = document.createElement('h2');
        titulo.textContent = 'O que é ser um colaborador?';
        titulo.style.cssText = "font-family:'Inter',sans-serif;font-size:20px;font-weight:700;color:var(--clr-text);text-align:center;line-height:1.3;";

        const texto = document.createElement('p');
        texto.textContent = 'Colaboradores são voluntários que ajudam usuários com dúvidas tecnológicas. Você pode responder perguntas, enviar vídeos explicativos, fazer chamadas e subir de nível conforme contribui com a comunidade!';
        texto.style.cssText = "font-family:'Inter',sans-serif;font-size:14px;color:var(--clr-muted);text-align:center;line-height:1.65;";

        const btnFechar = document.createElement('button');
        btnFechar.textContent = 'Entendi!';
        btnFechar.style.cssText = "margin-top:4px;padding:12px 32px;background:#7B6EF6;color:#fff;border:none;border-radius:999px;font-family:'Inter',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:background 0.18s,transform 0.18s;";
        btnFechar.onmouseenter = () => { btnFechar.style.background = '#5A50C8'; btnFechar.style.transform = 'translateY(-1px)'; };
        btnFechar.onmouseleave = () => { btnFechar.style.background = '#7B6EF6'; btnFechar.style.transform = 'translateY(0)'; };

        function fecharModal() {
            overlay.style.opacity = '0';
            modal.style.opacity   = '0';
            modal.style.transform = 'translateY(18px) scale(0.97)';
            setTimeout(() => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 280);
        }

        btnFechar.addEventListener('click', fecharModal);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) fecharModal(); });
        document.addEventListener('keydown', function onEsc(e) {
            if (e.key === 'Escape') { fecharModal(); document.removeEventListener('keydown', onEsc); }
        });

        modal.appendChild(logo);
        modal.appendChild(titulo);
        modal.appendChild(texto);
        modal.appendChild(btnFechar);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                modal.style.opacity   = '1';
                modal.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // ============================================
    // ANIMAÇÕES DE ENTRADA (IntersectionObserver)
    // ============================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.contact-card, .buscados-card, .legend-item').forEach((el, i) => {
        el.classList.add('anim-entry');
        el.style.transitionDelay = `${i * 0.06}s`;
        observer.observe(el);
    });

});
