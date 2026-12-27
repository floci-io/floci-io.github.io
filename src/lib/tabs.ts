/**
 * ARIA tabs for every tab strip on the site: a [role="tablist"] whose [role="tab"] buttons name
 * their panel in aria-controls. The markup marks the initial tab (`active`, aria-selected) and
 * hides the other panels.
 */
export function selectTab(tab: HTMLElement) {
  tab.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]').forEach((t) => {
    const on = t === tab;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
    if (panel) panel.hidden = !on;
  });
  tab.dispatchEvent(new CustomEvent('tabselect', { bubbles: true }));
}

/** Clicks select a tab; arrow keys, Home and End move between them, as in the ARIA tabs pattern. */
export function initTabs() {
  document.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((list) => {
    const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'));
    tabs.forEach((tab) => {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', () => selectTab(tab));
    });
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement as HTMLElement);
      if (i < 0) return;
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    });
  });
}
