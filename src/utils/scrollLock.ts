// Shared body scroll lock for overlays (image gallery, Xperiences pop-up).
// A counter lets several overlays lock/unlock without undoing each other, and
// the scrollbar width is compensated so the page doesn't shift sideways.
let locks = 0;

export const lockScroll = () => {
  if (typeof document === "undefined") return;
  if (locks++ > 0) return;
  const body = document.body;
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  body.style.overflow = "hidden";
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
};

export const unlockScroll = () => {
  if (typeof document === "undefined" || locks === 0) return;
  if (--locks > 0) return;
  const body = document.body;
  body.style.overflow = "";
  body.style.paddingRight = "";
};
