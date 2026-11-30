<script setup lang="ts">
const props = withDefaults(
    defineProps<{
      modelValue: number
      min?: number
      max?: number
      step?: number | 'any'
      placeholder?: string
      disabled?: boolean
      readonly?: boolean
      invalid?: boolean
    }>(),
    {
      step: 1,
      placeholder: '',
      disabled: false,
      readonly: false,
      invalid: false
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.valueAsNumber

  if (!Number.isFinite(value)) return

  emit('update:modelValue', value)
}

const onBlur = (event: FocusEvent) => {
  const target = event.target as HTMLInputElement

  if (!Number.isFinite(target.valueAsNumber)) {
    target.value = String(props.modelValue)
  }
}
</script>

<template>
  <input
      class="base-control"
      :class="{ 'is-invalid': invalid }"
      type="number"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="invalid || undefined"
      @input="onInput"
      @blur="onBlur"
  />
</template>