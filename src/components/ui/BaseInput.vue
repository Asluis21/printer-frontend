<script setup lang="ts">
type InputType =
    | 'text'
    | 'search'
    | 'email'
    | 'password'
    | 'tel'
    | 'url'

withDefaults(
    defineProps<{
      modelValue: string
      type?: InputType
      placeholder?: string
      disabled?: boolean
      readonly?: boolean
      invalid?: boolean
    }>(),
    {
      type: 'text',
      placeholder: '',
      disabled: false,
      readonly: false,
      invalid: false
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement

  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
      class="base-control"
      :class="{ 'is-invalid': invalid }"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="invalid || undefined"
      @input="onInput"
  />
</template>