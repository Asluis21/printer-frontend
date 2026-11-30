<script setup lang="ts">
import ButtonGroup from '../../common/ButtonGroup.vue'

withDefaults(
    defineProps<{
      modelValue: number
      disabled?: boolean
    }>(),
    {
      disabled: false
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const options = [
  { label: '0°', value: 1 },
  { label: '90°', value: 2 },
  { label: '180°', value: 3 },
  { label: '270°', value: 4 }
] as const
</script>

<template>
  <ButtonGroup
      :model-value="modelValue"
      :options="options"
      :disabled="disabled"
      label="Text rotation"
      @update:model-value="
            emit('update:modelValue', $event)
        "
  />
</template>