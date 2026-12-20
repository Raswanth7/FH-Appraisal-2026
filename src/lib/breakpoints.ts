const MOBILE_QUERY = "(max-width: 767px)";

export function isMobileViewport() {
  return window.matchMedia(MOBILE_QUERY).matches;
}
