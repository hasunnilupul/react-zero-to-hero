// Counts renders by component name. Read it in the console: window.renders
export function countRender(name) {
  window.renders ??= {};
  window.renders[name] = (window.renders[name] ?? 0) + 1;
}
