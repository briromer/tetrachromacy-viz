const geometryTitle = document.getElementById('geometry-title');
const geometryDescription = document.getElementById('geometry-description');
const steps = Array.from(document.querySelectorAll('.scroll-step'));

const stageCopy = {
  opening: {
    title: 'Purple doesn\'t exist',
    description: 'The spectrum is a physical line; purple is a perceptual construct created by the brain.'
  },
  trichromacy: {
    title: 'Human trichromacy',
    description: 'Three cone types make a triangle of color space. This is the familiar anchor of our experience.'
  },
  dichromacy: {
    title: 'Dichromacy',
    description: 'With two cones, the triangle collapses to a line. Reds and greens merge into a blue-yellow axis.'
  },
  tetrachromacy: {
    title: 'Tetrachromacy',
    description: 'A fourth cone lifts the world into a tetrahedron. Ultraviolet appears as a new dimension of perception.'
  },
  rewind: {
    title: 'Rewind',
    description: 'The geometry folds back. The narrative shifts from what we see to how vision changed over deep time.'
  },
  ancestral: {
    title: 'Monochromacy',
    description: 'One cone type reduces color space to a point. Many marine and nocturnal animals use this optimized view.'
  },
  'before-color': {
    title: 'Before color',
    description: 'Before differentiated cones, vision was only light, dark, motion and direction. There was no color at all.'
  }
};

function setActiveStage(stageKey) {
  if (!stageCopy[stageKey]) return;
  geometryTitle.textContent = stageCopy[stageKey].title;
  geometryDescription.textContent = stageCopy[stageKey].description;
  document.body.dataset.stage = stageKey;
}

if (steps.length && geometryTitle && geometryDescription) {
  const observer = new IntersectionObserver(
    entries => {
      entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        .forEach(entry => {
          const stage = entry.target.dataset.stage;
          setActiveStage(stage);
        });
    },
    {
      rootMargin: '-30% 0px -40% 0px',
      threshold: [0.15, 0.33, 0.6]
    }
  );

  steps.forEach(step => observer.observe(step));
}
