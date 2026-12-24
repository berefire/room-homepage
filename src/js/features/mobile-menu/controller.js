import { isDesktop, lockScroll, unlockScroll } from "@js/shared";

export function createMenuController({ menu, menuContent, menuButton, firstLink }) {
  let isClosing = false;

  function waitForTransitions(element) {
    return Promise.allSettled(
      element.getAnimations().map((animation) => animation.finished)
    );
  }

  function setExpanded(expanded) {
    menuButton.setAttribute("aria-expanded", String(expanded));
  }

  function openMenu() {
    if (isDesktop() || menu.open || isClosing) return;

    menu.showModal(); // modal dialog: native focus containment, background becomes inert
    void menuContent.offsetWidth; // render the off-screen state first
    menu.classList.add("animate");

    setExpanded(true);
    lockScroll();
    firstLink.focus();
  }

  async function closeMenu() {
    if (!menu.open || isClosing) return;

    isClosing = true;
    menu.classList.remove("animate");

    await waitForTransitions(menuContent); // empty with reduced motion, so instant

    menu.close(); // fires "close" → handleClose
  }

  // Runs on EVERY close: button, Escape, viewport change
  function handleClose() {
    isClosing = false;
    menu.classList.remove("animate");
    setExpanded(false);
    unlockScroll();
    menuButton.focus();
  }

  // Escape: slide out instead of disappearing instantly
  function handleCancel(event) {
    event.preventDefault();
    closeMenu();
  }

  function toggleMenu() {
    menu.open ? closeMenu() : openMenu();
  }

  return { toggleMenu, openMenu, closeMenu, handleClose, handleCancel };
}