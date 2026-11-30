<script setup lang="ts">
import { computed } from 'vue'
import ColorSwatch from './ColorSwatch.vue'

const props = withDefaults(
    defineProps<{
      modelValue: string
      colors?: readonly string[]
      disabled?: boolean
      showCustom?: boolean
      label?: string
    }>(),
    {
      colors: () => [
        '#111111',
        '#64748b',
        '#dc2626',
        '#ea580c',
        '#16a34a',
        '#2563eb',
        '#9333ea'
      ],

      disabled: false,
      showCustom: true,
      label: 'Color'
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const nativeColor = computed(() => {
  return /^#[0-9a-f]{6}$/i.test(props.modelValue)
      ? props.modelValue
      : '#111111'
})

const isSelected = (color: string): boolean => {
  return color.toLowerCase() ===
      props.modelValue.toLowerCase()
}

const selectColor = (color: string) => {
  if (props.disabled) return

  emit('update:modelValue', color)
}

const onCustomColor = (event: Event) => {
  const input = event.target as HTMLInputElement

  selectColor(input.value)
}
</script>

<template>
  <div
      class="color-picker"
      role="group"
      :aria-label="label"
  >
    <!-- Preset colors -->

    <div class="color-palette">

      <ColorSwatch
          v-for="color in colors"
          :key="color"
          :color="color"
          :selected="isSelected(color)"
          :disabled="disabled"
          @select="selectColor"
      />

    </div>

    <!-- Custom color -->

    <label
        v-if="showCustom"
        class="custom-color"
        :class="{ 'is-disabled': disabled }"
    >
      <input
          type="color"
          :value="nativeColor"
          :disabled="disabled"
          :aria-label="`Custom ${label.toLowerCase()}`"
          @input="onCustomColor"
      />

      <span>Custom color</span>

    </label>

  </div>
</template>

<style scoped>
.color-picker {
  display: flex;
  flex-direction: column;

  gap: var(--space-2, 8px);

  min-width: 0;
}

.color-palette {
  display: flex;

  align-items: center;
  flex-wrap: wrap;

  gap: 6px;

  padding: 3px;
}

.custom-color {
  display: flex;

  align-items: center;

  gap: 8px;

  min-height: var(--control-height, 30px);

  padding: 4px 10px;

  color: var(--text);

  background: var(--control-bg);

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  font-size: var(--font-sm, 12px);

  cursor: pointer;
}

.custom-color:hover:not(.is-disabled) {
  background: var(--control-hover, #2b313b);
}

.custom-color input {
  width: 20px;
  height: 18px;

  padding: 0;

  background: transparent;

  border: 0;

  cursor: pointer;
}

.custom-color input:focus-visible {
  outline: 1px solid var(--accent);
  outline-offset: 2px;
}

.custom-color.is-disabled {
  opacity: 0.4;

  cursor: not-allowed;
}

.custom-color.is-disabled input {
  cursor: not-allowed;
}
</style>