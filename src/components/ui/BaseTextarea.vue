<script setup lang="ts">
import { ref } from 'vue'

const model = defineModel<string>({
  required: true
})

withDefaults(
    defineProps<{
      placeholder?: string
      disabled?: boolean
      readonly?: boolean
      rows?: number
    }>(),
    {
      placeholder: '',
      disabled: false,
      readonly: false,
      rows: 2
    }
)

const textareaEl =
    ref<HTMLTextAreaElement | null>(null)

/* ---------- Public methods ---------- */

const focus = (
    options: FocusOptions = {
      preventScroll: true
    }
) => {
  textareaEl.value?.focus(options)
}

const blur = () => {
  textareaEl.value?.blur()
}

const select = () => {
  textareaEl.value?.select()
}

defineExpose({
  focus,
  blur,
  select
})
</script>

<template>
  <textarea
      ref="textareaEl"
      v-model="model"
      class="base-control"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="rows"
      wrap="off"
  />
</template>

<style scoped>
.base-control {
  min-height: 48px;

  resize: vertical;

  overflow: auto;
}
</style>