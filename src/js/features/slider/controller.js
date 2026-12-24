import { SLIDES } from "@js/data";

export function createSliderController({
  sourceElement,
  imageElement,
  titleElement,
  descriptionElement,
  statusElement,
}) {
  let currentIndex = 0;
  let isAnimating = false;

  const animatedElements = [imageElement, titleElement, descriptionElement];

  function waitForTransitions(elements) {
    // Every running transition on any of the elements.
    // With reduced motion (transition: none) this is empty and resolves immediately.
    const animations = elements.flatMap((element) => element.getAnimations());
    return Promise.allSettled(animations.map((animation) => animation.finished));
  }

  function render() {
    const slide = SLIDES[currentIndex];

    sourceElement.srcset = slide.image.desktop;
    imageElement.src = slide.image.mobile;
    imageElement.alt = slide.image.alt;

    titleElement.textContent = slide.title;
    descriptionElement.textContent = slide.description;
    statusElement.textContent = `Slide ${currentIndex + 1} of ${SLIDES.length}: ${slide.title}`;
  }

  async function animateSlide(update) {
    if (isAnimating) return;
    isAnimating = true;

    try {
      // 1. Fade out
      animatedElements.forEach((element) =>
        element.classList.add("is-changing"),
      );
      await waitForTransitions(animatedElements);

      // 2. Swap the content while it's invisible
      update();

      // 3. Fade in
      animatedElements.forEach((element) =>
        element.classList.remove("is-changing"),
      );
      await waitForTransitions(animatedElements);
    } finally {
      isAnimating = false; // always unlock, even if something throws
    }
  }

  function goToSlide(index) {
    if (isAnimating) return;

    currentIndex = (index + SLIDES.length) % SLIDES.length;
    animateSlide(render);
  }

  function showSlide(index) {
    if (index < 0 || index >= SLIDES.length) return;
    goToSlide(index);
  }

  function showNextSlide() {
    goToSlide(currentIndex + 1);
  }

  function showPreviousSlide() {
    goToSlide(currentIndex - 1);
  }

  function getCurrentSlideIndex() {
    return currentIndex;
  }

  render();

  return {
    showSlide,
    showNextSlide,
    showPreviousSlide,
    getCurrentSlideIndex,
  };
}
