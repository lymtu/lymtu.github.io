export function getParticleTintColor() {
  return document.documentElement.classList.contains("dark") ? "#ddd" : "#222";
}

export function watchParticleTintColor(onChange: (color: string) => void) {
  const observer = new MutationObserver(() => onChange(getParticleTintColor()));
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}
