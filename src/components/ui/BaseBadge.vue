<script setup lang="ts">
type BadgeVariant =
    | 'neutral'
    | 'accent'
    | 'success'
    | 'danger'
    | 'warning'

withDefaults(
    defineProps<{
      variant?: BadgeVariant
      outlined?: boolean
    }>(),
    {
      variant: 'neutral',
      outlined: false
    }
)
</script>

<template>
    <span
        class="base-badge"
        :class="[
            variant,
            {
                outlined
            }
        ]"
    >
        <slot />
    </span>
</template>

<style scoped>
.base-badge {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  gap: 4px;

  padding: 3px 6px;

  border: 1px solid transparent;
  border-radius: var(--radius-sm);

  font-family: var(--sans);
  font-size: var(--font-xs, 11px);
  font-weight: 500;

  line-height: 1.2;

  white-space: nowrap;

  width: fit-content;

  background: var(--control-bg);
  color: var(--text);
}

/* ---------- Variants ---------- */

.base-badge.accent {
  background: var(--accent-bg);
  color: var(--accent);
}

.base-badge.success {
  background: rgba(78, 222, 163, 0.12);
  color: var(--success);
}

.base-badge.danger {
  background: rgba(255, 96, 104, 0.12);
  color: var(--danger);
}

.base-badge.warning {
  background: rgba(245, 158, 11, 0.12);
  color: var(--warning, #f59e0b);
}

/* ---------- Outlined ---------- */

.base-badge.outlined {
  background: transparent;
  border-color: currentColor;
}
</style>