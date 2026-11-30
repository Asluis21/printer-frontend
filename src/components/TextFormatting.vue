
<script setup lang="ts">
import { computed } from 'vue'

import type { PrintEditor } from '../composables/usePrintEditor'
import type { PreviewTextStyle } from '../types/printer'

import { DEFAULT_TEXT_STYLE } from '../utils/labelElements'

import {
  BaseCard,
  BaseButton,
  BaseIcon
} from './ui'

import {
  ToggleButton,
  ColorPicker
} from './common'

const props = defineProps<{
  editor: PrintEditor
}>()

const {
  selected,
  selectedIds,
  loading
} = props.editor

/* ---------- Formatting state ---------- */

const canEdit = computed(() =>
    !loading.value &&
    selectedIds.value.length === 1 &&
    selected.value !== null
)

const formatting = computed(() =>
    selected.value?.style ?? DEFAULT_TEXT_STYLE
)

/* ---------- Supported bold fonts ---------- */

const boldFonts: Record<string, string> = {
  'Univers': 'Univers Bold',
  'CG Times': 'CG Times Bold',
  'Andale Mono': 'Andale Mono Bold',
  'Monospace 821': 'Monospace 821 Bold'
}

const regularFonts: Record<string, string> =
    Object.fromEntries(
        Object.entries(boldFonts).map(
            ([regular, bold]) => [bold, regular]
        )
    )

const isBold = computed(() =>
    selected.value?.font.includes('Bold') ?? false
)

const canToggleBold = computed(() => {
  const font = selected.value?.font

  if (!font || !canEdit.value) return false

  return Boolean(
      boldFonts[font] ||
      regularFonts[font]
  )
})

/* ---------- Bold formatting ---------- */

const toggleBold = () => {
  const item = selected.value

  if (!item || !canToggleBold.value) return

  const nextFont =
      boldFonts[item.font] ??
      regularFonts[item.font]

  if (nextFont) {
    item.font = nextFont
  }
}

/* ---------- Text formatting ---------- */

const updateFormatting = (
    changes: Partial<PreviewTextStyle>
) => {
  const item = selected.value

  if (!item || !canEdit.value) return

  item.style = {
    ...DEFAULT_TEXT_STYLE,
    ...item.style,
    ...changes
  }
}

/* ---------- Reset formatting ---------- */

const resetFormatting = () => {
  const item = selected.value

  if (!item || !canEdit.value) return

  const regularFont = regularFonts[item.font]

  if (regularFont) {
    item.font = regularFont
  }

  item.style = {
    ...DEFAULT_TEXT_STYLE
  }
}
</script>

<template>
  <BaseCard class="formatting-card">

    <!-- Header -->

    <div class="formatting-header">

      <div class="formatting-heading">

        <BaseIcon
            name="text"
            :size="15"
            class="heading-icon"
        />

        <h2 class="section-title">
          Text formatting
        </h2>

      </div>

      <BaseButton
          variant="ghost"
          size="sm"
          class="reset-button"
          title="Reset formatting"
          :disabled="!canEdit"
          @click="resetFormatting"
      >
        <template #prefix>
          <BaseIcon
              name="reset"
              :size="12"
          />
        </template>

        Reset

      </BaseButton>

    </div>

    <!-- Text styles -->

    <div class="formatting-group">

      <h3>Text style</h3>

      <div class="format-buttons">

        <ToggleButton
            :model-value="isBold"
            :disabled="!canToggleBold"
            label="Bold"
            @update:model-value="toggleBold"
        >
          <strong class="bold-symbol">
            B
          </strong>
        </ToggleButton>

        <ToggleButton
            :model-value="formatting.italic"
            :disabled="!canEdit"
            label="Italic"
            @update:model-value="
                        updateFormatting({
                            italic: $event
                        })
                    "
        >
          <i class="italic-symbol">
            I
          </i>
        </ToggleButton>

        <ToggleButton
            :model-value="formatting.underline"
            :disabled="!canEdit"
            label="Underline"
            @update:model-value="
                        updateFormatting({
                            underline: $event
                        })
                    "
        >
          <u class="underline-symbol">
            U
          </u>
        </ToggleButton>

      </div>

    </div>

    <!-- Text colors -->

    <div class="formatting-group">

      <div class="color-header">

        <h3>Text color</h3>

        <span class="color-value">
                    {{ formatting.color.toUpperCase() }}
                </span>

      </div>

      <ColorPicker
          :model-value="formatting.color"
          :disabled="!canEdit"
          label="Text color"
          @update:model-value="
                    updateFormatting({
                        color: $event
                    })
                "
      />

    </div>

    <!-- Selection hint -->

    <p
        v-if="!canEdit && !loading"
        class="hint"
    >
      Select one text to change its formatting.
    </p>

    <!-- Printer compatibility -->

    <p class="hint">
      Printer support for italic, underline
      and color has not been verified.
    </p>

  </BaseCard>
</template>

<style scoped>
/* ---------- Layout ---------- */

.formatting-card {
  display: flex;
  flex-direction: column;

  gap: var(--panel-gap);

  min-width: 0;
}

/* ---------- Header ---------- */

.formatting-header,
.formatting-heading,
.color-header {
  display: flex;

  align-items: center;

  gap: var(--space-2);
}

.formatting-header,
.color-header {
  justify-content: space-between;
}

.formatting-heading {
  min-width: 0;
}

.heading-icon {
  color: var(--accent);
}

.formatting-heading .section-title {
  margin: 0;
}

/* ---------- Reset ---------- */

.reset-button.btn {
  display: inline-flex;

  align-items: center;

  gap: var(--space-1);

  min-height: var(--control-height-sm);

  padding: 0 var(--space-1);

  color: var(--text);

  background: transparent;

  border: 0;

  font-size: var(--font-xs);
}

.reset-button.btn:hover:not(:disabled) {
  color: var(--accent);

  background: var(--accent-bg);
}

/* ---------- Groups ---------- */

.formatting-group {
  display: flex;
  flex-direction: column;

  gap: var(--space-2);

  padding-top: var(--space-2);

  border-top: 1px solid var(--border);
}

.formatting-group h3 {
  margin: 0;

  color: var(--text);

  font-size: var(--font-xs);

  font-weight: var(--font-medium, 500);
}

/* ---------- Text styles ---------- */

.format-buttons {
  display: flex;

  gap: var(--space-1);
}

.bold-symbol {
  font-weight: 700;
}

.italic-symbol {
  font-family: Georgia, serif;

  font-style: italic;
}

.underline-symbol {
  text-decoration: underline;

  text-underline-offset: 2px;
}

.bold-symbol,
.italic-symbol,
.underline-symbol {
  font-size: var(--font-lg);
}

/* ---------- Color information ---------- */

.color-value {
  color: var(--text);

  font: var(--font-xs) var(--mono);
}
</style>
