export const INTRO_STORAGE_KEY = "aventura-intro-seen";

/**
 * Executed synchronously in <head> before first paint so first-time session
 * visitors see the intro curtain without a flash, while repeat visits and
 * reduced-motion users bypass it immediately.
 */
export const INTRO_INIT_SCRIPT = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')==='1')return;document.documentElement.setAttribute('data-intro','pending');}catch(e){}})();`;
