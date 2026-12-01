<script setup lang="ts">

import { computed } from 'vue'
import type { TextElement } from '../../../types/label'
import {
  previewFontStyle
} from '../../../utils/previewFonts'
import {
  splitTextLines,
  textLineStepDots
} from '../../../utils/textLayout'

/* ---------- Props ---------- */

const props = withDefaults(
    defineProps<{
      element: TextElement
      index: number
      fontSizeDots: number
      editing?: boolean
    }>(),
    {
      editing: false
    }
)

/* ---------- Text formatting ---------- */

const textStyle = computed(() => {

  const element = props.element

  return {
    ...previewFontStyle(element.font),

    fontStyle: element.style.italic
        ? 'italic'
        : 'normal',

    textDecoration: element.style.underline
        ? 'underline'
        : 'none',

    fill: element.style.color
  }
})

/* ---------- Text content ---------- */

/* ---------- Text content ---------- */

const lines = computed(() =>
    splitTextLines(
        props.element.text ||
        `Text ${props.index + 1}`
    )
)

const lineStep = computed(() =>
    textLineStepDots(props.fontSizeDots)
)
</script>

<template>
  <text
      :x="element.x"
      :y="element.y"
      :font-size="fontSizeDots"
      :style="textStyle"
      dominant-baseline="hanging"
      class="label-text"
      :class="{
        placeholder: !element.text,
        'being-edited': editing
      }"
  >
    <tspan
        v-for="(line, index) in lines"
        :key="index"
        :x="element.x"
        :y="element.y + index * lineStep"
    >{{ line || '\u00A0' }}</tspan>
  </text>
</template>

<style scoped>
/* ---------- Label typography ---------- */

.label-text {
  fill: var(--label-ink);

  font-synthesis: weight style;

  white-space: pre;

  pointer-events: none;
}

/* ---------- Placeholder ---------- */

.label-text.placeholder {
  opacity: 0.5;
}

/* ---------- Inline editing ---------- */

.label-text.being-edited {
  opacity: 0;
}
</style>