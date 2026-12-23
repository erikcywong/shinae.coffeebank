/**
 * Native dialog controller for the two plain-language notices.
 * No forms, no storage and no network requests are involved.
 */
export function initDialogs(): void {
  const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>("dialog.legal-dialog"));
  const openers = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-dialog-open]"));
  if (dialogs.length === 0) return;

  const syncBodyState = (): void => {
    document.body.classList.toggle("dialog-open", dialogs.some((dialog) => dialog.open));
  };

  dialogs.forEach((dialog) => {
    dialog.addEventListener("close", syncBodyState);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelectorAll<HTMLButtonElement>("[data-dialog-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });
  });

  openers.forEach((opener) => {
    opener.addEventListener("click", () => {
      const dialog = document.getElementById(opener.dataset.dialogOpen ?? "");
      if (!(dialog instanceof HTMLDialogElement)) return;
      if (typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      syncBodyState();
    });
  });
}
