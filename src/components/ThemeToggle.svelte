<script lang="ts">
  const STORAGE_KEY = 'color-scheme';

  let storedScheme = $state<'light' | 'dark' | null>(null);
  let systemIsDark = $state(false);

  const resolvedScheme = $derived<'light' | 'dark'>(
    storedScheme ?? (systemIsDark ? 'dark' : 'light'),
  );
  const nextLabel = $derived(
    resolvedScheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
  );
  const statusTag = $derived(
    storedScheme === null ? 'Auto' : resolvedScheme === 'dark' ? 'Dark' : 'Light',
  );

  function applyMeta(value: 'light' | 'dark' | null) {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = value ?? 'light dark';
    }
  }

  function readStored(): 'light' | 'dark' | null {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  }

  function toggleTheme() {
    const current = resolvedScheme;
    const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
    const system: 'light' | 'dark' = systemIsDark ? 'dark' : 'light';

    // MWG dark-mode-toggle rule: if target matches current system preference,
    // remove stored override so the site follows system changes again.
    const nextStored = target === system ? null : target;
    storedScheme = nextStored;

    try {
      if (nextStored === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextStored);
      }
    } catch {
      // Storage may be blocked; meta update still applies for this session.
    }

    applyMeta(nextStored);
  }

  $effect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    systemIsDark = mql.matches;
    storedScheme = readStored();
    applyMeta(storedScheme);

    const onMediaChange = (event: MediaQueryListEvent) => {
      // Never remove stored override retroactively when system changes.
      systemIsDark = event.matches;
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        storedScheme = readStored();
        applyMeta(storedScheme);
      }
    };

    const onAfterSwap = () => {
      storedScheme = readStored();
      applyMeta(storedScheme);
    };

    mql.addEventListener('change', onMediaChange);
    window.addEventListener('storage', onStorage);
    document.addEventListener('astro:after-swap', onAfterSwap);

    return () => {
      mql.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('astro:after-swap', onAfterSwap);
    };
  });
</script>

<button
  type="button"
  class="theme-toggle"
  onclick={toggleTheme}
  aria-label={nextLabel}
  title={`${nextLabel} (Current: ${statusTag})`}
  data-theme-state={resolvedScheme}
>
  {#if resolvedScheme === 'dark'}
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  {:else}
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  {/if}
  <span>{statusTag}</span>
</button>
