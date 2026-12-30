<script lang="ts">
  export interface ExplorerWork {
    id: string;
    title: string;
    subtitle?: string;
    category: string;
    year: string;
    client?: string;
    role?: string;
    referenceCode?: string;
    summary: string;
    outcome: string;
    metrics?: { label: string; value: string }[];
    tags: string[];
    imageSrc?: string;
    imageAlt?: string;
    featured?: boolean;
  }

  interface Props {
    slug: string;
    works: ExplorerWork[];
    mode?: 'grid' | 'gallery' | 'ledger' | 'docket' | 'index';
    enableSearch?: boolean;
  }

  let { slug, works, mode = 'grid', enableSearch = true }: Props = $props();

  let selectedCategory = $state('All');
  let query = $state('');
  let explorerEl = $state<HTMLDivElement | null>(null);

  const categories = $derived(['All', ...new Set(works.map((w) => w.category))]);

  const filtered = $derived(
    works.filter((work) => {
      const catMatch = selectedCategory === 'All' || work.category === selectedCategory;
      const q = query.trim().toLowerCase();
      if (!q) return catMatch;
      const haystack = [
        work.title,
        work.subtitle ?? '',
        work.summary,
        work.client ?? '',
        work.category,
        work.referenceCode ?? '',
        ...work.tags,
      ]
        .join(' ')
        .toLowerCase();
      return catMatch && haystack.includes(q);
    }),
  );

  function runWithTransition(update: () => void) {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof document === 'undefined') {
      update();
      return;
    }

    // Prefer scoped component transitions (MWG scoped-component-transitions) so
    // sticky headers and hero portraits stay undisturbed during list filtering.
    const scoped = explorerEl as (HTMLDivElement & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    }) | null;

    if (scoped && typeof scoped.startViewTransition === 'function') {
      scoped.startViewTransition(() => {
        update();
      });
      return;
    }

    if ('startViewTransition' in document) {
      document.documentElement.classList.add('is-filtering');
      const transition = document.startViewTransition(() => {
        update();
      });
      transition.finished.finally(() => {
        document.documentElement.classList.remove('is-filtering');
      });
    } else {
      update();
    }
  }

  function selectCategory(cat: string) {
    if (cat === selectedCategory) return;
    runWithTransition(() => {
      selectedCategory = cat;
    });
  }

  function resetFilters() {
    runWithTransition(() => {
      selectedCategory = 'All';
      query = '';
    });
  }
</script>

