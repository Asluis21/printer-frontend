<script setup lang="ts">
withDefaults(
    defineProps<{
      required?: boolean
      disabled?: boolean
    }>(),
    {
      required: false,
      disabled: false
    }
)
</script>

<template>
  <label
      class="base-label"
      :class="{ 'is-disabled': disabled }"
  >
    <slot />

    <span
        v-if="required"
        class="required-mark"
        aria-hidden="true"
    >
            *
        </span>
  </label>
</template>

<style scoped>
.base-label {
  display: block;

  color: var(--text);

  font-family: var(--sans);
  font-size: var(--font-xs, 11px);
  font-weight: 500;

  line-height: 1.4;
}

.required-mark {
  margin-left: 3px;
  color: var(--danger);
}

.is-disabled {
  opacity: 0.5;
}
</style>