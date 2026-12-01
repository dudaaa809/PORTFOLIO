(function () {
  const main = [
    { href: 'sobre.html', label: 'Identificação Pessoal' },
    { href: 'objetivos.html', label: 'Objetivos' },
    { href: 'ppe.html', label: 'PPE' },
    { href: 'historia.html', label: 'História de Vida' },
    { href: 'projeto.html', label: 'Projeto de Vida' },
    { href: 'atividades-escolhidas.html', label: 'Atividades Escolhidas' },
    { href: 'curriculo.html', label: 'Currículo' },
    { href: 'anexos.html', label: 'Anexos' },
    { href: 'consideracoes.html', label: 'Considerações Finais' },
    { href: 'referencias.html', label: 'Referências' }
  ];

  const areas = [
    { key: 'linguagens', label: 'Linguagens', page: 'linguagens.html' },
    { key: 'humanas', label: 'Humanas', page: 'humanas.html' },
    { key: 'natureza', label: 'Natureza', page: 'natureza.html' },
    { key: 'matematica', label: 'Matemática', page: 'matematica.html' },
    { key: 'senai', label: 'SENAI', page: 'senai.html' }
  ];
  const eixoSlides = [];
  areas.forEach(a => {
    for (let e = 1; e <= 4; e++) {
      eixoSlides.push({
        href: 'atividade%20esc.html?area=' + a.key + '&eixo=' + e,
        label: a.label + ' - Eixo ' + e,
        area: a.key, eixo: e
      });
    }
  });

  function norm(href) {
    const a = document.createElement('a');
    a.href = href;
    const file = decodeURIComponent(a.pathname.split('/').pop() || '').toLowerCase();
    const p = new URLSearchParams(a.search);
    const keys = Array.from(p.keys()).sort();
    const q = keys.map(k => k.toLowerCase() + '=' + (p.get(k) || '').toLowerCase()).join('&');
    return file + (q ? '?' + q : '');
  }

  const curNorm = norm(window.location.href);
  let slides = null, mode = null;
  let idx = main.findIndex(s => norm(s.href) === curNorm);
  if (idx !== -1) { slides = main; mode = 'main'; }
  else {
    idx = eixoSlides.findIndex(s => norm(s.href) === curNorm);
    if (idx !== -1) { slides = eixoSlides; mode = 'eixo'; }
  }
  if (!slides) return;

  const prev = slides[idx - 1];
  const next = slides[idx + 1];
  const cur = slides[idx];

  const nav = document.createElement('nav');
  nav.className = 'slide-nav';
  nav.setAttribute('aria-label', 'Navegação');

  function mkBtn(target, dir, cls) {
    const a = document.createElement('a');
    a.className = 'slide-nav-btn' + (cls ? ' ' + cls : '');
    a.href = target.href;
    a.innerHTML = dir === 'prev' ? '&#8592;' : '&#8594;';
    a.title = target.title;
    a.setAttribute('aria-label', target.title);
    return a;
  }
  function mkDisabled(dir) {
    const s = document.createElement('span');
    s.className = 'slide-nav-btn disabled';
    s.innerHTML = dir === 'prev' ? '&#8592;' : '&#8594;';
    return s;
  }

  nav.appendChild(prev ? mkBtn({ href: prev.href, title: 'Anterior: ' + prev.label }, 'prev') : mkDisabled('prev'));

  const status = document.createElement('div');
  status.className = 'slide-nav-status';
  status.textContent = (idx + 1) + ' / ' + slides.length + ' — ' + cur.label;
  nav.appendChild(status);

  // In eixo mode, at end of an area show exit button to that area's page
  let exitTarget = null;
  if (mode === 'eixo') {
    const curArea = areas.find(a => a.key === cur.area);
    const isAreaEnd = !next || next.area !== cur.area;
    if (isAreaEnd && curArea) {
      exitTarget = { href: curArea.page, title: 'Sair para ' + curArea.label };
      const exit = document.createElement('a');
      exit.className = 'slide-nav-btn slide-nav-exit';
      exit.href = exitTarget.href;
      exit.innerHTML = '&#8617;';
      exit.title = exitTarget.title;
      exit.setAttribute('aria-label', exitTarget.title);
      nav.appendChild(exit);
    }
  }

  // At area end in eixo mode: next arrow goes to area page; also show small arrow to next area if exists
  if (mode === 'eixo' && exitTarget) {
    nav.appendChild(mkBtn({ href: exitTarget.href, title: exitTarget.title }, 'next', 'slide-nav-exit'));
    if (next) {
      const skip = document.createElement('a');
      skip.className = 'slide-nav-btn slide-nav-skip';
      skip.href = next.href;
      skip.innerHTML = '&#187;';
      skip.title = 'Pular para: ' + next.label;
      skip.setAttribute('aria-label', skip.title);
      nav.appendChild(skip);
    }
  } else {
    nav.appendChild(next ? mkBtn({ href: next.href, title: 'Próxima: ' + next.label }, 'next') : mkDisabled('next'));
  }

  function mount() { document.body.appendChild(nav); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (e.key === 'ArrowLeft' && prev) window.location.href = prev.href;
    if (e.key === 'ArrowRight') {
      if (mode === 'eixo' && exitTarget) window.location.href = exitTarget.href;
      else if (next) window.location.href = next.href;
    }
  });
})();
