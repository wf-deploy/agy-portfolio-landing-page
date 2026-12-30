<script lang="ts">
  interface TemplateOption {
    key: string;
    label: string;
    discipline: string;
    starterYaml: string;
  }

  interface Props {
    templates: TemplateOption[];
  }

  let { templates }: Props = $props();

  let selectedKey = $state('engineer');
  let customName = $state('maya-sari');
  let copied = $state('');

  const selected = $derived(
    templates.find((t) => t.key === selectedKey) ?? templates[0],
  );

  const normalizedSlug = $derived(
    customName
      .toLowerCase()
      .trim()
      .replace(/^profile-/, '')
      .replace(/\.md$/i, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'your-name',
  );

  const filename = $derived(`profiles/profile-${normalizedSlug}.md`);

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(selected.starterYaml);
      copied = `Copied ${selected.label} template starter for ${filename}.`;
    } catch {
      copied = 'Copy failed — select the snippet text manually.';
    }
  }
</script>

<div class="directory-spec-card" style="gap: var(--space-4);">
  <div style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: var(--space-4);">
    <div class="stack-sm">
      <span class="eyebrow">Interactive starter</span>
      <h2 style="font-size: var(--text-xl);">Generate a profile file</h2>
    </div>

    <div class="stack-sm" style="min-inline-size: 14rem;">
      <label for="starter-name-input" style="font-size: var(--text-xs); font-family: var(--font-mono); text-transform: uppercase; color: var(--ink-soft);">
        Person name
      </label>
      <input
        id="starter-name-input"
        type="text"
        bind:value={customName}
        placeholder="e.g. Maya Sari"
        style="padding: 0.45rem 0.7rem; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--surface);"
      />
    </div>
  </div>

  <div class="filter-group" role="group" aria-label="Choose profession template">
    {#each templates as tpl}
      <button
        type="button"
        class="filter-btn"
        aria-pressed={selectedKey === tpl.key}
        onclick={() => {
          selectedKey = tpl.key;
          copied = '';
        }}
      >
        {tpl.label}
      </button>
    {/each}
  </div>

  <div class="mapping-row" style="border-block: 1px solid var(--rule); padding-block: var(--space-3);">
    <div>
      <span class="stat-context">File path</span>
      <div><code class="mono-code">{filename}</code></div>
    </div>
    <div style="text-align: end;">
      <span class="stat-context">Generated URL slug</span>
      <div><code class="mono-code">/{normalizedSlug}</code></div>
    </div>
  </div>

  <pre style="margin: 0; padding: var(--space-4); border-radius: var(--radius-sm); border: 1px solid var(--rule); background-color: var(--surface-muted); overflow-x: auto; font-family: var(--font-mono); font-size: 0.8125rem; line-height: 1.55;"><code>{selected.starterYaml}</code></pre>

  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3);">
    <p class="status-line" role="status" aria-live="polite">{copied || `Template: ${selected.label} — ${selected.discipline}`}</p>
    <button type="button" class="btn btn-primary" onclick={copySnippet}>
      Copy starter YAML
    </button>
  </div>
</div>
