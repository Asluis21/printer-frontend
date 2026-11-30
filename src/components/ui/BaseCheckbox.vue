<script setup lang="ts">
withDefaults(
    defineProps<{
      modelValue: boolean
      label?: string
      disabled?: boolean
    }>(),
    {
      label: '',
      disabled: false
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const onChange = (event: Event) => {
  const target = event.target as HTMLInputElement

  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label
      class="base-checkbox"
      :class="{ 'is-disabled': disabled }"
  >
    <input
        v-bind="$attrs"
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        @change="onChange"
    />

    <span v-if="label || $slots.default">
            <slot>{{ label }}</slot>
        </span>
  </label>
</template>

<style scoped>
.base-checkbox {
  display: inline-flex;

  align-items: center;

  gap: 8px;

  color: var(--text);

  font-family: var(--sans);
  font-size: var(--font-sm, 12px);

  cursor: pointer;
  user-select: none;
}

.base-checkbox input {
  width: 14px;
  height: 14px;

  margin: 0;

  accent-color: var(--accent);

  cursor: inherit;
}

.base-checkbox.is-disabled {
  opacity: 0.5;

  cursor: not-allowed;
}
</style>

<script lang="ts">
export default {
  inheritAttrs: false
}
</script>