const liens = document.querySelectorAll('.menu a');
const indicateurs = document.querySelectorAll('.indicators div');
const sections = document.querySelectorAll('section');
const pill = document.querySelector('.pill');
const menu = document.querySelector('.menu');
const burger = document.querySelector('.burger');

function placerPill(lien) {
  pill.style.width = lien.offsetWidth + 'px';
  pill.style.height = lien.offsetHeight + 'px';
  pill.style.transform = 'translate(' + lien.offsetLeft + 'px, ' + lien.offsetTop + 'px)';
}

function allerA(id) {
  const section = document.getElementById(id);
  window.scrollTo({ top: section.offsetTop, behavior: 'smooth' });
}

function sectionActive() {
  const milieu = window.innerHeight / 2;

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.top <= milieu && rect.bottom > milieu) {
      liens.forEach(lien => {
        const actif = lien.getAttribute('href') === '#' + section.id;
        lien.classList.toggle('active', actif);
        if (actif && !menu.matches(':hover')) {
          placerPill(lien);
        }
      });

      indicateurs.forEach(indicateur => {
        indicateur.classList.toggle('active', indicateur.dataset.target === section.id);
      });
    }
  });
}

liens.forEach(lien => {
  lien.addEventListener('click', event => {
    event.preventDefault();
    allerA(lien.getAttribute('href').slice(1));
    document.body.classList.remove('menu-open');
  });

  lien.addEventListener('mouseenter', () => placerPill(lien));
});

menu.addEventListener('mouseleave', () => {
  placerPill(document.querySelector('.menu a.active'));
});

indicateurs.forEach(indicateur => {
  indicateur.addEventListener('click', () => allerA(indicateur.dataset.target));
});

burger.addEventListener('click', () => {
  document.body.classList.toggle('menu-open');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.body.classList.remove('menu-open');
  }

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();

    let index = 0;
    indicateurs.forEach((indicateur, i) => {
      if (indicateur.classList.contains('active')) {
        index = i;
      }
    });

    if (event.key === 'ArrowDown' && index < sections.length - 1) {
      index++;
    }
    if (event.key === 'ArrowUp' && index > 0) {
      index--;
    }

    allerA(sections[index].id);
  }
});

window.addEventListener('scroll', sectionActive);
sectionActive();
