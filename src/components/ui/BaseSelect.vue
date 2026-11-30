<script setup lang="ts">
type SelectOption =
    | string
    | {
  label: string
  value: string
  disabled?: boolean
}

withDefaults(
    defineProps<{
      modelValue: string
      options: readonly SelectOption[]
      placeholder?: string
      disabled?: boolean
      invalid?: boolean
    }>(),
    {
      placeholder: '',
      disabled: false,
      invalid: false
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const getValue = (
    option: SelectOption
): string => {
  return typeof option === 'string'
      ? option
      : option.value
}

const getLabel = (
    option: SelectOption
): string => {
  return typeof option === 'string'
      ? option
      : option.label
}

const isDisabled = (
    option: SelectOption
): boolean => {
  return typeof option === 'string'
      ? false
      : option.disabled ?? false
}

const onChange = (event: Event) => {
  const target = event.target as HTMLSelectElement

  emit('update:modelValue', target.value)
}
</script>

<template>
  <select
      class="base-control"
      :class="{ 'is-invalid': invalid }"
      :value="modelValue"
      :disabled="disabled"
      :aria-invalid="invalid || undefined"
      @change="onChange"
  >
    <option
        v-if="placeholder"
        value=""
        disabled
    >
      {{ placeholder }}
    </option>

    <option
        v-for="option in options"
        :key="getValue(option)"
        :value="getValue(option)"
        :disabled="isDisabled(option)"
    >
      {{ getLabel(option) }}
    </option>
  </select>
</template>