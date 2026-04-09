"use client";

const DEFAULT_FAVICON = "/smartstudy-logo.png";
const LOADING_FAVICON = "/loading-favicon.svg";
const LOADING_KEY = "smartstudy-favicon-loading";

function updateLinks(href: string) {
  const selectors = ['link[rel="icon"]', 'link[rel="shortcut icon"]', 'link[rel="apple-touch-icon"]'];

  selectors.forEach((selector) => {
    document.querySelectorAll<HTMLLinkElement>(selector).forEach((link) => {
      link.href = href;
    });
  });
}

export function setLoadingFavicon(active: boolean) {
  if (typeof window === "undefined") {
    return;
  }

  if (active) {
    window.localStorage.setItem(LOADING_KEY, "true");
    updateLinks(LOADING_FAVICON);
    return;
  }

  window.localStorage.removeItem(LOADING_KEY);
  updateLinks(DEFAULT_FAVICON);
}

export function syncFaviconFromStorage() {
  if (typeof window === "undefined") {
    return;
  }

  const active = window.localStorage.getItem(LOADING_KEY) === "true";
  updateLinks(active ? LOADING_FAVICON : DEFAULT_FAVICON);
}
