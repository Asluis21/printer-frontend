<script
    setup
    lang="ts"
    generic="T extends string | number"
>
import { BaseButton } from '../ui'

withDefaults(
    defineProps<{
      modelValue: T

      options: readonly {
        label: string
        value: T
        disabled?: boolean
      }[]

      disabled?: boolean
      equalWidth?: boolean
      size?: 'sm' | 'md'
      label?: string
    }>(),
    {
      disabled: false,
      equalWidth: true,
      size: 'md',
      label: 'Options'
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: T]
}>()
</script>

<template>
  <div
      class="button-group"
      :class="{ 'equal-width': equalWidth }"
      role="group"
      :aria-label="label"
  >
    <BaseButton
        v-for="option in options"
        :key="option.value"
        class="group-button"
        variant="secondary"
        :size="size"
        :active="modelValue === option.value"
        :aria-pressed="modelValue === option.value"
        :disabled="disabled || option.disabled"
        @click="
                emit('update:modelValue', option.value)
            "
    >
      {{ option.label }}
    </BaseButton>
  </div>
</template>

<style scoped>
.button-group {
  display: flex;

  align-items: center;

  gap: 4px;

  width: 100%;
  min-width: 0;
}

.group-button {
  min-width: 0;
}

.button-group.equal-width .group-button {
  flex: 1 1 0;

  padding-inline: 4px;
}
</style>