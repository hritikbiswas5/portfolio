/**
 * Constants and pre-paint script for the hero heading decode effect
 * (see components/effects/HeadingDecode.tsx).
 *
 * The script is rendered once by the locale layout in server-rendered HTML,
 * so the browser runs it before first paint on full page loads. On
 * client-side navigation the layout persists, so HeadingDecode re-applies
 * the same guards in a layout effect instead of rendering a <script>
 * (React does not execute scripts it creates on the client and warns about
 * them).
 */
export const SESSION_KEY = 'heading-decode:played'
export const PENDING_ATTR = 'data-decode'
export const PENDING_FAILSAFE_MS = 1500

/** Runs before first paint: marks the page as "decode pending" only if it will play. */
export const PRE_PAINT_SCRIPT = `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('${SESSION_KEY}')==='1')return;d.setAttribute('${PENDING_ATTR}','pending');setTimeout(function(){d.removeAttribute('${PENDING_ATTR}')},${PENDING_FAILSAFE_MS})}catch(e){}})()`
