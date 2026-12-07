import { refresh } from './assets/motion/motion.js';
import { mountAll, unmountAll } from './assets/moments/moments.js';

// Keep kit files untouched and clean up the previous route's scroll listeners.
let activeMain;
function enhanceRoute() {
  if (activeMain) unmountAll(activeMain);
  activeMain = document.querySelector('main');
  refresh();
  if (activeMain) mountAll(activeMain).catch(error => console.warn('Motion enhancement unavailable:', error));
}
window.addEventListener('portfolio:route', enhanceRoute);
enhanceRoute();
