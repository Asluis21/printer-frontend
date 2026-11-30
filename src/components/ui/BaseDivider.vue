<script setup lang="ts">
withDefaults(
    defineProps<{
      orientation?: 'horizontal' | 'vertical'
    }>(),
    {
      orientation: 'horizontal'
    }
)
</script>

<template>
  <div
      class="base-divider"
      :class="orientation"
      role="separator"
      :aria-orientation="orientation"
  />
</template>

<style scoped>
.base-divider {
  flex-shrink: 0;

  background: var(--border);
}

.base-divider.horizontal {
  width: 100%;
  height: 1px;

  margin: 8px 0;
}

.base-divider.vertical {
  align-self: center;

  width: 1px;
  height: 22px;

  margin: 0 4px;
}
</style>