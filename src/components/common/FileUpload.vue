<script setup lang="ts">
import { ref } from 'vue'

import {
  BaseButton,
  BaseIcon
} from '../ui'

const props = withDefaults(
    defineProps<{
      accept?: string
      multiple?: boolean
      disabled?: boolean
      label?: string
    }>(),
    {
      accept: '',
      multiple: false,
      disabled: false,
      label: 'Choose file'
    }
)

const emit = defineEmits<{
  select: [files: File[]]
}>()

const inputEl = ref<HTMLInputElement | null>(null)

const openFilePicker = () => {
  if (props.disabled) return

  inputEl.value?.click()
}

const onChange = (event: Event) => {
  const input = event.target as HTMLInputElement

  const files = Array.from(input.files ?? [])

  if (files.length > 0) {
    emit('select', files)
  }

  // Allow selecting the same file again.
  input.value = ''
}

</script>

<template>
  <div class="file-upload">

    <input
        ref="inputEl"
        type="file"
        hidden
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="onChange"
    />

    <BaseButton
        variant="secondary"
        class="upload-button"
        :disabled="disabled"
        @click="openFilePicker"
    >
      <template #prefix>
        <BaseIcon name="upload" />
      </template>

      {{ label }}
    </BaseButton>

  </div>
</template>

<style scoped>
.file-upload {
  display: flex;

  min-width: 0;
}

.upload-button {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  gap: 6px;
}
</style>