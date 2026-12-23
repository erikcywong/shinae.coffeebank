/**
 * Accessible tabs for the illustrative coffee-lot journey.
 * Content lives in semantic HTML; this module only manages selection state.
 */
export function initJourney(): void {
  const root = document.querySelector<HTMLElement>("[data-journey]");
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const previous = root.querySelector<HTMLButtonElement>("[data-journey-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-journey-next]");
  const nextLabel = root.querySelector<HTMLElement>("[data-next-label]");
  const position = root.querySelector<HTMLElement>("[data-journey-position]");

  if (tabs.length === 0 || tabs.length !== panels.length || !previous || !next || !nextLabel || !position) {
    return;
  }

  let activeIndex = 0;
  const lastIndex = tabs.length - 1;

  const select = (index: number, focusTab = false): void => {
    const normalized = (index + tabs.length) % tabs.length;
    activeIndex = normalized;

    tabs.forEach((tab, i) => {
      const selected = i === activeIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel, i) => {
      panel.hidden = i !== activeIndex;
    });

    root.style.setProperty("--journey-progress", `${((activeIndex + 1) / tabs.length) * 100}%`);
    position.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(tabs.length).padStart(2, "0")}`;
    previous.disabled = activeIndex === 0;
    nextLabel.textContent = activeIndex === lastIndex ? "Restart walkthrough" : "Next step";

    if (focusTab) tabs[activeIndex]?.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      let target: number | null = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") target = index + 1;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") target = index - 1;
      if (event.key === "Home") target = 0;
      if (event.key === "End") target = lastIndex;
      if (target === null) return;
      event.preventDefault();
      select(target, true);
    });
  });

  previous.addEventListener("click", () => select(activeIndex - 1, true));
  next.addEventListener("click", () => select(activeIndex === lastIndex ? 0 : activeIndex + 1, true));

  select(0);
}
