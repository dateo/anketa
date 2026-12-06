/**
 * Scrolls the main panel so the element with this id is at its top. Only the panel moves:
 * scrollIntoView would also shift the page, which has no scroll bar of its own.
 */
export function scrollToItem(id: string, top: boolean = false): void {
  const main = document.getElementById('main');
  if (main === null) {
    return;
  }
  const target = top ? null : document.getElementById(id);
  if (target === null) {
    main.scrollTop = 0;
    return;
  }
  const offset = target.getBoundingClientRect().top - main.getBoundingClientRect().top;
  main.scrollTop = Math.max(0, main.scrollTop + offset - 16);
}
