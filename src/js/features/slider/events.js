import { addSafeEventListener } from "@js/shared";

export function bindSliderEvents({
  previousSlideButton,
  nextSlideButton,
  sliderRegion, 
  sliderController,
}) {
  addSafeEventListener(
    previousSlideButton,
    "click",
    sliderController.showPreviousSlide,
    "Previous Slider Button",
  );
  addSafeEventListener(
    nextSlideButton,
    "click",
    sliderController.showNextSlide,
    "Next Slider Button",
  );

  addSafeEventListener(
    sliderRegion,
    "keydown",
    (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        sliderController.showPreviousSlide();
      }else if (event.key === "ArrowRight") {
        event.preventDefault();
        sliderController.showNextSlide();
      }
    },
    "Slider Arrow Keys",
  );
}
