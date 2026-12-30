<script lang="ts">
  interface Props {
    name: string;
    email: string;
    availability?: string;
    triggerLabel?: string;
    dialogId: string;
  }

  let {
    name,
    email,
    availability,
    triggerLabel = 'Get in touch',
    dialogId,
  }: Props = $props();

  let dialogEl = $state<HTMLDialogElement | null>(null);
  let copyStatus = $state('');
  let senderName = $state('');
  let senderEmail = $state('');
  let message = $state('');
  let submitStatus = $state('');

  function openDialog() {
    submitStatus = '';
    dialogEl?.showModal();
  }

  function closeDialog() {
    dialogEl?.close();
  }

  function onBackdropClick(event: MouseEvent) {
    // Fallback light-dismiss for browsers without native closedby="any"
    if (event.target === dialogEl) {
      closeDialog();
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copyStatus = `Copied ${email} to clipboard.`;
    } catch {
      copyStatus = `Email address: ${email}`;
    }
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${senderName || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(
      `${message}\n\n—\n${senderName}\n${senderEmail}`,
    );
    const mailtoUrl = `mailto:${email}?subject=${subject}&body=${body}`;
    submitStatus = `Draft ready for ${email}. Opening your email client…`;
    window.location.href = mailtoUrl;
  }
</script>

<button type="button" class="btn btn-primary" onclick={openDialog}>
  {triggerLabel}
</button>

<dialog
  id={dialogId}
  class="contact-dialog"
  bind:this={dialogEl}
  aria-labelledby={`${dialogId}-title`}
  closedby="any"
  onclick={onBackdropClick}
>
  <div style="padding: var(--space-5); display: grid; gap: var(--space-4);">
    <div style="display: flex; align-items: start; justify-content: space-between; gap: var(--space-4);">
      <div class="stack-sm">
        <span class="eyebrow">Correspondence</span>
        <h2 id={`${dialogId}-title`} style="font-size: var(--text-xl);">Contact {name}</h2>
        {#if availability}
          <p class="stat-context">{availability}</p>
        {/if}
      </div>
      <button
        type="button"
        class="btn btn-quiet"
        onclick={closeDialog}
        aria-label="Close contact dialog"
        style="min-block-size: 2.25rem; padding-inline: 0.7rem;"
      >
        Close
      </button>
    </div>

    <div
      style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); padding: var(--space-3) var(--space-4); border: 1px solid var(--rule); border-radius: var(--radius-sm); background-color: var(--surface-muted);"
    >
      <a href={`mailto:${email}`} style="font-family: var(--font-mono); font-size: var(--text-sm); font-weight: 500;">
        {email}
      </a>
      <button type="button" class="btn btn-secondary" style="min-block-size: 2.15rem;" onclick={copyEmail}>
        Copy email
      </button>
    </div>

    {#if copyStatus}
      <p class="status-line" role="status" aria-live="polite">{copyStatus}</p>
    {/if}

    <form onsubmit={handleSubmit} class="stack-md" style="border-block-start: 1px solid var(--rule); padding-block-start: var(--space-4);">
      <div class="stack-sm">
        <label for={`${dialogId}-name`} style="font-size: var(--text-sm); font-weight: 500;">Your name</label>
        <input
          id={`${dialogId}-name`}
          type="text"
          required
          autocomplete="name"
          bind:value={senderName}
          style="padding: 0.55rem 0.75rem; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--surface);"
        />
      </div>

      <div class="stack-sm">
        <label for={`${dialogId}-email`} style="font-size: var(--text-sm); font-weight: 500;">Your email</label>
        <input
          id={`${dialogId}-email`}
          type="email"
          required
          autocomplete="email"
          bind:value={senderEmail}
          style="padding: 0.55rem 0.75rem; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--surface);"
        />
      </div>

      <div class="stack-sm">
        <label for={`${dialogId}-msg`} style="font-size: var(--text-sm); font-weight: 500;">Note</label>
        <textarea
          id={`${dialogId}-msg`}
          rows="4"
          required
          bind:value={message}
          placeholder="Brief context, timeline, or question…"
          style="padding: 0.55rem 0.75rem; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--surface); resize: vertical;"
        ></textarea>
      </div>

      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3);">
        <p class="stat-context">Static preview: opens a pre-filled email draft locally.</p>
        <button type="submit" class="btn btn-primary">Compose email draft</button>
      </div>

      {#if submitStatus}
        <p class="status-line" role="status" aria-live="polite">{submitStatus}</p>
      {/if}
    </form>
  </div>
</dialog>
