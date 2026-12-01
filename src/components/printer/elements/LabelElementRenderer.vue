<script setup lang="ts">
import type { LabelElement } from '../../../types/label'

import TextElementRenderer from './TextElementRenderer.vue'

withDefaults(
    defineProps<{
      element: LabelElement
      index: number
      ptToDots: (pt: number) => number
      editing?: boolean
    }>(),
    {
      editing: false
    }
)
</script>

<template>
  <TextElementRenderer
      v-if="element.type === 'text'"
      :element="element"
      :index="index"
      :font-size-dots="ptToDots(element.fontSize)"
      :editing="editing"
  />
</template>