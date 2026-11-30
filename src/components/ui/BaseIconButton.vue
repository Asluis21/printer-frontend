<script setup lang="ts">
import BaseButton from './BaseButton.vue'
import BaseIcon from './BaseIcon.vue'

import type { IconName } from './icons'

withDefaults(
    defineProps<{
      icon: IconName
      label: string

      variant?:
          | 'primary'
          | 'secondary'
          | 'ghost'
          | 'danger'

      size?: 'sm' | 'md'
      iconSize?: number

      disabled?: boolean
      loading?: boolean
      active?: boolean
    }>(),
    {
      variant: 'ghost',
      size: 'md',
      iconSize: 16,

      disabled: false,
      loading: false,
      active: false
    }
)
</script>

<template>
  <BaseButton
      class="base-icon-button"
      :class="{
            'icon-button-sm': size === 'sm'
        }"
      :variant="variant"
      :size="size"
      :disabled="disabled"
      :loading="loading"
      :active="active"
      :aria-label="label"
      :title="label"
  >
    <BaseIcon
        :name="icon"
        :size="iconSize"
    />
  </BaseButton>
</template>

<style scoped>
.base-icon-button {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  width: 30px;
  height: 30px;

  min-width: 30px;

  padding: 0;

  flex-shrink: 0;
}

.base-icon-button.icon-button-sm {
  width: 26px;
  height: 26px;

  min-width: 26px;
}
</style>