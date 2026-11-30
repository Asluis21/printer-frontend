<script setup lang="ts">
import { computed } from 'vue'
import { icons, type IconName } from './icons'

const props = withDefaults(
    defineProps<{
      name: IconName
      size?: number
      strokeWidth?: number
    }>(),
    {
      size: 16,
      strokeWidth: 1.8
    }
)

const paths = computed(() => icons[props.name])
</script>

<template>
  <svg
      class="base-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      :width="size"
      :height="size"
      fill="none"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
  >
    <path
        v-for="(path, index) in paths"
        :key="index"
        :d="path"
    />
  </svg>
</template>

<style scoped>
.base-icon {
  display: inline-block;

  flex-shrink: 0;

  vertical-align: middle;

  pointer-events: none;
}
</style>