const projects = {
  oreum: {
    title: '오름 oreum',
    description: '고립·은둔형 쉬었음 청년의 사회 복귀를 돕는 브릿지 앱 서비스',
    period: '2026.09 — 11',
  },
  nop: {
    title: '놉 NOP',
    description: '외국인 관광객의 바가지 피해를 방지하는 앱 서비스',
    period: '2026.03 — 06',
  },
  routii: {
    title: 'Routii',
    description: 'AI 비서와 함께하는 맞춤형 루틴 홈 애플리케이션 서비스',
    period: '2026.09 — 12',
  },
  watcha: {
    title: '왓챠피디아 리뉴얼',
    description: '세상의 모든 취향, 내 손 안에 쏙',
    period: '2026.03 — 06',
  },
};

const dialog = document.querySelector('.project-dialog');
const closeButton = document.querySelector('.dialog-close');
const title = document.querySelector('#dialog-title');
const description = document.querySelector('.dialog-description');
const meta = document.querySelector('.dialog-meta');
const note = document.querySelector('.category-note');
let noteTimer;

document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    title.textContent = project.title;
    description.textContent = project.description;
    meta.textContent = project.period;
    dialog.showModal();
    closeButton.focus();
  });
});

const revealTargets = document.querySelectorAll('.project');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });
  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}

document.querySelectorAll('object[data-scroll-svg]').forEach((frame) => {
  const revealVectorText = () => {
    let svgDocument;
    try {
      svgDocument = frame.contentDocument;
    } catch {
      return;
    }
    const svg = svgDocument?.documentElement;
    if (!svg || frame.dataset.revealReady) return;
    frame.dataset.revealReady = 'true';

    const paths = [...svg.querySelectorAll('path')].filter((path) => {
      const bounds = path.getBBox();
      return bounds.width > 4 && bounds.width < 1880 && bounds.height >= 7 && bounds.height <= 220;
    });
    paths.forEach((path) => path.classList.add('scroll-rise'));

    const updateVisiblePaths = () => {
      const frameBounds = frame.getBoundingClientRect();
      const svgBounds = svg.getBoundingClientRect();
      const scaleY = svgBounds.height ? frameBounds.height / svgBounds.height : 1;
      paths.forEach((path) => {
        if (path.classList.contains('is-visible')) return;
        const bounds = path.getBoundingClientRect();
        const top = frameBounds.top + (bounds.top - svgBounds.top) * scaleY;
        const bottom = top + bounds.height * scaleY;
        if (top < window.innerHeight * 0.94 && bottom > 0) path.classList.add('is-visible');
      });
    };

    window.addEventListener('scroll', updateVisiblePaths, { passive: true });
    window.addEventListener('resize', updateVisiblePaths);
    requestAnimationFrame(updateVisiblePaths);
  };

  frame.addEventListener('load', revealVectorText, { once: true });
  if (frame.contentDocument?.readyState === 'complete') revealVectorText();
});

if (dialog && closeButton) {
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

document.querySelectorAll('[data-category]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-category]').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    note.textContent = button.dataset.category === 'uiux'
      ? '현재 화면은 UI/UX 프로젝트 모음입니다.'
      : '제공된 포트폴리오 원본에는 UI/UX 프로젝트가 수록되어 있습니다.';
    note.classList.add('is-visible');
    window.clearTimeout(noteTimer);
    noteTimer = window.setTimeout(() => note.classList.remove('is-visible'), 2600);
  });
});
