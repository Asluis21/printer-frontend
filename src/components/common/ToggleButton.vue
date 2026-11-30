<script setup lang="ts">
import { BaseButton } from '../ui'

const props = withDefaults(
    defineProps<{
      modelValue: boolean
      label: string
      disabled?: boolean
      size?: 'sm' | 'md'
    }>(),
    {
      disabled: false,
      size: 'md'
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const toggle = () => {
  if (props.disabled) return

  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <BaseButton
      variant="secondary"
      class="toggle-button"
      :size="size"
      :active="modelValue"
      :disabled="disabled"
      :aria-label="label"
      :aria-pressed="modelValue"
      :title="label"
      @click="toggle"
  >
    <slot />
  </BaseButton>
</template>

<style scoped>
.toggle-button {
  min-width: var(--control-height, 30px);

  padding-inline: 6px;

  flex-shrink: 0;
}
</style>