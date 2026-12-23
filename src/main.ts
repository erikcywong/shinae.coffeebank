import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/footer-dialogs.css";

import { initDialogs } from "./modules/dialogs";
import { initJourney } from "./modules/journey";
import { initNavigation } from "./modules/navigation";

function start(): void {
  document.documentElement.classList.add("js-ready");
  initNavigation();
  initJourney();
  initDialogs();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
