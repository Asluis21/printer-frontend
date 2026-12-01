<script setup lang="ts">
import { computed } from 'vue'

import type { BarcodeElement } from '../../../types/label'

import {
  createBarcodeLayout
} from '../../../utils/barcodeLayout'

const props = defineProps<{
  element: BarcodeElement
}>()

/* ---------- Barcode layout ---------- */

const layout = computed(() =>
    createBarcodeLayout(props.element)
)

const placeholderHeight = computed(() =>
    Math.max(40, props.element.height || 80)
)
</script>

<template>
  <g class="barcode-element">

    <!-- Valid barcode -->

    <image
        v-if="layout"
        :x="element.x"
        :y="element.y"
        :width="layout.width"
        :height="layout.height"
        :href="layout.src"
        preserveAspectRatio="none"
    />

    <!-- Invalid barcode -->

    <g v-else>

      <rect
          :x="element.x"
          :y="element.y"
          width="180"
          :height="placeholderHeight"
          rx="2"
          class="invalid-barcode"
      />

      <text
          :x="element.x + 90"
          :y="element.y + placeholderHeight / 2"
          text-anchor="middle"
          dominant-baseline="middle"
          class="invalid-message"
      >
        Invalid barcode
      </text>

    </g>

  </g>
</template>

<style scoped>
.barcode-element {
  pointer-events: none;
}

.invalid-barcode {
  fill: #fef2f2;

  stroke: #dc2626;
  stroke-width: 1;

  stroke-dasharray: 4 3;
}

.invalid-message {
  fill: #dc2626;

  font-size: 14px;

  font-family: Arial, sans-serif;
}
</style>