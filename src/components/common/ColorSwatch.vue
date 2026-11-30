<script setup lang="ts">
import {
  BaseButton,
  BaseIcon
} from '../ui'

withDefaults(
    defineProps<{
      color: string
      selected?: boolean
      disabled?: boolean
    }>(),
    {
      selected: false,
      disabled: false
    }
)

const emit = defineEmits<{
  select: [color: string]
}>()
</script>

<template>
  <BaseButton
      variant="ghost"
      class="color-swatch"
      :class="{ 'is-selected': selected }"
      :style="{ '--swatch-color': color }"
      :disabled="disabled"
      :aria-label="`Select color ${color}`"
      :aria-pressed="selected"
      :title="color"
      @click="emit('select', color)"
  >
    <BaseIcon
        v-if="selected"
        name="check"
        :size="14"
        class="swatch-check"
    />
  </BaseButton>
</template>

<style scoped>
.color-swatch.btn {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  width: 26px;
  height: 26px;

  min-width: 26px;
  min-height: 26px;

  padding: 0;

  background: var(--swatch-color);

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  flex-shrink: 0;
}

.color-swatch.btn:hover:not(:disabled) {
  background: var(--swatch-color);

  outline: 1px solid var(--text);
  outline-offset: 2px;
}

.color-swatch.btn.is-selected,
.color-swatch.btn:focus-visible {
  outline: 1px solid var(--accent);
  outline-offset: 2px;
}

.swatch-check {
  color: #ffffff;

  filter: drop-shadow(0 0 1px #000000);
}

.color-swatch.btn:disabled {
  opacity: 0.4;
}
</style>