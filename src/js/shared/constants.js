import { BREAKPOINTS as CONFIG_BREAKPOINTS } from "../../config/breakpoints.js";

export const BREAKPOINTS = {
    desktop: CONFIG_BREAKPOINTS.lg
};

export const REQUIRED_ELEMENTS = [
    // Mobile menu
    "mobileNavButton",
    "mobileCloseButton",
    "mobileNav",
    "mobileNavContent",
    "mobileNavLinks",

    // Slider
    "sliderRegion",
    "sliderSource",
    "sliderImage",
    "sliderTitle",
    "sliderDescription",

    "previousSlideButton",
    "nextSlideButton",
    "sliderStatus"
];