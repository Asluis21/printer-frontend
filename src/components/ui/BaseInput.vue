
<script setup lang="ts">
import { ref } from 'vue'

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

const inputEl = ref<HTMLInputElement | null>(null)

/* ---------- Update value ---------- */

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement

  emit('update:modelValue', target.value)
}

/* ---------- Public methods ---------- */

const focus = (
    options: FocusOptions = { preventScroll: true }
) => {
  inputEl.value?.focus(options)
}

const blur = () => {
  inputEl.value?.blur()
}

const select = () => {
  inputEl.value?.select()
}

defineExpose({
  focus,
  blur,
  select
})
</script>

<template>
  <input
      ref="inputEl"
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
