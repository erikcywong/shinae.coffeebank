/**
 * Mobile navigation + section highlighting.
 * Keep all navigation destinations as real anchors so the page remains readable
 * even if JavaScript is unavailable.
 */
export function initNavigation(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-menu]");

  if (!toggle || !menu) return;

  const isOpen = (): boolean => toggle.getAttribute("aria-expanded") === "true";

  const setOpen = (open: boolean): void => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => setOpen(!isOpen()));

  menu.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia("(min-width: 981px)");
  desktop.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });

  const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not(.btn)'));
  const pairs = links
    .map((link) => {
      const id = link.hash.slice(1);
      const section = document.getElementById(id);
      return section ? { link, section } : null;
    })
    .filter((pair): pair is { link: HTMLAnchorElement; section: HTMLElement } => pair !== null);

  if (pairs.length === 0 || !("IntersectionObserver" in window)) return;

  const setActive = (activeId: string): void => {
    pairs.forEach(({ link, section }) => {
      const active = section.id === activeId;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    },
    {
      rootMargin: "-24% 0px -58% 0px",
      threshold: [0, 0.15, 0.35, 0.6],
    },
  );

  pairs.forEach(({ section }) => observer.observe(section));
}
