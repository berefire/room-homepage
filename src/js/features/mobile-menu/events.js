import { onDesktopChange, addSafeEventListener } from "@js/shared";

export function bindMenuEvents({
  menuController,
  menuButton,
  closeButton,
  menu,
}) {
  addSafeEventListener(menuButton, "click", menuController.openMenu, "Menu Button");

  addSafeEventListener(closeButton, "click", menuController.closeMenu, "Close Button");

  // Escape: slide out instead of closing instantly
  addSafeEventListener(menu, "cancel", menuController.handleCancel, "Mobile Menu Escape");

  // Cleanup after every close: aria-expanded, scroll, focus
  addSafeEventListener(menu, "close", menuController.handleClose, "Mobile Menu Close Event");

  onDesktopChange((event) => {
    if (event.matches) {
      menuController.closeMenu();
    }
  });
}