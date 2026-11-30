<script setup lang="ts">
type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'danger'

type ButtonSize = 'sm' | 'md'

type ButtonType =
    | 'button'
    | 'submit'
    | 'reset'

withDefaults(
    defineProps<{
      variant?: ButtonVariant
      size?: ButtonSize
      type?: ButtonType
      disabled?: boolean
      loading?: boolean
      active?: boolean
    }>(),
    {
      variant: 'secondary',
      size: 'md',
      type: 'button',
      disabled: false,
      loading: false,
      active: false
    }
)
</script>

<template>
  <button
      :type="type"
      class="btn"
      :class="[
            variant,
            {
                small: size === 'sm',
                active,
                'is-loading': loading
            }
        ]"
      :disabled="disabled || loading"
      :aria-busy="loading || undefined"
  >
    <slot name="prefix" />

    <slot />

    <slot name="suffix" />
  </button>
</template>

<style scoped>
.is-loading {
  cursor: wait;
}
</style>