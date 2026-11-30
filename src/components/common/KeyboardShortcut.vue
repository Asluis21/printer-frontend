<template>
  <kbd class="keyboard-shortcut">
    <slot />
  </kbd>
</template>

<style scoped>
.keyboard-shortcut {
  display: inline-block;

  padding: 3px 5px;

  color: inherit;

  background: var(--control-bg);

  border: 1px solid var(--border);
  border-radius: var(--radius-sm, 4px);

  font-family: var(--mono);
  font-size: 10px;

  white-space: nowrap;
}
</style>