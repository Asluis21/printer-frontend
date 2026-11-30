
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
      enforceBounds?: boolean
      integer?: boolean
    }>(),
    {
      step: 1,
      placeholder: '',
      disabled: false,
      readonly: false,
      invalid: false,
      enforceBounds: false,
      integer: false
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

/* ---------- Value normalization ---------- */

const normalize = (value: number): number => {
  let normalized = value

  if (props.integer) {
    normalized = Math.round(normalized)
  }

  if (props.enforceBounds) {
    if (props.min !== undefined) {
      normalized = Math.max(
          props.min,
          normalized
      )
    }

    if (props.max !== undefined) {
      normalized = Math.min(
          props.max,
          normalized
      )
    }
  }

  return normalized
}

/* ---------- Input handling ---------- */

const onInput = (event: Event) => {
  const input = event.target as HTMLInputElement

  if (
      props.disabled ||
      props.readonly
  ) return

  // Allow clearing the field temporarily.
  if (
      input.value === '' &&
      !input.validity.badInput
  ) return

  const value = input.valueAsNumber

  if (!Number.isFinite(value)) {
    if (props.enforceBounds) {
      input.value = String(props.modelValue)
    }

    return
  }

  const normalized = normalize(value)

  if (normalized !== value) {
    input.value = String(normalized)
  }

  emit('update:modelValue', normalized)
}

/* ---------- Restore empty or invalid values ---------- */

const onBlur = (event: FocusEvent) => {
  const input = event.target as HTMLInputElement

  if (!Number.isFinite(input.valueAsNumber)) {
    input.value = String(props.modelValue)

    return
  }

  const normalized = normalize(
      input.valueAsNumber
  )

  if (normalized !== input.valueAsNumber) {
    input.value = String(normalized)

    emit('update:modelValue', normalized)
  }
}

/* ---------- Keyboard restrictions ---------- */

const onKeydown = (event: KeyboardEvent) => {
  if (
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing
  ) return

  const preventNegative =
      props.enforceBounds &&
      props.min !== undefined &&
      props.min >= 0

  if (
      preventNegative &&
      event.key === '-'
  ) {
    event.preventDefault()
  }

  if (
      props.integer &&
      ['.', ',', 'e', 'E'].includes(event.key)
  ) {
    event.preventDefault()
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
      :step="integer ? 1 : step"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="invalid || undefined"
      @input="onInput"
      @blur="onBlur"
      @keydown="onKeydown"
  />
</template>