<div class="explorer" bind:this={explorerEl}>
  <div class="explorer-controls">
    <div class="filter-group" role="group" aria-label="Filter works by category">
      {#each categories as cat}
        <button
          type="button"
          class="filter-btn"
          aria-pressed={selectedCategory === cat}
          onclick={() => selectCategory(cat)}
        >
          {cat}
        </button>
      {/each}
    </div>

    {#if enableSearch}
      <label class="visually-hidden" for={`work-search-${slug}`}>Search works</label>
      <input
        id={`work-search-${slug}`}
        class="search-input"
        type="search"
        placeholder="Filter by keyword or tag…"
        bind:value={query}
      />
    {/if}
  </div>

  <p class="status-line" aria-live="polite" aria-atomic="true">
    Showing {filtered.length} of {works.length} {works.length === 1 ? 'entry' : 'entries'}{selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}.
  </p>

  {#if filtered.length === 0}
    <div class="directory-spec-card">
      <p>No entries match your current filter.</p>
      <div>
        <button type="button" class="btn btn-secondary" onclick={resetFilters}>
          Reset filters
        </button>
      </div>
    </div>
  {:else if mode === 'ledger'}
    <div class="table-wrap">
      <table class="mandate-table">
        <caption class="visually-hidden">Selected mandates and transactions ledger</caption>
        <thead>
          <tr>
            <th scope="col">Year / Ref</th>
            <th scope="col">Mandate</th>
            <th scope="col">Category</th>
            <th scope="col">Outcome</th>
            <th scope="col">Key Metric</th>
          </tr>
        </thead>
        <tbody>
          {#each filtered as work (work.id)}
            <tr style={`view-transition-name: work-row-${slug}-${work.id}`}>
              <td class="tabular-nums">
                <div>{work.year}</div>
                {#if work.referenceCode}
                  <span class="eyebrow">{work.referenceCode}</span>
                {/if}
              </td>
              <td>
                <a
                  href={`/${slug}/work/${work.id}`}
                  style={`view-transition-name: work-title-${slug}-${work.id}`}
                >
                  {work.title}
                </a>
                {#if work.client}
                  <div class="stat-context">{work.client}</div>
                {/if}
              </td>
              <td>{work.category}</td>
              <td>{work.outcome}</td>
              <td class="tabular-nums">
                {#if work.metrics && work.metrics.length > 0}
                  <strong>{work.metrics[0].value}</strong>
                  <div class="stat-context">{work.metrics[0].label}</div>
                {:else}
                  <span class="stat-context">Confidential</span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {:else if mode === 'docket'}
    <ul class="docket-list" role="list">
      {#each filtered as work, idx (work.id)}
        <li class="docket-item" style={`view-transition-name: work-card-${slug}-${work.id}`}>
          <div class="stack-sm">
            <span class="eyebrow tabular-nums">
              {work.referenceCode ?? `NO. ${String(idx + 1).padStart(2, '0')}`}
            </span>
            <span class="stat-context tabular-nums">{work.year} · {work.category}</span>
          </div>
          <div class="stack-sm">
            <h3 class="work-card-title" style={`view-transition-name: work-title-${slug}-${work.id}`}>
              <a class="card-link" href={`/${slug}/work/${work.id}`}>{work.title}</a>
            </h3>
            <p class="stat-context" style="font-size: var(--text-sm); line-height: 1.55;">
              {work.summary}
            </p>
            <p style="font-size: var(--text-xs); color: var(--accent);">
              <strong>Outcome:</strong> {work.outcome}
            </p>
          </div>
          <span class="eyebrow" aria-hidden="true">View →</span>
        </li>
      {/each}
    </ul>
  {:else if mode === 'index'}
    <ul class="docket-list" role="list">
      {#each filtered as work (work.id)}
        <li class="docket-item" style={`view-transition-name: work-card-${slug}-${work.id}`}>
          <div class="stack-sm">
            <span class="timeline-period tabular-nums">{work.year}</span>
            <span class="stat-context">{work.category}</span>
          </div>
          <div class="stack-sm">
            <h3 class="work-card-title" style={`view-transition-name: work-title-${slug}-${work.id}`}>
              <a class="card-link" href={`/${slug}/work/${work.id}`}>{work.title}</a>
            </h3>
            {#if work.subtitle}
              <p style="font-size: var(--text-sm); color: var(--ink-soft);">{work.subtitle}</p>
            {/if}
            <p style="font-size: var(--text-sm); color: var(--ink-soft); line-height: 1.55;">
              {work.summary}
            </p>
          </div>
          <span class="eyebrow" aria-hidden="true">Read →</span>
        </li>
      {/each}
    </ul>
  {:else}
    <div class={mode === 'gallery' ? 'work-gallery' : 'work-grid'}>
      {#each filtered as work (work.id)}
        <article
          class={`work-card${mode === 'gallery' && work.featured ? ' work-card-featured' : ''}`}
          style={`view-transition-name: work-card-${slug}-${work.id}`}
        >
          {#if work.imageSrc}
            <img
              class="work-card-img"
              src={work.imageSrc}
              alt={work.imageAlt ?? work.title}
              width="1200"
              height="675"
              loading="lazy"
              decoding="async"
              style={`view-transition-name: work-img-${slug}-${work.id}`}
            />
          {/if}
          <div class="work-card-body">
            <div class="profile-card-meta">
              <span class="eyebrow">{work.category}</span>
              <span class="eyebrow tabular-nums">
                {work.referenceCode ? `${work.referenceCode} · ` : ''}{work.year}
              </span>
            </div>
            <h3 class="work-card-title" style={`view-transition-name: work-title-${slug}-${work.id}`}>
              <a class="card-link" href={`/${slug}/work/${work.id}`}>{work.title}</a>
            </h3>
            <p style="font-size: var(--text-sm); color: var(--ink-soft); line-height: 1.58;">
              {work.summary}
            </p>
            {#if work.metrics && work.metrics.length > 0}
              <div class="work-card-metrics">
                {#each work.metrics.slice(0, 3) as metric}
                  <div>
                    <div style="font-size: var(--text-lg); font-weight: 600; color: var(--ink);">
                      {metric.value}
                    </div>
                    <div class="stat-context">{metric.label}</div>
                  </div>
                {/each}
              </div>
            {/if}
            {#if work.tags.length > 0}
              <ul class="tag-list" aria-label="Tags">
                {#each work.tags.slice(0, 4) as tag}
                  <li class="tag">{tag}</li>
                {/each}
              </ul>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  {/if}
</div>
